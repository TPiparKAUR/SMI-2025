"""Common long-format schema shared by every processed dataset.

Every dataset is one long table with the columns below. Dimension columns that do
not apply to a dataset are null. Because one dataset can hold several indicators
with different units, the unit is carried row by row in ``unit`` rather than in the
name of the value column.
"""

from __future__ import annotations

from dataclasses import asdict, dataclass, field
from typing import Final

import polars as pl

METHOD_VERSION: Final = "SMI 2025"

SCHEMA: Final[dict[str, pl.DataType]] = {
    "dataset": pl.Utf8(),
    "source_sheet": pl.Utf8(),
    "indicator": pl.Utf8(),
    "unit": pl.Utf8(),
    "year": pl.Int32(),
    "owner": pl.Utf8(),
    "mgmt_category": pl.Utf8(),
    "forest_scope": pl.Utf8(),
    "species": pl.Utf8(),
    "land_category": pl.Utf8(),
    "harvest_group": pl.Utf8(),
    "harvest_type": pl.Utf8(),
    "age_class": pl.Utf8(),
    "county": pl.Utf8(),
    "dev_class": pl.Utf8(),
    "site_class": pl.Utf8(),
    "forest_type": pl.Utf8(),
    "site_type": pl.Utf8(),
    "naturalness": pl.Utf8(),
    "deadwood_type": pl.Utf8(),
    "period": pl.Utf8(),
    "value": pl.Float64(),
    "rel_error_pct": pl.Float64(),
    "provenance": pl.Utf8(),
    "method_version": pl.Utf8(),
}

UNITS: Final[dict[str, str]] = {
    "area": "1000 ha",
    "growing_stock": "1000 m3",
    "stock_per_ha": "m3/ha",
    "share": "%",
    "forest_cover": "%",
    "harvest_area": "1000 ha",
    "harvest_volume": "1000 m3",
    "harvest_removal_per_ha": "m3/ha",
    "harvest_volume_dead": "1000 m3",
    "share_growing_stock": "%",
    "share_deadwood": "%",
    "deadwood_share_of_stock": "%",
    "share_increment": "%",
    "share_volume": "%",
    "stand_age": "a",
    "site_index": "class",
    "relative_stocking": "%",
    "basal_area": "m2/ha",
    "increment": "1000 m3/a",
    "increment_per_ha": "m3/ha/a",
    "deadwood_stock": "1000 m3",
    "deadwood_per_ha": "m3/ha",
}


@dataclass(frozen=True, slots=True)
class Record:
    """One value with its dimensions, unit, error and provenance."""

    dataset: str
    source_sheet: str
    indicator: str
    year: int
    value: float
    provenance: str
    rel_error_pct: float | None = None
    owner: str | None = None
    mgmt_category: str | None = None
    forest_scope: str | None = None
    species: str | None = None
    land_category: str | None = None
    harvest_group: str | None = None
    harvest_type: str | None = None
    age_class: str | None = None
    county: str | None = None
    dev_class: str | None = None
    site_class: str | None = None
    forest_type: str | None = None
    site_type: str | None = None
    naturalness: str | None = None
    deadwood_type: str | None = None
    period: str | None = None
    method_version: str = field(default=METHOD_VERSION)

    @property
    def unit(self) -> str:
        """Unit of ``value``, looked up from the indicator."""
        return UNITS[self.indicator]


def to_frame(records: list[Record]) -> pl.DataFrame:
    """Build a DataFrame with the common schema and column order."""
    rows = [{**asdict(r), "unit": r.unit} for r in records]
    frame = pl.DataFrame(rows, schema=SCHEMA) if rows else pl.DataFrame(schema=SCHEMA)
    return frame.select(list(SCHEMA))
