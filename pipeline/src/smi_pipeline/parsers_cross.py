"""Parsers for the 2025 cross-section sheets 3 and 5-23 of the SMI result workbook.

The sheets share a few layouts, so the parsers are small engines driven by a
declarative column layout:

* ``row_table``: one row per category, repeated column groups (owner or species).
* ``panel_species_table``: species rows, several side-by-side panels (all forests and
  managed forests) and vertically stacked owner blocks (sheets 6 and 12).
* ``class_by_species_table``: class rows (age, site, development) by species column
  groups, with side-by-side panels and stacked owner blocks (sheets 13-17).

Blocks are found by their header text rather than by fixed row numbers. Anything the
parser does not recognise raises :class:`~smi_pipeline.cells.SheetFormatError`.

Column tokens describe the cells of one repeated group, left to right:

* an indicator name (``"area"``, ``"growing_stock"``...) is a value;
* ``"err"`` is the relative error (±%) of the previous value;
* ``"share"`` and ``"share_<what>"`` are percentage shares of the area or of ``<what>``;
  they do not take the error that follows a value;
* ``"-"`` is skipped.
"""

from __future__ import annotations

import logging
from collections.abc import Iterable, Mapping, Sequence
from dataclasses import dataclass, field, replace
from typing import Any

from openpyxl.worksheet.worksheet import Worksheet

from smi_pipeline import labels
from smi_pipeline.cells import CellValue, SheetFormatError, cell, number, row_values, squash
from smi_pipeline.parsers import INVENTORY_YEAR, Context
from smi_pipeline.schema import Record

log = logging.getLogger(__name__)

Token = str
DEFAULT_PROVENANCE = "smi_estimate"
OWNER_KEYS = labels.OWNERS_BY_HEADER


def norm(text: CellValue) -> str:
    """Lower-case label without blanks; ASCII ellipsis becomes the Unicode one."""
    return squash(text).lower().replace("...", "…").replace(" ", "").rstrip("*")


def _mapping(mapping: Mapping[str, str]) -> dict[str, str]:
    return {norm(k): v for k, v in mapping.items()}


# "Keskmine" (mean) is the total row or column of per-hectare and mean-value tables.
SPECIES_MAP = _mapping({**labels.SPECIES, "keskmine": "total"})


def try_code(text: CellValue, mapping: Mapping[str, str]) -> str | None:
    """Return the code for a label, or None when the label is unknown or empty."""
    key = norm(text)
    return mapping.get(key) if key else None


@dataclass(frozen=True, slots=True)
class Group:
    """One repeated column group starting at ``col`` (1-based) with the given tokens."""

    col: int
    tokens: Sequence[Token]
    dims: Mapping[str, str] = field(default_factory=dict)


def _emit(
    cells: Sequence[CellValue],
    group: Group,
    ctx: Context,
    base: Mapping[str, Any],
    provenance: str,
    *,
    year: int = INVENTORY_YEAR,
) -> list[Record]:
    """Turn the cells of one group into records, attaching errors to their value."""
    out: list[Record] = []
    last: int | None = None
    for offset, token in enumerate(group.tokens):
        idx = group.col - 1 + offset
        if token == "-" or idx >= len(cells):
            continue
        value = number(cells[idx])
        if token == "err":
            if last is not None and value is not None:
                out[last] = replace(out[last], rel_error_pct=value)
            continue
        if value is None:
            if not token.startswith("share"):
                last = None
            continue
        indicator = token
        dims = {**base, **group.dims}
        out.append(
            Record(
                dataset=ctx.dataset,
                source_sheet=ctx.sheet,
                indicator=indicator,
                year=year,
                value=value,
                provenance=provenance,
                **dims,
            )
        )
        if not token.startswith("share"):
            last = len(out) - 1
    return out


def _read_rows(
    ws: Worksheet,
    header_row: int,
    label_cols: Iterable[int],
    mapping: Mapping[str, str],
    *,
    max_skip: int = 4,
) -> list[tuple[int, str]]:
    """Rows below ``header_row`` whose label (in any of ``label_cols``) maps to a code.

    Up to ``max_skip`` unit or sub-header rows are skipped before the first match; the
    block ends at the first row that does not map afterwards.
    """
    found: list[tuple[int, str]] = []
    row = header_row + 1
    skipped = 0
    while row <= ws.max_row:
        code = None
        for col in label_cols:
            code = try_code(cell(ws, row, col), mapping)
            if code is not None:
                break
        if code is None:
            if found:
                break
            skipped += 1
            if skipped > max_skip:
                raise SheetFormatError(f"Sheet {ws.title}: no data rows below row {header_row}")
        else:
            found.append((row, code))
        row += 1
    return found


def find_rows(ws: Worksheet, col: int, predicate: Any) -> list[int]:
    """Rows whose cell in ``col`` satisfies ``predicate(normalised_text)``."""
    return [r for r in range(1, ws.max_row + 1) if predicate(norm(cell(ws, r, col)))]


def row_table(
    ws: Worksheet,
    ctx: Context,
    *,
    anchor: str,
    mapping: Mapping[str, str],
    dimension: str,
    groups: Sequence[Group],
    label_col: int = 1,
    provenance: str = DEFAULT_PROVENANCE,
    base: Mapping[str, Any] | None = None,
    anchors_expected: int = 1,
    mgmt_by_anchor: Sequence[str | None] | None = None,
) -> list[Record]:
    """Parse blocks that start at a row whose ``label_col`` reads ``anchor``.

    The block holds one row per category and the same column groups on each row.
    ``dimension`` is the :class:`Record` field set from the row label.
    """
    mapped = _mapping(mapping)
    anchors = find_rows(ws, label_col, lambda t: t == norm(anchor))
    if len(anchors) != anchors_expected:
        raise SheetFormatError(
            f"Sheet {ctx.sheet}: expected {anchors_expected} {anchor!r} headers, "
            f"found {len(anchors)}"
        )
    records: list[Record] = []
    for n, header in enumerate(anchors):
        mgmt = mgmt_by_anchor[n] if mgmt_by_anchor else ctx.mgmt_category
        for row, code in _read_rows(ws, header, [label_col], mapped):
            cells = row_values(ws, row)
            row_base = {
                "owner": "all",
                "forest_scope": ctx.forest_scope,
                "mgmt_category": mgmt,
                **(base or {}),
                dimension: code,
            }
            for group in groups:
                records += _emit(cells, group, ctx, row_base, provenance)
    return records


def _owner_from_row(ws: Worksheet, row: int) -> str | None:
    return OWNER_KEYS.get(norm(cell(ws, row, 1)))


def stacked_owner_blocks(
    ws: Worksheet, anchor_rows: Sequence[int], sheet: str
) -> list[tuple[int, str]]:
    """Pair each header row with the owner heading above it (all, RMK, other owners)."""
    owner = "all"
    anchors = set(anchor_rows)
    out: list[tuple[int, str]] = []
    for row in range(1, ws.max_row + 1):
        found = _owner_from_row(ws, row)
        if found:
            owner = found
        if row in anchors:
            out.append((row, owner))
    if [o for _, o in out] != ["all", "rmk", "other"]:
        raise SheetFormatError(f"Sheet {sheet}: owner blocks {[o for _, o in out]} unexpected")
    return out


def panel_species_table(
    ws: Worksheet,
    ctx: Context,
    *,
    tokens: Sequence[Token],
    panel_mgmt: Sequence[str],
    provenance: str = DEFAULT_PROVENANCE,
    forest_scope: str | None = None,
) -> list[Record]:
    """Sheets 6 and 12: species rows x measures, panels side by side, owners stacked."""
    anchors = find_rows(ws, 1, lambda t: t == "enamuspuuliik")
    blocks = stacked_owner_blocks(ws, anchors, ctx.sheet)
    species_map = SPECIES_MAP
    records: list[Record] = []
    for header, owner in blocks:
        header_cells = row_values(ws, header)
        panel_cols = [i + 1 for i, v in enumerate(header_cells) if norm(v) == "enamuspuuliik"]
        if len(panel_cols) != len(panel_mgmt):
            raise SheetFormatError(
                f"Sheet {ctx.sheet} row {header}: {len(panel_cols)} panels, "
                f"expected {len(panel_mgmt)}"
            )
        for col, mgmt in zip(panel_cols, panel_mgmt, strict=True):
            for row, code in _read_rows(ws, header, [col], species_map):
                cells = row_values(ws, row)
                base = {
                    "owner": owner,
                    "mgmt_category": mgmt,
                    "forest_scope": forest_scope or ctx.forest_scope,
                    "species": code,
                }
                records += _emit(cells, Group(col + 1, tokens), ctx, base, provenance)
    return records


def class_by_species_table(
    ws: Worksheet,
    ctx: Context,
    *,
    class_dimension: str,
    class_map: Mapping[str, str],
    tokens: Sequence[Token],
    panel_mgmt: Sequence[str],
    header_anchor: str,
    forest_scope: str,
    label_span: int = 1,
    provenance: str = DEFAULT_PROVENANCE,
) -> list[Record]:
    """Sheets 13-17: class rows x species column groups, panels side by side.

    Owner blocks are stacked; only sheets that print them have more than one block.
    ``label_span`` is how many columns from the panel start may hold the class label
    (sheets 16 and 17 print a section label before it). ``header_anchor`` is the first
    words of the class column header (for example ``"Vanuse-klass"``); the species names
    follow on the next row.
    """
    mapped_class = _mapping(class_map)
    species_map = SPECIES_MAP
    anchors = [
        r
        for r in range(1, ws.max_row + 1)
        if any(norm(cell(ws, r, c)).startswith(norm(header_anchor)) for c in (1, 2))
        and norm(cell(ws, r, 1)) != ""
    ]
    blocks = stacked_owner_blocks(ws, anchors, ctx.sheet)
    records: list[Record] = []
    for header, owner in blocks:
        species_row = header + 1
        species_cells = row_values(ws, species_row)
        header_cells = row_values(ws, header)
        starts = [
            i + 1 for i, v in enumerate(header_cells) if norm(v).startswith(norm(header_anchor))
        ]
        if len(starts) != len(panel_mgmt):
            raise SheetFormatError(
                f"Sheet {ctx.sheet} row {header}: {len(starts)} panels, expected {len(panel_mgmt)}"
            )
        bounds = [*starts[1:], len(species_cells) + 1]
        for start, end, mgmt in zip(starts, bounds, panel_mgmt, strict=True):
            groups = [
                Group(col, tokens, {"species": code})
                for col in range(start, end)
                if (code := try_code(species_cells[col - 1], species_map))
            ]
            if len(groups) != 8:
                raise SheetFormatError(
                    f"Sheet {ctx.sheet} row {species_row}: {len(groups)} species groups, expected 8"
                )
            for row, code in _read_rows(
                ws, species_row, range(start, start + label_span), mapped_class
            ):
                cells = row_values(ws, row)
                base = {
                    "owner": owner,
                    "mgmt_category": mgmt,
                    "forest_scope": forest_scope,
                    class_dimension: code,
                }
                for group in groups:
                    records += _emit(cells, group, ctx, base, provenance)
    return records
