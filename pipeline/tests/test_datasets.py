import polars as pl
import pytest

from smi_pipeline.datasets import DATASETS
from smi_pipeline.schema import SCHEMA
from smi_pipeline.validate import run_checks


def _one(frame: pl.DataFrame, **filters: object) -> float:
    for column, wanted in filters.items():
        frame = frame.filter(pl.col(column) == wanted)
    assert frame.height == 1, filters
    return float(frame["value"][0])


def test_every_dataset_is_built(frames: dict[str, pl.DataFrame]) -> None:
    assert set(frames) == {d.name for d in DATASETS}
    for name, frame in frames.items():
        assert frame.height > 0, name
        assert frame.schema == pl.Schema(SCHEMA), name


def test_consistency_checks_pass(frames: dict[str, pl.DataFrame]) -> None:
    assert run_checks(frames) == []


# Control figures, as printed in the SMI 2025 workbook and presentation.
@pytest.mark.parametrize(
    ("dataset", "filters", "expected", "tolerance"),
    [
        (
            "forest_land_series",
            {"indicator": "area", "species": "total", "year": 2025},
            2360.2,
            0.05,
        ),
        (
            "forest_land_series",
            {"indicator": "area", "species": "total", "year": 1999},
            2192.6,
            0.05,
        ),
        (
            "forest_land_series",
            {"indicator": "growing_stock", "species": "total", "year": 2025},
            466241.5,
            0.5,
        ),
        (
            "forest_land_series",
            {"indicator": "stock_per_ha", "species": "spruce", "year": 2025},
            191.4,
            0.05,
        ),
        (
            "mgmt_categories_2025",
            {"indicator": "area", "mgmt_category": "non_managed", "owner": "all"},
            476.15,
            0.01,
        ),
        (
            "land_cover_2025",
            {"indicator": "share", "land_category": "forest_land", "owner": "all"},
            52.06,
            0.01,
        ),
        ("counties_2025", {"indicator": "forest_cover", "county": "hiiu"}, 66.2, 0.05),
        (
            "harvest_volume_series",
            {"owner": "all", "harvest_type": "total", "year": 1999},
            9885.1,
            0.05,
        ),
        (
            "harvest_volume_series",
            {"owner": "rmk", "harvest_type": "thinning", "year": 1999},
            1181.5,
            0.05,
        ),
    ],
)
def test_control_figures(
    frames: dict[str, pl.DataFrame],
    dataset: str,
    filters: dict[str, object],
    expected: float,
    tolerance: float,
) -> None:
    assert _one(frames[dataset], **filters) == pytest.approx(expected, abs=tolerance)


def test_relative_error_is_kept(frames: dict[str, pl.DataFrame]) -> None:
    frame = frames["land_cover_2025"].filter(
        (pl.col("land_category") == "forest_land")
        & (pl.col("owner") == "all")
        & (pl.col("indicator") == "area")
    )
    assert frame["rel_error_pct"][0] == pytest.approx(1.2, abs=0.01)


def test_age_class_typo_is_corrected(frames: dict[str, pl.DataFrame]) -> None:
    classes = set(frames["age_classes_series"]["age_class"].unique())
    assert "81-90" in classes
    assert len(classes) == 17


def test_harvest_years_end_in_2024(frames: dict[str, pl.DataFrame]) -> None:
    assert frames["harvest_volume_series"]["year"].max() == 2024


def test_volume_series_are_labelled_recomputed(frames: dict[str, pl.DataFrame]) -> None:
    stock = frames["forest_land_series"].filter(pl.col("indicator") == "growing_stock")
    assert set(stock["provenance"].unique()) == {"smi_recomputed"}
    area = frames["forest_land_series"].filter(pl.col("indicator") == "area")
    assert set(area["provenance"].unique()) == {"smi_estimate"}


def test_validation_catches_a_broken_total(frames: dict[str, pl.DataFrame]) -> None:
    broken = dict(frames)
    broken["forest_land_series"] = frames["forest_land_series"].with_columns(
        pl.when((pl.col("species") == "pine") & (pl.col("year") == 2010))
        .then(pl.col("value") + 50)
        .otherwise(pl.col("value"))
        .alias("value")
    )
    checks = {f.check for f in run_checks(broken)}
    assert "species_sum" in checks
    assert "managed_split" in checks
