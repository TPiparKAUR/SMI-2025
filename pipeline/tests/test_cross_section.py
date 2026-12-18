"""Control figures for the 2025 cross-section datasets (sheets 3 and 5-23).

Expected values are copied by hand from the published workbook.
"""

import polars as pl
import pytest


def _one(frame: pl.DataFrame, **filters: object) -> pl.DataFrame:
    for column, wanted in filters.items():
        frame = frame.filter(pl.col(column) == wanted)
    assert frame.height == 1, filters
    return frame


CASES = [
    (
        "forest_cover_2025",
        {
            "indicator": "forest_cover",
            "forest_scope": "forest_land",
            "land_category": "total_estonia",
        },
        52.06,
        None,
    ),
    (
        "naturalness_2025",
        {"indicator": "area", "naturalness": "primary", "owner": "all"},
        449.52,
        3.6,
    ),
    (
        "naturalness_2025",
        {"indicator": "area", "naturalness": "total", "owner": "rmk"},
        1088.11,
        2.48,
    ),
    (
        "species_composition_2025",
        {"indicator": "area", "species": "pine", "owner": "all", "mgmt_category": "all"},
        695.05,
        2.62,
    ),
    (
        "species_composition_2025",
        {
            "indicator": "growing_stock",
            "species": "pine",
            "owner": "all",
            "mgmt_category": "managed",
        },
        104776.72,
        None,
    ),
    (
        "stand_age_2025",
        {"indicator": "stand_age", "species": "pine", "owner": "all", "mgmt_category": "all"},
        79.08,
        1.09,
    ),
    (
        "stand_age_2025",
        {
            "indicator": "stand_age",
            "species": "aspen",
            "owner": "other",
            "mgmt_category": "managed",
        },
        29.88,
        4.39,
    ),
    ("site_index_2025", {"species": "spruce", "owner": "all", "mgmt_category": "all"}, 0.81, 3.88),
    ("site_index_2025", {"species": "pine", "owner": "rmk", "mgmt_category": "managed"}, 2.36, 2.9),
    (
        "stocking_basal_area_2025",
        {"indicator": "basal_area", "species": "pine", "owner": "all"},
        25.79,
        0.86,
    ),
    ("stock_per_ha_2025", {"species": "birch", "owner": "other"}, 175.71, 2.08),
    (
        "increment_2025",
        {"indicator": "increment", "species": "pine", "owner": "all"},
        4114.47,
        2.81,
    ),
    (
        "increment_2025",
        {"indicator": "increment_per_ha", "species": "total", "owner": "all"},
        6.55,
        None,
    ),
    (
        "stands_increment_2025",
        {"indicator": "area", "species": "pine", "owner": "rmk", "mgmt_category": "managed"},
        223.75,
        4.7,
    ),
    (
        "age_species_2025",
        {
            "indicator": "area",
            "species": "pine",
            "age_class": "71-80",
            "owner": "all",
            "mgmt_category": "all",
        },
        93.08,
        5.13,
    ),
    (
        "site_class_species_2025",
        {"indicator": "area", "species": "spruce", "site_class": "1A", "owner": "all"},
        142.52,
        4.59,
    ),
    (
        "stock_per_ha_age_2025",
        {"species": "pine", "age_class": "11-20", "owner": "all", "mgmt_category": "all"},
        45.09,
        10.02,
    ),
    (
        "development_class_2025",
        {
            "indicator": "area",
            "species": "pine",
            "dev_class": "middle_aged",
            "owner": "all",
            "mgmt_category": "all",
        },
        304.56,
        3.47,
    ),
    (
        "stock_per_ha_development_2025",
        {"species": "pine", "dev_class": "mature", "owner": "all", "mgmt_category": "all"},
        352.71,
        1.91,
    ),
    (
        "forest_types_2025",
        {"indicator": "area", "site_type": "KL", "owner": "all", "mgmt_category": "all"},
        32.28,
        13.24,
    ),
    (
        "forest_types_2025",
        {
            "indicator": "area",
            "site_type": "total",
            "forest_type": "total",
            "owner": "all",
            "mgmt_category": "all",
        },
        2360.2,
        1.2,
    ),
    (
        "tree_species_stock_2025",
        {"indicator": "growing_stock", "species": "pine", "owner": "all"},
        133984.8,
        None,
    ),
    (
        "tree_species_stock_2025",
        {"indicator": "deadwood_stock", "deadwood_type": "total", "owner": "all"},
        38688.21,
        None,
    ),
    (
        "deadwood_species_2025",
        {
            "indicator": "deadwood_stock",
            "species": "pine",
            "deadwood_type": "dry_standing",
            "owner": "all",
        },
        5005.29,
        None,
    ),
    (
        "deadwood_species_2025",
        {"indicator": "deadwood_stock", "deadwood_type": "decayed", "owner": "all"},
        6851.93,
        None,
    ),
    ("damaged_forest_2025", {"indicator": "area", "species": "pine", "owner": "all"}, 288.61, 3.82),
    (
        "harvest_2024",
        {"indicator": "harvest_area", "harvest_group": "total", "owner": "all"},
        117.37,
        6.06,
    ),
    (
        "harvest_2024",
        {"indicator": "harvest_volume", "harvest_group": "total", "owner": "all"},
        12499.51,
        None,
    ),
    (
        "harvest_5y_mean",
        {"indicator": "harvest_area", "harvest_group": "total", "owner": "all"},
        106.41,
        4.8,
    ),
]


@pytest.mark.parametrize(("dataset", "filters", "value", "error"), CASES)
def test_control_figures(
    frames: dict[str, pl.DataFrame],
    dataset: str,
    filters: dict[str, object],
    value: float,
    error: float | None,
) -> None:
    row = _one(frames[dataset], **filters)
    assert row["value"][0] == pytest.approx(value, abs=0.006)
    if error is not None:
        assert row["rel_error_pct"][0] == pytest.approx(error, abs=0.006)


def test_age_classes_cover_open_ends(frames: dict[str, pl.DataFrame]) -> None:
    classes = set(frames["age_species_2025"]["age_class"].drop_nulls().unique())
    assert {"0-10", "81-90", "141+"} <= classes


def test_harvest_periods(frames: dict[str, pl.DataFrame]) -> None:
    assert frames["harvest_2024"]["period"].unique().to_list() == ["2024"]
    assert frames["harvest_5y_mean"]["period"].unique().to_list() == ["mean_5y"]


def test_age_class_total_rows_are_kept(frames: dict[str, pl.DataFrame]) -> None:
    """Workbook sheets 13 and 15 have a 'Kokku' row (review finding C-01)."""
    row = _one(
        frames["age_species_2025"],
        indicator="area",
        age_class="total",
        species="pine",
        owner="all",
        mgmt_category="all",
    )
    assert row["value"][0] == pytest.approx(651.444, abs=0.001)
    assert row["rel_error_pct"][0] == pytest.approx(2.6847, abs=0.001)
    assert "total" in set(frames["stock_per_ha_age_2025"]["age_class"].drop_nulls().unique())


def test_age_classes_add_up_to_total_row(frames: dict[str, pl.DataFrame]) -> None:
    frame = frames["age_species_2025"].filter(
        (pl.col("indicator") == "area") & (pl.col("mgmt_category") == "all")
    )
    keys = ["species", "owner"]
    parts = (
        frame.filter(pl.col("age_class") != "total")
        .group_by(keys)
        .agg(pl.col("value").sum().alias("parts"))
    )
    totals = frame.filter(pl.col("age_class") == "total").select(*keys, "value")
    joined = parts.join(totals, on=keys)
    assert joined.height > 0
    assert ((joined["parts"] - joined["value"]).abs() <= 0.6).all()


def test_deadwood_share_of_stock(frames: dict[str, pl.DataFrame]) -> None:
    """Sheet 19 dead wood columns are shares of living + dead stock, not errors."""
    frame = frames["tree_species_stock_2025"]
    dry = _one(
        frame,
        indicator="deadwood_share_of_stock",
        deadwood_type="dry_standing",
        owner="all",
    )
    assert dry["value"][0] == pytest.approx(3.2187, abs=0.001)
    stock = _one(frame, indicator="growing_stock", species="total", owner="all")["value"][0]
    dead = _one(frame, indicator="deadwood_stock", deadwood_type="dry_standing", owner="all")
    assert dead["value"][0] / (
        stock
        + _one(frame, indicator="deadwood_stock", deadwood_type="total", owner="all")["value"][0]
    ) * 100 == pytest.approx(dry["value"][0], abs=0.01)
