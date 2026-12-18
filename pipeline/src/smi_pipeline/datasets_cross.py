"""Registry of the 2025 cross-section datasets built from sheets 3 and 5-23."""

from __future__ import annotations

from collections.abc import Callable, Mapping
from functools import partial
from typing import Any

from openpyxl.worksheet.worksheet import Worksheet

from smi_pipeline import labels
from smi_pipeline.cells import SheetFormatError, cell, number, row_values
from smi_pipeline.datasets import Dataset
from smi_pipeline.parsers import INVENTORY_YEAR, Context
from smi_pipeline.parsers_cross import (
    SPECIES_MAP,
    Group,
    _emit,
    class_by_species_table,
    find_rows,
    norm,
    panel_species_table,
    row_table,
    stacked_owner_blocks,
    try_code,
)
from smi_pipeline.schema import Record

OWNER_COLS = {"all": 0, "rmk": 1, "other": 2}


def _owner_groups(
    first_col: int, width: int, tokens: tuple[str, ...], extra: dict[str, str] | None = None
) -> list[Group]:
    """Three owner groups (all, RMK, other) of ``width`` columns from ``first_col``."""
    return [
        Group(first_col + width * i, tokens, {"owner": owner, **(extra or {})})
        for owner, i in OWNER_COLS.items()
    ]


# --- sheet 3 -------------------------------------------------------------------------

_COVER_ROWS = {
    "metsadeosakaalkogueestis": ("forest_land", "estonia"),
    "metsadeosakaalpeipsijavõrtsjärveta": ("forest_land", "excl_large_lakes"),
    "puistuteosakaalkogueestis": ("stands", "estonia"),
    "puistuteosakaalpeipsijavõrtsjärveta": ("stands", "excl_large_lakes"),
    "metsadeosakaalfrajärgikogueestis": ("fra_forest", "estonia"),
    "metsadeosakaalfrajärgipeipsijavõrtsjärveta": ("fra_forest", "excl_large_lakes"),
}


def _forest_cover(ws: Worksheet, ctx: Context) -> list[Record]:
    """Sheet 3: forest cover under three forest definitions and two area bases."""
    records: list[Record] = []
    seen = 0
    for row in range(1, ws.max_row + 1):
        key = norm(cell(ws, row, 1))
        if key not in _COVER_ROWS:
            continue
        scope, base = _COVER_ROWS[key]
        cells = row_values(ws, row)
        common: dict[str, Any] = {"owner": "all", "mgmt_category": "all"}
        for indicator, column, land in (
            ("area", 2, f"total_{base}"),
            ("area", 3, scope),
            ("forest_cover", 4, f"total_{base}"),
        ):
            value = number(cells[column - 1])
            if value is None:
                raise SheetFormatError(f"Sheet {ctx.sheet} row {row}: value missing")
            records.append(
                Record(
                    dataset=ctx.dataset,
                    source_sheet=ctx.sheet,
                    indicator=indicator,
                    year=INVENTORY_YEAR,
                    value=value,
                    provenance="smi_estimate",
                    forest_scope=scope if column > 2 else None,
                    land_category=land,
                    **common,
                )
            )
        seen += 1
    if seen != len(_COVER_ROWS):
        raise SheetFormatError(f"Sheet {ctx.sheet}: expected {len(_COVER_ROWS)} rows, found {seen}")
    return records


# --- sheet 5 -------------------------------------------------------------------------


def _naturalness(ws: Worksheet, ctx: Context) -> list[Record]:
    return row_table(
        ws,
        ctx,
        anchor="Looduslikkuse klass",
        mapping=labels.NATURALNESS,
        dimension="naturalness",
        groups=_owner_groups(2, 3, ("area", "share", "err")),
        base={"forest_scope": "forest_land", "mgmt_category": "all"},
    )


# --- sheets 7-10 (stands by dominant species, owner columns) ------------------------------


def _species_owner_table(
    panel_mgmt: tuple[str, ...],
    width: int,
    tokens: tuple[str, ...],
    *,
    scope: str,
    provenance: str = "smi_estimate",
) -> Callable[[Worksheet, Context], list[Record]]:
    """Species rows x owner column groups; panels side by side are found from the header."""

    def parse(ws: Worksheet, ctx: Context) -> list[Record]:
        header = find_rows(ws, 1, lambda t: t == "enamuspuuliik")
        if len(header) != 1:
            raise SheetFormatError(f"Sheet {ctx.sheet}: species header not found")
        panel_cols = [
            c + 1 for c, v in enumerate(row_values(ws, header[0])) if norm(v) == "enamuspuuliik"
        ]
        if len(panel_cols) != len(panel_mgmt):
            raise SheetFormatError(f"Sheet {ctx.sheet}: {len(panel_cols)} panels found")
        records: list[Record] = []
        for col, mgmt in zip(panel_cols, panel_mgmt, strict=True):
            records += row_table(
                ws,
                ctx,
                anchor="Enamuspuuliik",
                label_col=col,
                mapping=SPECIES_MAP,
                dimension="species",
                groups=_owner_groups(col + 1, width, tokens),
                provenance=provenance,
                base={"forest_scope": scope, "mgmt_category": mgmt},
            )
        return records

    return parse


def _bonitet(ws: Worksheet, ctx: Context) -> list[Record]:
    """Sheet 8: two stacked tables (all stands, managed stands)."""
    return row_table(
        ws,
        ctx,
        anchor="Enamuspuuliik",
        mapping=SPECIES_MAP,
        dimension="species",
        groups=_owner_groups(2, 2, ("site_index", "err")),
        base={"forest_scope": "stands"},
        anchors_expected=2,
        mgmt_by_anchor=["all", "managed"],
    )


def _deadwood_species(ws: Worksheet, ctx: Context) -> list[Record]:
    """Sheet 20: dead stock by dominant species, standing vs downed, plus decayed wood."""
    groups: list[Group] = []
    for owner, i in OWNER_COLS.items():
        base = 2 + 4 * i
        groups.append(
            Group(
                base,
                ("deadwood_stock", "share_deadwood"),
                {"owner": owner, "deadwood_type": "dry_standing"},
            )
        )
        groups.append(
            Group(
                base + 2,
                ("deadwood_stock", "share_deadwood"),
                {"owner": owner, "deadwood_type": "downed"},
            )
        )
    records = row_table(
        ws,
        ctx,
        anchor="Puuliik",
        mapping=SPECIES_MAP,
        dimension="species",
        groups=groups,
        base={"forest_scope": "forest_land", "mgmt_category": "all"},
    )
    # Decayed wood ("kõdupuit") is reported for the whole forest only, below the table.
    anchor = find_rows(ws, 1, lambda t: t.startswith("kõdupuit"))
    if len(anchor) != 1:
        raise SheetFormatError(f"Sheet {ctx.sheet}: 'Kõdupuit' heading not found")
    per_ha = row_values(ws, anchor[0] + 1)
    total = row_values(ws, anchor[0] + 2)
    if norm(per_ha[0]) != "keskmiselt m3/ha".replace(" ", "") or norm(total[0]) != "tuhatm3":
        raise SheetFormatError(f"Sheet {ctx.sheet}: unexpected 'Kõdupuit' rows")
    for owner, i in OWNER_COLS.items():
        for indicator, cells in (("deadwood_per_ha", per_ha), ("deadwood_stock", total)):
            value = number(cells[1 + 4 * i])
            if value is None:
                raise SheetFormatError(f"Sheet {ctx.sheet}: decayed wood value missing")
            records.append(
                Record(
                    dataset=ctx.dataset,
                    source_sheet=ctx.sheet,
                    indicator=indicator,
                    year=INVENTORY_YEAR,
                    value=value,
                    provenance="smi_estimate",
                    owner=owner,
                    mgmt_category="all",
                    forest_scope="forest_land",
                    species="total",
                    deadwood_type="decayed",
                )
            )
    return records


# --- sheet 19 --------------------------------------------------------------------------


def _tree_species_stock(ws: Worksheet, ctx: Context) -> list[Record]:
    """Sheet 19: growing stock by tree species (living) and dead wood stock on forest land."""
    species_map = {norm(k): v for k, v in labels.TREE_SPECIES.items()}
    records: list[Record] = []
    last: tuple[str, dict[str, str]] | None = None
    started = False
    for row in range(1, ws.max_row + 1):
        label = norm(cell(ws, row, 1))
        cells = row_values(ws, row)
        entry: tuple[str, str, dict[str, str]] | None = None
        if label in species_map:
            entry = ("growing_stock", "share_growing_stock", {"species": species_map[label]})
        elif label.startswith("kokku(kasvavadpuud"):
            entry = ("growing_stock", "share_growing_stock", {"species": "total"})
        elif label.startswith("kuivanud"):
            entry = ("deadwood_stock", "deadwood_share_of_stock", {"deadwood_type": "dry_standing"})
        elif label.startswith("murdunud"):
            entry = ("deadwood_stock", "deadwood_share_of_stock", {"deadwood_type": "downed"})
        elif label.startswith("kokku(surnudpui"):
            entry = ("deadwood_stock", "deadwood_share_of_stock", {"deadwood_type": "total"})
        if entry is not None:
            started = True
            indicator, share, dims = entry
            for owner, i in OWNER_COLS.items():
                value = number(cells[2 + 2 * i])
                share_value = number(cells[3 + 2 * i])
                if value is None:
                    raise SheetFormatError(f"Sheet {ctx.sheet} row {row}: value missing")
                common = {
                    "owner": owner,
                    "mgmt_category": "all",
                    "forest_scope": "forest_land",
                    **dims,
                }
                records.append(_rec(ctx, indicator, value, common))
                if share and share_value is not None:
                    records.append(_rec(ctx, share, share_value, common))
            last = (indicator, dims)
        elif started and label.startswith("keskmiselt") and last is not None:
            per_ha = "stock_per_ha" if last[0] == "growing_stock" else "deadwood_per_ha"
            for owner, i in OWNER_COLS.items():
                value = number(cells[2 + 2 * i])
                if value is None:
                    raise SheetFormatError(f"Sheet {ctx.sheet} row {row}: per-ha value missing")
                common = {
                    "owner": owner,
                    "mgmt_category": "all",
                    "forest_scope": "forest_land",
                    **last[1],
                }
                records.append(_rec(ctx, per_ha, value, common))
    if len({r.species for r in records if r.species}) != len(labels.TREE_SPECIES) + 1:
        raise SheetFormatError(f"Sheet {ctx.sheet}: tree species list changed")
    return records


def _rec(ctx: Context, indicator: str, value: float, dims: Mapping[str, Any]) -> Record:
    return Record(
        dataset=ctx.dataset,
        source_sheet=ctx.sheet,
        indicator=indicator,
        year=INVENTORY_YEAR,
        value=value,
        provenance="smi_estimate",
        **dims,
    )


# --- sheet 18 --------------------------------------------------------------------------

_FOREST_TYPE_PANELS = (("all", 1), ("managed", 14))


def _forest_type_rows(ws: Worksheet, header: int, sheet: str) -> list[tuple[int, str, str, str]]:
    """Rows of the left panel as (row, forest type group, site type, KKT code or '')."""
    groups_map = {norm(k): v for k, v in labels.FOREST_TYPE_GROUPS.items()}
    out: list[tuple[int, str, str, str]] = []
    group: str | None = None
    for row in range(header + 1, ws.max_row + 1):
        cells = row_values(ws, row)
        head, code, name = norm(cells[0]), squash_code(cells[1]), norm(cells[2])
        if head == "kokku" and not code and not name:
            out.append((row, "total", "total", ""))
            return out
        if head in groups_map:
            group = groups_map[head]
        if group is None:
            continue  # unit row and other rows above the first group
        if name == "kokku" and not code:
            out.append((row, group, "total", ""))
        elif code:
            out.append((row, group, code, code))
    raise SheetFormatError(f"Sheet {sheet}: grand total row not found")


def _forest_types(ws: Worksheet, ctx: Context) -> list[Record]:
    """Sheet 18: area by forest site type (KKT) with forest-type group subtotals."""
    header = find_rows(ws, 1, lambda t: t == "metsatüüp")
    if len(header) != 1:
        raise SheetFormatError(f"Sheet {ctx.sheet}: 'Metsatüüp' header not found")
    rows = _forest_type_rows(ws, header[0], ctx.sheet)
    records: list[Record] = []
    for mgmt, first in _FOREST_TYPE_PANELS:
        for row, group, site, code in rows:
            cells = row_values(ws, row)
            if code and squash_code(cells[first]) != code:
                raise SheetFormatError(f"Sheet {ctx.sheet} row {row}: panels disagree on KKT")
            for owner, i in OWNER_COLS.items():
                dims = {
                    "owner": owner,
                    "mgmt_category": mgmt,
                    "forest_scope": "forest_land",
                    "forest_type": group,
                    "site_type": site,
                }
                records += _emit(
                    cells,
                    Group(first + 3 + 3 * i, ("area", "share", "err")),
                    ctx,
                    dims,
                    "smi_estimate",
                )
    return records


def squash_code(value: object) -> str:
    """KKT code of a forest site type row ('KL', 'JM'); empty when the cell is blank."""
    return str(value).strip().upper() if value not in (None, "") else ""


# --- sheets 22-23 -----------------------------------------------------------------------

_HARVEST_TOKENS = (
    "harvest_area",
    "share",
    "err",
    "harvest_volume",
    "harvest_volume_dead",
    "share_volume",
    "err",
    "harvest_removal_per_ha",
    "err",
)


def _harvest_cuts(period: str) -> Callable[[Worksheet, Context], list[Record]]:
    group_map = {norm(k): v for k, v in labels.HARVEST_GROUPS.items()}
    type_map = {norm(k): v for k, v in labels.HARVEST_TYPES.items()}

    def parse(ws: Worksheet, ctx: Context) -> list[Record]:
        headers = find_rows(ws, 1, lambda t: t == "grupp")
        blocks = stacked_owner_blocks(ws, headers, ctx.sheet)
        records: list[Record] = []
        for header, owner in blocks:
            group = ""
            for row in range(header + 1, ws.max_row + 1):
                cells = row_values(ws, row)
                first = norm(cells[0])
                if first in group_map:
                    group = group_map[first]
                elif first:
                    break
                if not group:
                    raise SheetFormatError(f"Sheet {ctx.sheet} row {row}: no cutting group")
                cut = "total" if group == "total" else try_code(cells[1], type_map)
                if cut is None:
                    raise SheetFormatError(f"Sheet {ctx.sheet} row {row}: unknown cutting type")
                dims = {
                    "owner": owner,
                    "mgmt_category": "all",
                    "forest_scope": "forest_land",
                    "harvest_group": group,
                    "harvest_type": cut,
                    "period": period,
                }
                records += _emit(
                    cells,
                    Group(3, _HARVEST_TOKENS),
                    ctx,
                    dims,
                    "smi_estimate",
                    year=2024,
                )
                if group == "total":
                    break
        return records

    return parse


# --- registry --------------------------------------------------------------------------

CROSS_DATASETS: tuple[Dataset, ...] = (
    Dataset(
        "forest_cover_2025",
        "3.",
        "Eesti metsasus 2025",
        "Forest cover of Estonia, 2025",
        "Forest land and stands as a share of Estonia's area, with and without Lake Peipsi "
        "and Lake Võrtsjärv, and forest land by the FRA definition. SMI 2025.",
        _forest_cover,
    ),
    Dataset(
        "naturalness_2025",
        "5.",
        "Metsamaa looduslikkus 2025",
        "Forest land by naturalness class, 2025",
        "Forest land area (1000 ha) by naturalness class (FRA 2005), with relative error and "
        "share. 'natural_forest' is a subset of 'primary'. SMI 2025.",
        _naturalness,
        forest_scope="forest_land",
    ),
    Dataset(
        "species_composition_2025",
        "6.",
        "Metsamaa pindala ja tagavara enamuspuuliigiti 2025",
        "Forest land area and growing stock by dominant species, 2025",
        "Area, growing stock and stock per ha by dominant species for all forest land and "
        "for managed (FAWS) forest land, by owner group. SMI 2025.",
        partial(
            panel_species_table,
            tokens=(
                "area",
                "share",
                "err",
                "growing_stock",
                "share_growing_stock",
                "err",
                "stock_per_ha",
                "err",
            ),
            panel_mgmt=("all", "managed"),
        ),
        forest_scope="forest_land",
    ),
    Dataset(
        "stand_age_2025",
        "7.",
        "Puistute keskmine vanus 2025",
        "Mean stand age, 2025",
        "Mean age (years) of stands by dominant species and owner group, for all stands "
        "and for managed stands. SMI 2025.",
        _species_owner_table(("all", "managed"), 2, ("stand_age", "err"), scope="stands"),
        forest_scope="stands",
    ),
    Dataset(
        "site_index_2025",
        "8.",
        "Puistute keskmine boniteet 2025",
        "Mean site index of stands, 2025",
        "Mean site index (boniteet; lower value = more productive site) of stands by "
        "dominant species and owner group, for all and managed stands. SMI 2025.",
        _bonitet,
        forest_scope="stands",
    ),
    Dataset(
        "stocking_basal_area_2025",
        "9.",
        "Keskmine täius ja rinnaspindala 2025",
        "Mean relative stocking and basal area, 2025",
        "Mean relative stocking (täius, %) and basal area (m2/ha) of stands by dominant "
        "species and owner group. SMI 2025.",
        _species_owner_table(
            ("all",), 4, ("relative_stocking", "err", "basal_area", "err"), scope="stands"
        ),
        forest_scope="stands",
        mgmt_category="all",
    ),
    Dataset(
        "stock_per_ha_2025",
        "10.",
        "Puistute keskmine hektaritagavara 2025",
        "Mean stock per hectare of stands, 2025",
        "Mean growing stock per hectare (m3/ha) of stands by dominant species and owner "
        "group. SMI 2025.",
        _species_owner_table(("all",), 2, ("stock_per_ha", "err"), scope="stands"),
        forest_scope="stands",
        mgmt_category="all",
    ),
    Dataset(
        "increment_2025",
        "11.",
        "Metsamaa tagavara juurdekasv enamuspuuliigiti 2025",
        "Annual increment of forest land by dominant species, 2025",
        "Annual growing stock increment (1000 m3/a) and increment per ha by dominant species "
        "and owner group. Model-based, without the University of Tartu mathematicians' "
        "supplement (source footnote), so not comparable with the series figures. SMI 2025.",
        _species_owner_table(
            ("all",),
            4,
            ("increment", "share_increment", "err", "increment_per_ha"),
            scope="forest_land",
            provenance="smi_model_increment",
        ),
        forest_scope="forest_land",
        mgmt_category="all",
    ),
    Dataset(
        "stands_increment_2025",
        "12.",
        "Puistute pindala, tagavara ja juurdekasv enamuspuuliigiti 2025",
        "Stand area, growing stock and increment by dominant species, 2025",
        "Area, growing stock and annual increment of stands by dominant species, for all "
        "and managed stands, by owner group. Increment is model-based without the University "
        "of Tartu supplement (source footnote). SMI 2025.",
        partial(
            panel_species_table,
            tokens=(
                "area",
                "share",
                "err",
                "growing_stock",
                "share_growing_stock",
                "err",
                "increment",
                "share_increment",
                "err",
            ),
            panel_mgmt=("all", "managed"),
            forest_scope="stands",
        ),
        forest_scope="stands",
    ),
    Dataset(
        "age_species_2025",
        "13.",
        "Puistute jagunemine vanuseklassidesse enamuspuuliigiti 2025",
        "Stand area by age class and dominant species, 2025",
        "Stand area (1000 ha) by 10-year age class and dominant species, for all and "
        "managed stands, by owner group. SMI 2025.",
        partial(
            class_by_species_table,
            class_dimension="age_class",
            class_map=labels.AGE_CLASSES_WITH_TOTAL,
            tokens=("area", "share", "err"),
            panel_mgmt=("all", "managed"),
            header_anchor="Vanuse-klass",
            forest_scope="stands",
        ),
        forest_scope="stands",
    ),
    Dataset(
        "site_class_species_2025",
        "14.",
        "Puistute jagunemine boniteediklassidesse enamuspuuliigiti 2025",
        "Stand area by site class and dominant species, 2025",
        "Stand area (1000 ha) by site class (boniteediklass) and dominant species, by owner "
        "group. SMI 2025.",
        partial(
            class_by_species_table,
            class_dimension="site_class",
            class_map=labels.SITE_CLASSES,
            tokens=("area", "share", "err"),
            panel_mgmt=("all",),
            header_anchor="Boniteedi-klass",
            forest_scope="stands",
        ),
        forest_scope="stands",
        mgmt_category="all",
    ),
    Dataset(
        "stock_per_ha_age_2025",
        "15.",
        "Puistute hektaritagavara vanuseklassiti ja enamuspuuliigiti 2025",
        "Stock per hectare by age class and dominant species, 2025",
        "Mean growing stock per hectare (m3/ha) of stands by 10-year age class and dominant "
        "species, for all and managed stands, by owner group. SMI 2025.",
        partial(
            class_by_species_table,
            class_dimension="age_class",
            class_map=labels.AGE_CLASSES_WITH_TOTAL,
            tokens=("stock_per_ha", "err"),
            panel_mgmt=("all", "managed"),
            header_anchor="Vanuse-klass",
            forest_scope="stands",
        ),
        forest_scope="stands",
    ),
    Dataset(
        "development_class_2025",
        "16.",
        "Metsamaa pindala jagunemine arenguklassidesse enamuspuuliigiti 2025",
        "Forest land area by development class and dominant species, 2025",
        "Forest land area (1000 ha) by development class (open area, unclassified area, "
        "young stand, pole stand, middle-aged, maturing, mature) and dominant species, for all "
        "and managed forest land, by owner group. SMI 2025.",
        partial(
            class_by_species_table,
            class_dimension="dev_class",
            class_map=labels.DEV_CLASSES,
            tokens=("area", "share", "err"),
            panel_mgmt=("all", "managed"),
            header_anchor="Arengu-klass",
            label_span=3,
            forest_scope="forest_land",
        ),
        forest_scope="forest_land",
    ),
    Dataset(
        "stock_per_ha_development_2025",
        "17.",
        "Metsamaa hektaritagavara arenguklassides ja enamuspuuliigiti 2025",
        "Stock per hectare by development class and dominant species, 2025",
        "Mean growing stock per hectare (m3/ha) of forest land by development class and "
        "dominant species, for all and managed forest land, by owner group. SMI 2025.",
        partial(
            class_by_species_table,
            class_dimension="dev_class",
            class_map=labels.DEV_CLASSES,
            tokens=("stock_per_ha", "err"),
            panel_mgmt=("all", "managed"),
            header_anchor="Arengu-klass",
            label_span=3,
            forest_scope="forest_land",
        ),
        forest_scope="forest_land",
    ),
    Dataset(
        "forest_types_2025",
        "18.",
        "Metsamaa tüpoloogiline jagunemine (kasvukohatüübid) 2025",
        "Forest land by forest site type (KKT), 2025",
        "Forest land area (1000 ha) by forest type group and forest site type (KKT code), "
        "with group subtotals ('total'), for all and managed forests, by owner group. "
        "SMI 2025.",
        _forest_types,
        forest_scope="forest_land",
    ),
    Dataset(
        "tree_species_stock_2025",
        "19.",
        "Puuliikide tagavara metsamaal 2025",
        "Growing stock by tree species and dead wood stock, 2025",
        "Growing stock of living trees (1000 m3) by tree species, and the stock of dead wood "
        "(standing dry trees, broken and downed trees). Tree species shares are of living "
        "growing stock; dead wood shares are of living plus dead stock "
        "(16106 / (461709 + 38688) = 3.22 %). "
        "SMI 2025.",
        _tree_species_stock,
        forest_scope="forest_land",
        mgmt_category="all",
    ),
    Dataset(
        "deadwood_species_2025",
        "20.",
        "Surnud metsa tagavara metsamaal puuliikide lõikes 2025",
        "Dead wood stock by dominant species, 2025",
        "Dead wood stock (1000 m3) of standing dry trees and downed trees by species, "
        "with the share of the type's total, and decayed wood (kõdupuit) for the whole forest. "
        "SMI 2025.",
        _deadwood_species,
        forest_scope="forest_land",
        mgmt_category="all",
    ),
    Dataset(
        "damaged_forest_2025",
        "21.",
        "Kahjustatud metsamaa pindala enamuspuuliigi järgi 2025",
        "Damaged forest land area by dominant species, 2025",
        "Area (1000 ha) of forest land with recorded damage, by dominant species and owner "
        "group, with relative error and share. SMI 2025.",
        partial(
            row_table,
            anchor="Enamuspuuliik",
            mapping=SPECIES_MAP,
            dimension="species",
            groups=_owner_groups(2, 3, ("area", "share", "err")),
            base={"forest_scope": "forest_land", "mgmt_category": "all"},
        ),
        forest_scope="forest_land",
        mgmt_category="all",
    ),
    Dataset(
        "harvest_2024",
        "22.",
        "2024. a raiete maht metsamaal",
        "Cuttings on forest land, 2024",
        "Area, volume (incl. dead trees), share and removal per hectare by cutting group "
        "and type, by owner group. Cutting year 2024.",
        _harvest_cuts("2024"),
        forest_scope="forest_land",
    ),
    Dataset(
        "harvest_5y_mean",
        "23.",
        "Viie aasta keskmine raiete maht metsamaal",
        "Cuttings on forest land, five-year mean",
        "As harvest_2024, as a five-year mean. The workbook does not state the years; "
        "`year` holds 2024 and `period` is 'mean_5y' (to be confirmed with the publisher).",
        _harvest_cuts("mean_5y"),
        forest_scope="forest_land",
    ),
)
