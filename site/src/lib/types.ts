/** One row of a processed dataset, as written by the pipeline (null columns omitted). */
export interface Row {
  source_sheet: string;
  indicator: string;
  unit: string;
  year: number;
  value: number;
  provenance: string;
  rel_error_pct?: number;
  owner?: string;
  mgmt_category?: string;
  forest_scope?: string;
  species?: string;
  land_category?: string;
  harvest_group?: string;
  harvest_type?: string;
  age_class?: string;
  county?: string;
  dev_class?: string;
  site_class?: string;
  forest_type?: string;
  site_type?: string;
  naturalness?: string;
  deadwood_type?: string;
  period?: string;
}

export type Labels = Record<string, { et: string; en: string }>;
export type Codelists = Record<string, Labels>;
