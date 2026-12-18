/** Strings for the data page. Values ending in `Html` contain trusted inline markup. */
const et = {
  title: "Andmed",
  description: "SMI 2025 korrastatud andmestikud allalaadimiseks (CSV, JSON), metaandmed, litsents ja viitamine.",
  h1: "Andmed",
  lead: "Kõik lehe numbrid on siin allalaaditavad. Andmestikud on tehtud Keskkonnaagentuuri avaldatud failist „SMI 2025 tulemused“ ilma numbreid muutmata.",
  h2Sets: "Andmestikud",
  cols: ["Andmestik", "Tabel", "Ridu", "Failid"],
  h2Columns: "Veerud",
  columnsIntro: "Kõik andmestikud on pikal kujul: üks rida on üks väärtus koos oma tunnustega.",
  columnsHtml: (codelists: string) => `<ul>
<li><code>indicator</code>, <code>unit</code>: näitaja ja ühik (nt <code>area</code>, tuhat ha).</li>
<li><code>year</code>: hinnangu aasta. Raied on aastate 1999–2024 kohta.</li>
<li><code>owner</code>, <code>mgmt_category</code>, <code>forest_scope</code>, <code>species</code>, <code>land_category</code>, <code>harvest_group</code>, <code>harvest_type</code>, <code>age_class</code>, <code>county</code>: tunnuste koodid. Tähendused on failis <a href="${codelists}">codelists.json</a>.</li>
<li><code>value</code>: hinnang. <code>rel_error_pct</code>: suhteline viga ±%, nagu allikas.</li>
<li><code>provenance</code>: <code>smi_estimate</code> (SMI statistiline hinnang) või <code>smi_recomputed</code> (aegrida arvutatud 2025. a meetodiga).</li>
</ul>`,
  fullDescription: "Täielik kirjeldus",
  h2Source: "Allikas, litsents ja viitamine",
  sourceFile: "SMI 2025 tulemused (xlsx)",
  sourceLine: "Algfail",
  sourceOrg: "Keskkonnaagentuur, Keskkonnaportaal. SHA-256:",
  licenseHtml: "Lehe kood on MIT litsentsiga. Andmete litsentsi pole Keskkonnaagentuur seni märkinud; kasuta andmeid allikale viidates:",
  citation: "Keskkonnaagentuur. Statistiline metsainventuur (SMI) 2025. Keskkonnaportaal, 2026.",
  codeLine: "Andmete töötlemise kood, testid ja märkused",
  notes: "andmete märkused",
};

type S = typeof et;

const en: S = {
  title: "Data",
  description: "Tidied NFI 2025 datasets for download (CSV, JSON, Parquet), metadata, licence and how to cite.",
  h1: "Data",
  lead: "Every number on this site can be downloaded here. The datasets were produced from the file “SMI 2025 tulemused” (NFI 2025 results) published by the Estonian Environment Agency, without changing any numbers.",
  h2Sets: "Datasets",
  cols: ["Dataset", "Table", "Rows", "Files"],
  h2Columns: "Columns",
  columnsIntro: "All datasets are in long format: one row is one value together with its attributes.",
  columnsHtml: (codelists: string) => `<ul>
<li><code>indicator</code>, <code>unit</code>: indicator and unit (e.g. <code>area</code>, 1000 ha).</li>
<li><code>year</code>: year of the estimate. Fellings refer to the years 1999–2024.</li>
<li><code>owner</code>, <code>mgmt_category</code>, <code>forest_scope</code>, <code>species</code>, <code>land_category</code>, <code>harvest_group</code>, <code>harvest_type</code>, <code>age_class</code>, <code>county</code>: attribute codes. Their meanings, in Estonian and English, are in <a href="${codelists}">codelists.json</a>.</li>
<li><code>value</code>: the estimate. <code>rel_error_pct</code>: relative error ±%, as published in the source.</li>
<li><code>provenance</code>: <code>smi_estimate</code> (NFI statistical estimate) or <code>smi_recomputed</code> (time series computed with the 2025 method).</li>
</ul>`,
  fullDescription: "Full description",
  h2Source: "Source, licence and citation",
  sourceFile: "SMI 2025 tulemused (xlsx; Estonian)",
  sourceLine: "Original file",
  sourceOrg: "Estonian Environment Agency (Keskkonnaagentuur), Environmental Portal (Keskkonnaportaal). SHA-256:",
  licenseHtml: "The site code is released under the MIT licence. The Estonian Environment Agency has not so far stated a licence for the data; please cite the source when using them:",
  citation: "Estonian Environment Agency (Keskkonnaagentuur). National Forest Inventory (Statistiline metsainventuur, SMI) 2025. Environmental Portal (Keskkonnaportaal), 2026.",
  codeLine: "Data processing code, tests and notes",
  notes: "data notes (in Estonian)",
};

export const dataPage = { et, en };
