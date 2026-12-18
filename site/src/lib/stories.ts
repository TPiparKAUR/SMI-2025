/** Build-time access to the story datasets written by `smi-pipeline stories`. */
import fs from "node:fs";
import path from "node:path";

export interface StoryRow {
  story: "naturalness" | "deadwood" | "damage";
  source_sheet: string;
  indicator: string;
  unit: string;
  owner: "all" | "rmk" | "other";
  category: string;
  species?: string;
  value: number;
  rel_error_pct: number | null;
  provenance: "smi_estimate" | "derived";
}

let cache: StoryRow[] | undefined;

export function stories(): StoryRow[] {
  cache ??= JSON.parse(
    fs.readFileSync(path.join(process.cwd(), "public", "data", "stories_2025.json"), "utf-8"),
  ) as StoryRow[];
  return cache;
}

/** Return the single matching row; throw if there is not exactly one (fail the build, not the reader). */
export function pick(rows: StoryRow[], f: Partial<StoryRow>): StoryRow {
  const hits = rows.filter((r) => Object.entries(f).every(([k, v]) => r[k as keyof StoryRow] === v));
  if (hits.length !== 1) throw new Error(`Expected one story row for ${JSON.stringify(f)}, found ${hits.length}`);
  return hits[0]!;
}
