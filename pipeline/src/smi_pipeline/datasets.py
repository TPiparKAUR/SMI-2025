"""Registry of the datasets the pipeline builds, with sheet, parser and description."""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass

from openpyxl.worksheet.worksheet import Worksheet

from smi_pipeline import labels
from smi_pipeline.parsers import (
    Context,
    ValueColumn,
    age_class_series,
    cross_section,
    harvest_series,
    species_series,
)
from smi_pipeline.schema import Record

V = ValueColumn


@dataclass(frozen=True, slots=True)
class Dataset:
    """One processed dataset: its name, source sheet, parser and description."""

    name: str
    sheet: str
    title_et: str
    title_en: str
    description: str
    parse: Callable[[Worksheet, Context], list[Record]]
    forest_scope: str | None = None
    mgmt_category: str | None = None

    def context(self) -> Context:
        """Shared dimensions for this dataset's records."""
        return Context(
            dataset=self.name,
            sheet=self.sheet,
            forest_scope=self.forest_scope,
            mgmt_category=self.mgmt_category,
        )


def _land_cover(ws: Worksheet, ctx: Context) -> list[Record]:
    return cross_section(
        ws,
        ctx,
        first_row=5,
        last_row=20,
        dimension="land_category",
        mapping=labels.LAND_CATEGORIES,
        columns=[
            V("area", 2, 4, owner="all"),
            V("share", 3, owner="all"),
            V("area", 5, 7, owner="rmk"),
            V("share", 6, owner="rmk"),
            V("area", 9, 11, owner="other"),
            V("share", 10, owner="other"),
        ],
    )


def _land_cover_by_owner(ws: Worksheet, ctx: Context) -> list[Record]:
    owners = ["rmk", "other_state", "private_individuals", "legal_entities", "undetermined"]
    columns: list[ValueColumn] = []
    for i, owner in enumerate(owners):
        base = 2 + 3 * i
        columns += [V("area", base, base + 2, owner=owner), V("share", base + 1, owner=owner)]
    return cross_section(
        ws,
        ctx,
        first_row=5,
        last_row=20,
        dimension="land_category",
        mapping=labels.LAND_CATEGORIES,
        columns=columns,
    )


def _mgmt_categories(ws: Worksheet, ctx: Context) -> list[Record]:
    return cross_section(
        ws,
        ctx,
        first_row=5,
        last_row=9,
        dimension="mgmt_category",
        mapping=labels.MGMT_CATEGORIES,
        columns=[
            V("area", 2, 4, owner="all"),
            V("share", 3, owner="all"),
            V("area", 5, 7, owner="rmk"),
            V("share", 6, owner="rmk"),
            V("area", 8, 10, owner="other"),
            V("share", 9, owner="other"),
        ],
    )


def _counties(ws: Worksheet, ctx: Context) -> list[Record]:
    return cross_section(
        ws,
        ctx,
        first_row=5,
        last_row=20,
        dimension="county",
        mapping=labels.COUNTIES,
        columns=[
            V("area", 2, owner="all", land_category="total"),
            V("area", 4, 6, owner="all", mgmt_category="all", land_category="forest_land"),
            V("forest_cover", 7, owner="all"),
            V("growing_stock", 8, 10, owner="all", mgmt_category="all"),
            V("stock_per_ha", 11, 12, owner="all", mgmt_category="all"),
            V("area", 13, 15, owner="all", mgmt_category="non_managed"),
            V("share", 14, owner="all", mgmt_category="non_managed"),
            V("area", 16, 18, owner="all", mgmt_category="restricted"),
            V("share", 17, owner="all", mgmt_category="restricted"),
        ],
    )


def _harvest(indicator: str) -> Callable[[Worksheet, Context], list[Record]]:
    def parse(ws: Worksheet, ctx: Context) -> list[Record]:
        return harvest_series(ws, ctx, indicator)

    return parse


DATASETS: tuple[Dataset, ...] = (
    Dataset(
        "land_cover_2025",
        "1.",
        "Eesti üldpindala jaotus maakategooriate järgi, 2025",
        "Land area by land category, 2025",
        "Area (1000 ha) with relative error (±%) and share (% of the owner group's total "
        "area) by land category, for all owners, RMK and other owners. SMI 2025.",
        _land_cover,
    ),
    Dataset(
        "land_cover_by_owner_2025",
        "2.",
        "Üldpindala jaotus maakategooriate järgi omandivormiti, 2025",
        "Land area by land category and ownership, 2025",
        "Area (1000 ha) with relative error (±%) and share (% of the ownership group's total "
        "area) by land category and five ownership forms. SMI 2025.",
        _land_cover_by_owner,
    ),
    Dataset(
        "mgmt_categories_2025",
        "4.",
        "Metsamaa pindala majanduskategooria järgi, 2025",
        "Forest land area by management category, 2025",
        "Forest land area (1000 ha) with relative error (±%) and share (% of the owner "
        "group's forest land). 'managed' = commercial + restricted (FAWS). SMI 2025.",
        _mgmt_categories,
        forest_scope="forest_land",
    ),
    Dataset(
        "counties_2025",
        "24.",
        "Maakondade metsamaa pindala ja tagavara, 2025",
        "Forest land area and growing stock by county, 2025",
        "County total area, forest land area, forest cover (% of county area excluding "
        "water bodies not assigned to counties), growing stock, stock per ha, and the area "
        "and share of non-managed and restricted forest. SMI 2025.",
        _counties,
        forest_scope="forest_land",
    ),
    Dataset(
        "forest_land_series",
        "25.",
        "Metsamaa pindala, tagavara ja hektaritagavara 1999–2025",
        "Forest land area, growing stock and stock per ha, 1999–2025",
        "Annual SMI estimates by dominant tree species. Each year's estimate is based on "
        "the preceding five years of field measurements.",
        species_series,
        forest_scope="forest_land",
        mgmt_category="all",
    ),
    Dataset(
        "forest_land_managed_series",
        "26.",
        "Majandatava metsamaa pindala, tagavara ja hektaritagavara 1999–2025",
        "Managed (FAWS) forest land: area, growing stock and stock per ha, 1999–2025",
        "As forest_land_series, restricted to forest available for wood supply.",
        species_series,
        forest_scope="forest_land",
        mgmt_category="managed",
    ),
    Dataset(
        "forest_land_non_managed_series",
        "27.",
        "Mittemajandatava metsamaa pindala, tagavara ja hektaritagavara 1999–2025",
        "Non-managed (FNAWS) forest land: area, growing stock and stock per ha, 1999–2025",
        "As forest_land_series, restricted to forest not available for wood supply.",
        species_series,
        forest_scope="forest_land",
        mgmt_category="non_managed",
    ),
    Dataset(
        "stands_series",
        "28.",
        "Puistute pindala, tagavara ja hektaritagavara 1999–2025",
        "Stands: area, growing stock and stock per ha, 1999–2025",
        "Annual SMI estimates for stocked forest land (stands) by dominant tree species.",
        species_series,
        forest_scope="stands",
        mgmt_category="all",
    ),
    Dataset(
        "stands_managed_series",
        "29.",
        "Majandatavate puistute pindala, tagavara ja hektaritagavara 1999–2025",
        "Managed stands: area, growing stock and stock per ha, 1999–2025",
        "As stands_series, restricted to forest available for wood supply.",
        species_series,
        forest_scope="stands",
        mgmt_category="managed",
    ),
    Dataset(
        "stands_non_managed_series",
        "30.",
        "Mittemajandatavate puistute pindala, tagavara ja hektaritagavara 1999–2025",
        "Non-managed stands: area, growing stock and stock per ha, 1999–2025",
        "As stands_series, restricted to forest not available for wood supply.",
        species_series,
        forest_scope="stands",
        mgmt_category="non_managed",
    ),
    Dataset(
        "age_classes_series",
        "31.",
        "Metsamaa pindala vanuseklassiti 1999–2025",
        "Forest land area by age class, 1999–2025",
        "Forest land area (1000 ha) by 10-year age class, total and by dominant species. "
        "The source labels the 81–90 class '81…100'; it is read as 81–90.",
        age_class_series,
        forest_scope="forest_land",
        mgmt_category="all",
    ),
    Dataset(
        "age_classes_managed_series",
        "32.",
        "Majandatava metsamaa pindala vanuseklassiti 1999–2025",
        "Managed forest land area by age class, 1999–2025",
        "As age_classes_series, restricted to forest available for wood supply.",
        age_class_series,
        forest_scope="forest_land",
        mgmt_category="managed",
    ),
    Dataset(
        "harvest_area_series",
        "33.",
        "Raiete pindala raieliigiti 1999–2024",
        "Harvested area by cutting type, 1999–2024",
        "Area of cuttings (1000 ha) on forest land by cutting group and type, for all "
        "owners, RMK and other owners.",
        _harvest("harvest_area"),
    ),
    Dataset(
        "harvest_volume_series",
        "34.",
        "Raiete maht raieliigiti 1999–2024",
        "Harvest volume by cutting type, 1999–2024",
        "Volume of cuttings (1000 m3) on forest land, including the harvest of dead trees, "
        "by cutting group and type, for all owners, RMK and other owners.",
        _harvest("harvest_volume"),
    ),
    Dataset(
        "harvest_removal_per_ha_series",
        "35.",
        "Väljaraie raieliigiti 1999–2024",
        "Removals per hectare by cutting type, 1999–2024",
        "Removed volume per hectare cut (m3/ha), including dead trees, by cutting group "
        "and type, for all owners, RMK and other owners.",
        _harvest("harvest_removal_per_ha"),
    ),
)


def _with_cross_section_datasets() -> tuple[Dataset, ...]:
    """Append the 2025 cross-section datasets (sheets 3 and 5-23)."""
    from smi_pipeline.datasets_cross import CROSS_DATASETS

    return DATASETS + CROSS_DATASETS


DATASETS = _with_cross_section_datasets()
