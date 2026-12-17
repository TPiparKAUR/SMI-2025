"""Parsers for the sheet layouts used in the SMI result workbook.

Each parser reads one sheet and returns :class:`~smi_pipeline.schema.Record` objects.
Parsers locate blocks by their header text rather than fixed row numbers where the
layout allows it, and raise :class:`~smi_pipeline.cells.SheetFormatError` on any
label they do not recognise, so a changed layout fails the build instead of
producing silently wrong numbers.
"""

from __future__ import annotations

import logging
from collections.abc import Sequence
from dataclasses import dataclass, replace
from typing import Any

from openpyxl.worksheet.worksheet import Worksheet

from smi_pipeline import labels
from smi_pipeline.cells import CellValue, SheetFormatError, cell, lookup, number, row_values, squash
from smi_pipeline.schema import Record

log = logging.getLogger(__name__)

INVENTORY_YEAR = 2025


@dataclass(frozen=True, slots=True)
class Context:
    """Dimensions shared by every record of one dataset."""

    dataset: str
    sheet: str
    forest_scope: str | None = None
    mgmt_category: str | None = None


def _years(cells: Sequence[CellValue], start: int) -> dict[int, int]:
    """Map 0-based column index -> year for integer year headers from ``start``."""
    out: dict[int, int] = {}
    for idx in range(start, len(cells)):
        value = cells[idx]
        if isinstance(value, int) and 1900 < value < 2100:
            out[idx] = value
    if not out:
        raise SheetFormatError("No year header found")
    return out


def _series_indicator(title: str, sheet: str) -> str:
    upper = squash(title).upper()
    if "HEKTARITAGAVARA" in upper:
        return "stock_per_ha"
    if "TAGAVARA" in upper:
        return "growing_stock"
    if "PINDALA" in upper:
        return "area"
    raise SheetFormatError(f"Sheet {sheet}: cannot tell indicator from block title {title!r}")


def species_series(ws: Worksheet, ctx: Context) -> list[Record]:
    """Parse sheets 25-30: blocks of area, growing stock and stock per ha by species x year.

    A block starts with a title in column B (for example ``"METSAMAA PINDALA (1000 ha)"``)
    followed by a row whose column A reads ``"puuliik"`` and whose other cells are years.
    """
    records: list[Record] = []
    max_row = ws.max_row
    row = 1
    blocks = 0
    while row <= max_row:
        title = cell(ws, row, 2)
        below = cell(ws, row + 1, 1)
        if isinstance(title, str) and "(" in title and squash(below).lower() == "puuliik":
            indicator = _series_indicator(title, ctx.sheet)
            # Volume series were recomputed back to 1999 with the 2025 method; area is not
            # affected by the method change. See docs/open-questions.md.
            provenance = "smi_recomputed" if indicator != "area" else "smi_estimate"
            years = _years(row_values(ws, row + 1), start=1)
            blocks += 1
            row += 2
            while row <= max_row and cell(ws, row, 1) not in (None, ""):
                cells = row_values(ws, row)
                species = lookup(str(cells[0]), labels.SPECIES, sheet=ctx.sheet)
                for idx, year in years.items():
                    value = number(cells[idx])
                    if value is None:
                        continue
                    records.append(
                        Record(
                            dataset=ctx.dataset,
                            source_sheet=ctx.sheet,
                            indicator=indicator,
                            year=year,
                            value=value,
                            provenance=provenance,
                            forest_scope=ctx.forest_scope,
                            mgmt_category=ctx.mgmt_category,
                            owner="all",
                            species=species,
                        )
                    )
                row += 1
        row += 1
    if blocks != 3:
        raise SheetFormatError(f"Sheet {ctx.sheet}: expected 3 blocks, found {blocks}")
    return records


def harvest_series(ws: Worksheet, ctx: Context, indicator: str) -> list[Record]:
    """Parse sheets 33-35: harvest by group and type x year, for all, RMK and other owners."""
    records: list[Record] = []
    owner = "all"
    blocks = 0
    row = 1
    max_row = ws.max_row
    while row <= max_row:
        head = squash(cell(ws, row, 1)).lower()
        if head in labels.OWNER_HEADERS:
            owner = labels.OWNER_HEADERS[head]
        if head == "grupp":
            years = _years(row_values(ws, row), start=2)
            blocks += 1
            group = ""
            row += 1
            while row <= max_row:
                cells = row_values(ws, row)
                first = squash(cells[0])
                if first.lower().startswith("*") or (not first and not cells[1]):
                    break
                if first:
                    group = lookup(first, labels.HARVEST_GROUPS, sheet=ctx.sheet)
                if group == "total":
                    harvest_type = "total"
                else:
                    harvest_type = lookup(str(cells[1]), labels.HARVEST_TYPES, sheet=ctx.sheet)
                for idx, year in years.items():
                    value = number(cells[idx])
                    if value is None:
                        continue
                    records.append(
                        Record(
                            dataset=ctx.dataset,
                            source_sheet=ctx.sheet,
                            indicator=indicator,
                            year=year,
                            value=value,
                            provenance="smi_estimate",
                            owner=owner,
                            mgmt_category="all",
                            forest_scope="forest_land",
                            harvest_group=group,
                            harvest_type=harvest_type,
                        )
                    )
                row += 1
                if group == "total":
                    break
        row += 1
    if blocks != 3:
        raise SheetFormatError(f"Sheet {ctx.sheet}: expected 3 owner blocks, found {blocks}")
    return records


def age_class_series(ws: Worksheet, ctx: Context) -> list[Record]:
    """Parse sheets 31-32: forest land area by age class x year, total and by species."""
    records: list[Record] = []
    species: str | None = None
    blocks = 0
    warned = False
    row = 1
    max_row = ws.max_row
    while row <= max_row:
        head = squash(cell(ws, row, 1))
        upper = head.upper()
        if "VANUSEKLASSIDESSE" in upper and row > 1:
            if upper.endswith("KOKKU"):
                species = "total"
            else:
                first_word = head.split(" PINDALA")[0].lower()
                first_word = first_word.removeprefix("majandatavate ")
                species = lookup(first_word, labels.AGE_BLOCK_SPECIES, sheet=ctx.sheet)
        if head.lower() == "aasta":
            if species is None:
                raise SheetFormatError(f"Sheet {ctx.sheet}: age-class block without a title")
            header = row_values(ws, row)
            columns: dict[int, str] = {}
            for idx in range(1, len(header)):
                raw = squash(header[idx])
                if not raw:
                    continue
                if raw in labels.AGE_CLASS_TYPOS:
                    if not warned:
                        log.warning(
                            "Sheet %s: age class %r read as %r",
                            ctx.sheet,
                            raw,
                            labels.AGE_CLASS_TYPOS[raw],
                        )
                        warned = True
                    raw = labels.AGE_CLASS_TYPOS[raw]
                columns[idx] = lookup(raw, labels.AGE_CLASSES, sheet=ctx.sheet)
            blocks += 1
            row += 1
            while row <= max_row and isinstance(cell(ws, row, 1), int):
                cells = row_values(ws, row)
                year = cells[0]
                if not isinstance(year, int):
                    raise SheetFormatError(f"Sheet {ctx.sheet} row {row}: year expected")
                for idx, age_class in columns.items():
                    value = number(cells[idx])
                    if value is None:
                        continue
                    records.append(
                        Record(
                            dataset=ctx.dataset,
                            source_sheet=ctx.sheet,
                            indicator="area",
                            year=year,
                            value=value,
                            provenance="smi_estimate",
                            owner="all",
                            mgmt_category=ctx.mgmt_category,
                            forest_scope="forest_land",
                            species=species,
                            age_class=age_class,
                        )
                    )
                row += 1
            species = None
            continue
        row += 1
    if blocks != 8:
        raise SheetFormatError(f"Sheet {ctx.sheet}: expected 8 age-class blocks, found {blocks}")
    return records


@dataclass(frozen=True, slots=True)
class ValueColumn:
    """Where one value and its relative error sit in a cross-section table (1-based)."""

    indicator: str
    column: int
    error_column: int | None = None
    owner: str | None = None
    mgmt_category: str | None = None
    land_category: str | None = None


def _rows(ws: Worksheet, first: int, last: int) -> list[tuple[int, list[CellValue]]]:
    return [(r, row_values(ws, r)) for r in range(first, last + 1)]


def cross_section(
    ws: Worksheet,
    ctx: Context,
    *,
    first_row: int,
    last_row: int,
    dimension: str,
    mapping: dict[str, str],
    columns: list[ValueColumn],
) -> list[Record]:
    """Parse a 2025 table: one row per category, fixed value and error columns."""
    records: list[Record] = []
    for row, cells in _rows(ws, first_row, last_row):
        code = lookup(str(cells[0]), mapping, sheet=ctx.sheet)
        for spec in columns:
            value = number(cells[spec.column - 1])
            if value is None:
                continue
            error = number(cells[spec.error_column - 1]) if spec.error_column else None
            record = Record(
                dataset=ctx.dataset,
                source_sheet=ctx.sheet,
                indicator=spec.indicator,
                year=INVENTORY_YEAR,
                value=value,
                rel_error_pct=error,
                provenance="smi_estimate",
                owner=spec.owner,
                mgmt_category=spec.mgmt_category or ctx.mgmt_category,
                forest_scope=ctx.forest_scope,
                land_category=spec.land_category,
            )
            changes: dict[str, Any] = {dimension: code}
            records.append(replace(record, **changes))
        log.debug("Sheet %s row %d parsed", ctx.sheet, row)
    return records
