from pathlib import Path

import polars as pl
import pytest

from smi_pipeline.build import SOURCE_FILE, Paths, default_root, load_manifest, parse_all


@pytest.fixture(scope="session")
def paths() -> Paths:
    return Paths(root=default_root())


@pytest.fixture(scope="session")
def frames(paths: Paths) -> dict[str, pl.DataFrame]:
    load_manifest(paths)
    return parse_all(Path(paths.source_dir) / SOURCE_FILE)
