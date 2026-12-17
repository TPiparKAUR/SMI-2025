"""Consistency checks run on every build. A failing check stops the build."""

from __future__ import annotations

from collections.abc import Callable, Mapping
from dataclasses import dataclass

import polars as pl

Frames = Mapping[str, pl.DataFrame]

# Totals in the workbook are rounded sums, so sums are compared within a tolerance
# in the unit of the value (1000 ha or 1000 m3).
AREA_TOLERANCE = 0.6
STOCK_TOLERANCE = 60.0


class ValidationError(RuntimeError):
    """Raised when one or more consistency checks fail."""


@dataclass(frozen=True, slots=True)
class Failure:
    """One failed check with a readable message."""

    check: str
    message: str


def _value(frame: pl.DataFrame, **filters: object) -> float:
    sub = frame
    for column, wanted in filters.items():
        sub = sub.filter(pl.col(column) == wanted)
    if sub.height != 1:
        raise ValidationError(f"Expected one row for {filters}, found {sub.height}")
    return float(sub["value"][0])


def published_figures(frames: Frames) -> list[Failure]:
    """Headline figures from the SMI 2025 presentation must be reproduced."""
    out: list[Failure] = []
    series = frames["forest_land_series"]
    area = _value(series, indicator="area", species="total", year=2025)
    stock = _value(series, indicator="growing_stock", species="total", year=2025)
    if abs(area - 2360.2) > 0.05:
        out.append(Failure("published_area", f"forest land 2025 = {area}, expected 2360.2"))
    if abs(stock / 1000 - 466) > 0.5:
        out.append(Failure("published_stock", f"growing stock 2025 = {stock}, expected ~466e3"))
    mgmt = frames["mgmt_categories_2025"]
    share = _value(mgmt, indicator="share", mgmt_category="non_managed", owner="all")
    if abs(share - 20.2) > 0.05:
        out.append(Failure("published_non_managed", f"non-managed share = {share}"))
    return out


def species_sum_to_total(frames: Frames) -> list[Failure]:
    """In species series, species must add up to the total for area and stock."""
    out: list[Failure] = []
    for name, frame in frames.items():
        if not name.endswith("_series") or "species" not in frame.columns:
            continue
        sub = frame.filter(pl.col("indicator").is_in(["area", "growing_stock"]))
        sub = sub.filter(pl.col("age_class").is_null())
        if sub.is_empty():
            continue
        parts = (
            sub.filter(pl.col("species") != "total")
            .group_by("indicator", "year")
            .agg(pl.col("value").sum().alias("parts"))
        )
        totals = sub.filter(pl.col("species") == "total").select(
            "indicator", "year", pl.col("value").alias("total")
        )
        joined = parts.join(totals, on=["indicator", "year"])
        for row in joined.iter_rows(named=True):
            tol = AREA_TOLERANCE if row["indicator"] == "area" else STOCK_TOLERANCE
            if abs(row["parts"] - row["total"]) > tol:
                out.append(
                    Failure(
                        "species_sum",
                        f"{name} {row['indicator']} {row['year']}: "
                        f"species sum {row['parts']:.1f} != total {row['total']:.1f}",
                    )
                )
    return out


def managed_plus_non_managed(frames: Frames) -> list[Failure]:
    """All forest land = managed + non-managed, by species, year and indicator."""
    out: list[Failure] = []
    for scope in ("forest_land", "stands"):
        whole = frames[f"{scope}_series"]
        managed = frames[f"{scope}_managed_series"]
        non = frames[f"{scope}_non_managed_series"]
        keys = ["indicator", "species", "year"]
        joined = (
            whole.filter(pl.col("indicator") != "stock_per_ha")
            .select(*keys, pl.col("value").alias("all"))
            .join(managed.select(*keys, pl.col("value").alias("m")), on=keys)
            .join(non.select(*keys, pl.col("value").alias("n")), on=keys)
        )
        for row in joined.iter_rows(named=True):
            tol = AREA_TOLERANCE if row["indicator"] == "area" else STOCK_TOLERANCE
            if abs(row["m"] + row["n"] - row["all"]) > tol:
                out.append(
                    Failure(
                        "managed_split",
                        f"{scope} {row['indicator']} {row['species']} {row['year']}: "
                        f"{row['m']:.1f} + {row['n']:.1f} != {row['all']:.1f}",
                    )
                )
    return out


def counties_sum_to_total(frames: Frames) -> list[Failure]:
    """County forest land areas add up to the national total."""
    frame = frames["counties_2025"].filter(
        (pl.col("indicator") == "area") & (pl.col("land_category") == "forest_land")
    )
    parts = float(frame.filter(pl.col("county") != "total")["value"].sum())
    total = _value(frame, county="total")
    if abs(parts - total) > AREA_TOLERANCE:
        return [Failure("county_sum", f"counties {parts:.1f} != total {total:.1f}")]
    return []


def age_classes_match_area(frames: Frames) -> list[Failure]:
    """Age classes of all species add up to the forest land area of the same year."""
    out: list[Failure] = []
    ages = frames["age_classes_series"].filter(pl.col("species") == "total")
    sums = ages.group_by("year").agg(pl.col("value").sum().alias("ages"))
    area = (
        frames["forest_land_series"]
        .filter((pl.col("indicator") == "area") & (pl.col("species") == "total"))
        .select("year", pl.col("value").alias("area"))
    )
    for row in sums.join(area, on="year").iter_rows(named=True):
        if abs(row["ages"] - row["area"]) > 2 * AREA_TOLERANCE:
            out.append(
                Failure(
                    "age_class_sum",
                    f"{row['year']}: age classes {row['ages']:.1f} != area {row['area']:.1f}",
                )
            )
    return out


def harvest_subtotals(frames: Frames) -> list[Failure]:
    """Cutting types add up to their group subtotal, and groups to the overall total."""
    out: list[Failure] = []
    for name in ("harvest_area_series", "harvest_volume_series"):
        frame = frames[name]
        keys = ["owner", "harvest_group", "year"]
        types = (
            frame.filter(~pl.col("harvest_type").is_in(["subtotal", "total"]))
            .group_by(keys)
            .agg(pl.col("value").sum().alias("parts"))
        )
        subtotal = frame.filter(pl.col("harvest_type") == "subtotal").select(
            *keys, pl.col("value").alias("subtotal")
        )
        for row in types.join(subtotal, on=keys).iter_rows(named=True):
            if abs(row["parts"] - row["subtotal"]) > 1.0:
                out.append(Failure("harvest_subtotal", f"{name} {row}"))
        groups = subtotal.group_by("owner", "year").agg(pl.col("subtotal").sum().alias("g"))
        total = frame.filter(pl.col("harvest_type") == "total").select(
            "owner", "year", pl.col("value").alias("t")
        )
        for row in groups.join(total, on=["owner", "year"]).iter_rows(named=True):
            if abs(row["g"] - row["t"]) > 1.0:
                out.append(Failure("harvest_total", f"{name} {row}"))
    return out


def no_negative_values(frames: Frames) -> list[Failure]:
    """Areas, volumes and errors are never negative."""
    out: list[Failure] = []
    for name, frame in frames.items():
        bad = frame.filter((pl.col("value") < 0) | (pl.col("rel_error_pct") < 0))
        if bad.height:
            out.append(Failure("negative", f"{name}: {bad.height} negative values"))
    return out


CHECKS: tuple[Callable[[Frames], list[Failure]], ...] = (
    published_figures,
    species_sum_to_total,
    managed_plus_non_managed,
    counties_sum_to_total,
    age_classes_match_area,
    harvest_subtotals,
    no_negative_values,
)


def run_checks(frames: Frames) -> list[Failure]:
    """Run every check and return all failures."""
    failures: list[Failure] = []
    for check in CHECKS:
        failures.extend(check(frames))
    return failures
