"""Tests for the story datasets (naturalness, dead wood, damage)."""

from pathlib import Path

import pytest

from smi_pipeline.build import SOURCE_FILE, Paths, default_root
from smi_pipeline.stories import build_stories


@pytest.fixture(scope="module")
def records() -> list[dict]:
    return build_stories(Path(Paths(root=default_root()).source_dir) / SOURCE_FILE)


def pick(records: list[dict], **kw: str) -> float:
    hits = [r for r in records if all(r.get(k) == v for k, v in kw.items())]
    assert len(hits) == 1, kw
    return hits[0]["value"]


def test_primary_forest_area(records: list[dict]) -> None:
    v = pick(records, story="naturalness", owner="all", category="primary", indicator="area")
    assert v == pytest.approx(449.517)


def test_deadwood_per_ha_is_derived_and_plausible(records: list[dict]) -> None:
    kw = {"story": "deadwood", "owner": "all", "species": "total", "category": "broken_lying"}
    hit = next(
        r
        for r in records
        if r["indicator"] == "volume_per_ha" and all(r[k] == v for k, v in kw.items())
    )
    assert hit["provenance"] == "derived"
    assert hit["value"] == pytest.approx(22582.13 / 2360.2, rel=1e-3)


def test_damaged_total(records: list[dict]) -> None:
    v = pick(records, story="damage", owner="all", species="total", indicator="area")
    assert v == pytest.approx(1015.444)
