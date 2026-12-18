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

## 2025 cross-section tables (sheets 3 and 5–23)

`datasets_cross.py` lists 20 datasets; `parsers_cross.py` holds the three generic engines
(`row_table`, `panel_species_table`, `class_by_species_table`). A new layout is added by
describing its column groups with tokens (`area`, `share`, `err`, …) rather than by
writing cell coordinates. Header text locates every block, and any unknown label stops the build.
