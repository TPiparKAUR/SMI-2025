# Progress: 2025 tables 3 and 5–23

Working note, updated after every pushed step so work can resume if a session ends.

## Plan
1. Schema: new dimensions (`dev_class`, `site_class`, `forest_type`, `site_type`, `naturalness`,
   `deadwood_type`, `period`) and indicators (see `schema.py`).
2. Generic parsers in `parsers_cross.py` (`panel_tables`, `owner_columns_table`, `forest_types`, `harvest_cuts`).
3. Register datasets in `datasets.py`, add checks in `validate.py` and tests.
4. Site: explorer pages and figures.

## Status
- [x] step 1 schema: new dimensions and indicators
- [x] step 2 parsers (`parsers_cross.py`) and registry (`datasets_cross.py`): 20 datasets, sheets 3, 5-23
- [x] step 3 checks (`validate.py`: additivity, owner split) and tests (`tests/test_cross_section.py`)
- [ ] step 4 site: figures and explorer for the new datasets
- [ ] docs: data-notes.md (assumptions: five-year mean period, increment provenance)
