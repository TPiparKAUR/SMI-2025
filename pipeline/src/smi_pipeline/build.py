"""Build step: verify sources, parse every dataset, validate, export."""

from __future__ import annotations

import hashlib
import json
import logging
from dataclasses import dataclass
from pathlib import Path
from typing import Any

import openpyxl
import polars as pl
import yaml

from smi_pipeline import __version__
from smi_pipeline.datasets import DATASETS
from smi_pipeline.schema import SCHEMA, to_frame
from smi_pipeline.validate import ValidationError, run_checks

log = logging.getLogger(__name__)

SOURCE_FILE = "SMI_2025_tulemused.xlsx"


class SourceError(RuntimeError):
    """Raised when a source file is missing or its checksum does not match."""


@dataclass(frozen=True, slots=True)
class Paths:
    """Repository locations used by the build."""

    root: Path

    @property
    def source_dir(self) -> Path:
        """Folder with the published workbook and its manifest."""
        return self.root / "data" / "source"

    @property
    def processed_dir(self) -> Path:
        """Folder for Parquet and CSV outputs."""
        return self.root / "data" / "processed"

    @property
    def metadata_dir(self) -> Path:
        """Folder for code lists and the data package descriptor."""
        return self.root / "data" / "metadata"

    @property
    def site_data_dir(self) -> Path:
        """Folder the website reads JSON from."""
        return self.root / "site" / "public" / "data"


def default_root() -> Path:
    """Repository root, resolved from this file's location."""
    return Path(__file__).resolve().parents[3]


def _sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as handle:
        for chunk in iter(lambda: handle.read(1 << 20), b""):
            digest.update(chunk)
    return digest.hexdigest()


def load_manifest(paths: Paths) -> dict[str, Any]:
    """Read ``sources.yaml`` and check that every listed file matches its checksum."""
    manifest_path = paths.source_dir / "sources.yaml"
    manifest: dict[str, Any] = yaml.safe_load(manifest_path.read_text(encoding="utf-8"))
    for entry in manifest["files"]:
        path = paths.source_dir / entry["file"]
        if not path.is_file():
            raise SourceError(f"Missing source file {path}")
        actual = _sha256(path)
        if actual != entry["sha256"]:
            raise SourceError(f"{path.name}: sha256 {actual} does not match the manifest")
    return manifest


def parse_all(workbook_path: Path) -> dict[str, pl.DataFrame]:
    """Parse every registered dataset from the workbook."""
    workbook = openpyxl.load_workbook(workbook_path, data_only=True, read_only=False)
    frames: dict[str, pl.DataFrame] = {}
    for dataset in DATASETS:
        sheet = workbook[dataset.sheet]
        records = dataset.parse(sheet, dataset.context())
        frames[dataset.name] = to_frame(records)
        log.info("%s: %d rows from sheet %s", dataset.name, len(records), dataset.sheet)
    return frames


def _datapackage(manifest: dict[str, Any], frames: dict[str, pl.DataFrame]) -> dict[str, Any]:
    source = manifest["files"][0]
    fields = [
        {
            "name": name,
            "type": "integer"
            if dtype == pl.Int32()
            else "number"
            if dtype == pl.Float64()
            else "string",
        }
        for name, dtype in SCHEMA.items()
    ]
    resources = []
    for dataset in DATASETS:
        frame = frames[dataset.name]
        resources.append(
            {
                "name": dataset.name,
                "path": f"../processed/{dataset.name}.csv",
                "format": "csv",
                "title": dataset.title_en,
                "title_et": dataset.title_et,
                "description": dataset.description,
                "source_sheet": dataset.sheet,
                "rows": frame.height,
                "indicators": sorted(frame["indicator"].unique().to_list()),
                "schema": {"fields": fields},
            }
        )
    return {
        "name": "smi-2025",
        "title": "Estonian National Forest Inventory (SMI) 2025 — tidy results",
        "version": __version__,
        "description": (
            "Long-format tables derived from the SMI 2025 result workbook published by "
            "Keskkonnaagentuur. Values are statistical estimates; rel_error_pct is the "
            "'suhteline viga ±%' column of the source, kept as published. Volume figures "
            "use the 2025 method (new height, volume and increment methodology)."
        ),
        "sources": [
            {
                "title": source["title"],
                "path": source["published_url"],
                "publisher": source["publisher"],
                "sha256": source["sha256"],
            }
        ],
        "licenses": [
            {
                "path": "../../LICENSE-DATA.md",
                "title": "Data licence unconfirmed: not stated by the publisher (see LICENSE-DATA.md)",
            }
        ],
        "resources": resources,
    }


def export(paths: Paths, manifest: dict[str, Any], frames: dict[str, pl.DataFrame]) -> None:
    """Write Parquet, CSV, site JSON, code lists and the data package descriptor."""
    paths.processed_dir.mkdir(parents=True, exist_ok=True)
    paths.site_data_dir.mkdir(parents=True, exist_ok=True)
    (paths.site_data_dir / "csv").mkdir(exist_ok=True)
    for name, frame in frames.items():
        ordered = frame.sort(
            [c for c in SCHEMA if c not in {"value", "rel_error_pct"}], nulls_last=True
        )
        ordered.write_parquet(paths.processed_dir / f"{name}.parquet")
        ordered.write_csv(paths.processed_dir / f"{name}.csv")
        ordered.write_csv(paths.site_data_dir / "csv" / f"{name}.csv")
        rows = ordered.drop("dataset", "method_version").to_dicts()
        compact = [{k: v for k, v in row.items() if v is not None} for row in rows]
        (paths.site_data_dir / f"{name}.json").write_text(
            json.dumps(compact, ensure_ascii=False, separators=(",", ":")), encoding="utf-8"
        )
    descriptor = _datapackage(manifest, frames)
    (paths.metadata_dir / "datapackage.json").write_text(
        json.dumps(descriptor, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    codelists = yaml.safe_load((paths.metadata_dir / "codelists.yaml").read_text("utf-8"))
    (paths.site_data_dir / "codelists.json").write_text(
        json.dumps(codelists, ensure_ascii=False, separators=(",", ":")), encoding="utf-8"
    )
    (paths.site_data_dir / "datapackage.json").write_text(
        json.dumps(descriptor, ensure_ascii=False, separators=(",", ":")), encoding="utf-8"
    )


def build(paths: Paths) -> dict[str, pl.DataFrame]:
    """Run the whole pipeline and return the validated frames."""
    manifest = load_manifest(paths)
    frames = parse_all(paths.source_dir / SOURCE_FILE)
    failures = run_checks(frames)
    if failures:
        for failure in failures:
            log.error("%s: %s", failure.check, failure.message)
        raise ValidationError(f"{len(failures)} consistency checks failed")
    export(paths, manifest, frames)
    return frames
