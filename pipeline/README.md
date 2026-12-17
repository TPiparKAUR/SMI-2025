# smi-pipeline

Reads `data/source/SMI_2025_tulemused.xlsx` and writes tidy datasets to `data/processed/`
and `site/public/data/`. See the repository README for the data model.

```bash
cd pipeline
uv sync
uv run smi-pipeline build        # parse, validate, export
uv run pytest                    # tests, including published control figures
uv run ruff check . && uv run mypy src
```
