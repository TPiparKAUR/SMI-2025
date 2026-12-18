/** Build-time access to the pipeline's JSON outputs (used in page frontmatter). */
import fs from "node:fs";
import path from "node:path";
import type { Codelists, Row } from "./types";

const DATA_DIR = path.join(process.cwd(), "public", "data");

export function load(dataset: string): Row[] {
  const file = path.join(DATA_DIR, `${dataset}.json`);
  return JSON.parse(fs.readFileSync(file, "utf-8")) as Row[];
}

export function codelists(): Codelists {
  return JSON.parse(fs.readFileSync(path.join(DATA_DIR, "codelists.json"), "utf-8")) as Codelists;
}

/** Return the single row matching every filter; throw if there is not exactly one. */
export function one(rows: Row[], filters: Partial<Row>): Row {
  const hits = rows.filter((r) =>
    Object.entries(filters).every(([k, v]) => r[k as keyof Row] === v),
  );
  if (hits.length !== 1) {
    throw new Error(`Expected one row for ${JSON.stringify(filters)}, found ${hits.length}`);
  }
  return hits[0]!;
}

/** Codelist label in a language (Estonian by default); falls back to the code. */
export function label(lists: Codelists, list: string, code: string, lang: "et" | "en" = "et"): string {
  return lists[list]?.[code]?.[lang] ?? code;
}
