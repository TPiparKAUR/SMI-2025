"""Extra datasets for the story pages: naturalness, dead wood and damaged forest.

Reads sheets 5, 20 and 21 of the SMI 2025 workbook straight into a small long table.
It is kept apart from :mod:`smi_pipeline.datasets` so that the general table parsers can
grow without touching the stories. Values are SMI estimates as published; the only
derived quantity is dead wood per hectare, which is labelled ``derived``.
"""

from __future__ import annotations

import json
import logging
from pathlib import Path
from typing import Any

import openpyxl
from openpyxl.worksheet.worksheet import Worksheet

from smi_pipeline.cells import SheetFormatError, number, squash

log = logging.getLogger(__name__)

OWNERS = ("all", "rmk", "other")
SPECIES = {
    "mänd": "pine",
    "kuusk": "spruce",
    "kask": "birch",
    "haab": "aspen",
    "sanglepp": "black_alder",
    "hall lepp": "grey_alder",
    "teised": "other",
    "kokku": "total",
}
NATURALNESS = {
    "primaarne": "primary",
    "sh. loodusmets": "natural_forest",
    "muudetud looduslik": "modified_natural",
    "pool-looduslik": "semi_natural",
    "istandused": "plantation",
    "kokku": "total",
}


def _rows(ws: Worksheet) -> list[tuple[str, list[float | None]]]:
    """Return (squashed first-column label, numbers of the other columns) per row."""
    out: list[tuple[str, list[float | None]]] = []
    for row in ws.iter_rows(values_only=True):
        first = row[0]
        label = (
            squash(first).lower().rstrip("*").strip()
            if isinstance(first, str | int | float)
            else ""
        )
        if not label:
            continue
        values: list[float | None] = []
        for v in row[1:]:
            try:
                values.append(number(v if isinstance(v, str | int | float) else None))
            except SheetFormatError:
                values.append(None)
        out.append((label, values))
    return out


def _rec(**kw: Any) -> dict[str, Any]:
    return {"rel_error_pct": None, **kw}


def naturalness(ws: Worksheet) -> list[dict[str, Any]]:
    """Sheet 5: forest land area by naturalness class (FRA 2005) and owner group."""
    recs = []
    for label, vals in _rows(ws):
        if label not in NATURALNESS:
            continue
        for i, owner in enumerate(OWNERS):
            area, share, err = vals[3 * i : 3 * i + 3]
            if area is None:
                raise SheetFormatError(f"Sheet 5: no area for {label!r}/{owner}")
            base = {
                "story": "naturalness",
                "source_sheet": "5",
                "owner": owner,
                "category": NATURALNESS[label],
                "provenance": "smi_estimate",
            }
            recs.append(
                _rec(**base, indicator="area", unit="1000 ha", value=area, rel_error_pct=err)
            )
            recs.append(_rec(**base, indicator="share", unit="%", value=share))
    return recs


def deadwood(ws: Worksheet, forest_area: dict[str, float]) -> list[dict[str, Any]]:
    """Sheet 20: standing dead, broken/lying and decayed wood volume, by species and owner."""
    recs = []
    kinds = ("standing_dead", "broken_lying")
    for label, vals in _rows(ws):
        if label in SPECIES:
            for i, owner in enumerate(OWNERS):
                for j, kind in enumerate(kinds):
                    vol, share = vals[4 * i + 2 * j : 4 * i + 2 * j + 2]
                    if vol is None:
                        raise SheetFormatError(f"Sheet 20: no volume for {label!r}/{owner}/{kind}")
                    base = {
                        "story": "deadwood",
                        "source_sheet": "20",
                        "owner": owner,
                        "species": SPECIES[label],
                        "category": kind,
                        "provenance": "smi_estimate",
                    }
                    recs.append(_rec(**base, indicator="volume", unit="1000 m3", value=vol))
                    recs.append(_rec(**base, indicator="share", unit="%", value=share))
        elif label == "keskmiselt m3/ha":
            for owner, col in zip(OWNERS, (0, 4, 8), strict=True):
                recs.append(
                    _rec(
                        story="deadwood",
                        source_sheet="20",
                        owner=owner,
                        species="total",
                        category="decayed",
                        indicator="volume_per_ha",
                        unit="m3/ha",
                        value=vals[col],
                        provenance="smi_estimate",
                    )
                )
        elif label == "tuhat m3":
            for owner, col in zip(OWNERS, (0, 4, 8), strict=True):
                recs.append(
                    _rec(
                        story="deadwood",
                        source_sheet="20",
                        owner=owner,
                        species="total",
                        category="decayed",
                        indicator="volume",
                        unit="1000 m3",
                        value=vals[col],
                        provenance="smi_estimate",
                    )
                )
    # Derived: volume per hectare of forest land (ratio of two SMI estimates, no error propagated).
    for r in [r for r in recs if r["indicator"] == "volume" and r["category"] != "decayed"]:
        recs.append(
            _rec(
                **{
                    **r,
                    "indicator": "volume_per_ha",
                    "unit": "m3/ha",
                    "provenance": "derived",
                    "value": r["value"] / forest_area[r["owner"]],
                }
            )
        )
    return recs


def damaged(ws: Worksheet) -> list[dict[str, Any]]:
    """Sheet 21: forest land area with recorded damage, by main species."""
    recs = []
    for label, vals in _rows(ws):
        if label not in SPECIES:
            continue
        for i, owner in enumerate(OWNERS):
            area, share, err = vals[3 * i : 3 * i + 3]
            base = {
                "story": "damage",
                "source_sheet": "21",
                "owner": owner,
                "species": SPECIES[label],
                "category": "damaged",
                "provenance": "smi_estimate",
            }
            recs.append(
                _rec(**base, indicator="area", unit="1000 ha", value=area, rel_error_pct=err)
            )
            recs.append(_rec(**base, indicator="share", unit="%", value=share))
    return recs


def build_stories(workbook: Path) -> list[dict[str, Any]]:
    """Parse the three sheets and run basic consistency checks."""
    wb = openpyxl.load_workbook(workbook, data_only=True, read_only=False)
    nat = naturalness(wb["5."])
    area = {
        r["owner"]: r["value"] for r in nat if r["category"] == "total" and r["indicator"] == "area"
    }
    dead = deadwood(wb["20."], area)
    dmg = damaged(wb["21."])
    # Checks: classes add up to the total; species add up to the total.
    for owner in OWNERS:
        parts = sum(
            r["value"]
            for r in nat
            if r["owner"] == owner
            and r["indicator"] == "area"
            and r["category"] in {"primary", "modified_natural", "semi_natural", "plantation"}
        )
        if abs(parts - area[owner]) > 0.01 * area[owner]:
            raise SheetFormatError(
                f"Sheet 5: classes ({parts:.1f}) do not add up to "
                f"total ({area[owner]:.1f}) for {owner}"
            )
        for kind in ("standing_dead", "broken_lying"):
            sp = sum(
                r["value"]
                for r in dead
                if r["owner"] == owner
                and r["category"] == kind
                and r["indicator"] == "volume"
                and r["species"] != "total"
            )
            tot = next(
                r["value"]
                for r in dead
                if r["owner"] == owner
                and r["category"] == kind
                and r["indicator"] == "volume"
                and r["species"] == "total"
            )
            if abs(sp - tot) > 0.001 * tot:
                raise SheetFormatError(f"Sheet 20: species do not add up for {owner}/{kind}")
    log.info(
        "Stories: %d naturalness, %d dead wood, %d damage records", len(nat), len(dead), len(dmg)
    )
    return nat + dead + dmg


def write_stories(workbook: Path, out_dir: Path) -> Path:
    """Write ``stories_2025.json`` for the site and return its path."""
    records = build_stories(workbook)
    out_dir.mkdir(parents=True, exist_ok=True)
    path = out_dir / "stories_2025.json"
    path.write_text(json.dumps(records, ensure_ascii=False, indent=1), encoding="utf-8")
    return path
