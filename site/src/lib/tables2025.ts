/**
 * Configuration of the 2025 cross-section explorer (page "2025. aasta tabelid").
 * Each entry says which dimension is on the x axis and which one splits the bars into
 * series; every other dimension that varies becomes a selector on the page.
 */
import type { Row } from "./types";

export type Dim = Exclude<
  keyof Row,
  "source_sheet" | "indicator" | "unit" | "year" | "value" | "provenance" | "rel_error_pct"
>;

export type Lang = "et" | "en";

export interface TableDef {
  name: string;
  sheet: string;
  title: string;
  group: string;
  x: Dim | Dim[];
  /** x axis override for indicators that live on other dimensions (for example dead wood). */
  xByIndicator?: Record<string, Dim | Dim[]>;
  series?: Dim;
  defaultIndicator: string;
  defaults?: Partial<Record<Dim, string>>;
  note?: string;
}

export interface IndicatorDef {
  label: string;
  unit: string;
  digits: number;
}

export const INDICATORS: Record<string, IndicatorDef> = {
  area: { label: "Pindala", unit: "tuhat ha", digits: 1 },
  share: { label: "Pindala osakaal", unit: "%", digits: 1 },
  forest_cover: { label: "Metsasus", unit: "%", digits: 1 },
  growing_stock: { label: "Tagavara", unit: "tuhat m³", digits: 0 },
  share_growing_stock: { label: "Tagavara osakaal", unit: "%", digits: 1 },
  stock_per_ha: { label: "Hektaritagavara", unit: "m³/ha", digits: 1 },
  stand_age: { label: "Keskmine vanus", unit: "a", digits: 1 },
  site_index: { label: "Keskmine boniteet", unit: "klass", digits: 2 },
  relative_stocking: { label: "Keskmine täius", unit: "%", digits: 1 },
  basal_area: { label: "Rinnaspindala", unit: "m²/ha", digits: 1 },
  increment: { label: "Juurdekasv", unit: "tuhat m³/a", digits: 0 },
  share_increment: { label: "Juurdekasvu osakaal", unit: "%", digits: 1 },
  increment_per_ha: { label: "Hektari juurdekasv", unit: "m³/ha/a", digits: 2 },
  deadwood_stock: { label: "Surnud puidu tagavara", unit: "tuhat m³", digits: 0 },
  share_deadwood: { label: "Surnud puidu osakaal", unit: "%", digits: 1 },
  deadwood_share_of_stock: { label: "Surnud puidu osakaal kogutagavarast (elusad + surnud)", unit: "%", digits: 1 },
  deadwood_per_ha: { label: "Surnud puit hektari kohta", unit: "m³/ha", digits: 1 },
  harvest_area: { label: "Raiutud pind", unit: "tuhat ha", digits: 1 },
  harvest_volume: { label: "Raiemaht", unit: "tuhat m³", digits: 0 },
  harvest_volume_dead: { label: "sh. surnud puitu", unit: "tuhat m³", digits: 0 },
  share_volume: { label: "Raiemahu osakaal", unit: "%", digits: 1 },
  harvest_removal_per_ha: { label: "Väljaraie", unit: "m³/ha", digits: 1 },
};

export const GROUPS = [
  "Üldandmed",
  "Puistute omadused",
  "Vanus, boniteet ja arengujärk",
  "Kasvukohatüübid ja puuliigid",
  "Surnud puit ja kahjustused",
  "Raied",
] as const;

export const TABLES: TableDef[] = [
  { name: "forest_cover_2025", sheet: "3", title: "Eesti metsasus", group: GROUPS[0], x: "forest_scope", series: "land_category", defaultIndicator: "forest_cover" },
  { name: "naturalness_2025", sheet: "5", title: "Metsamaa looduslikkus", group: GROUPS[0], x: "naturalness", series: "owner", defaultIndicator: "area", note: "„sh. loodusmets“ on osa primaarsest metsast." },
  { name: "species_composition_2025", sheet: "6", title: "Metsamaa pindala ja tagavara enamuspuuliigiti", group: GROUPS[1], x: "species", series: "owner", defaultIndicator: "area" },
  { name: "stand_age_2025", sheet: "7", title: "Puistute keskmine vanus", group: GROUPS[1], x: "species", series: "owner", defaultIndicator: "stand_age" },
  { name: "site_index_2025", sheet: "8", title: "Puistute keskmine boniteet", group: GROUPS[1], x: "species", series: "owner", defaultIndicator: "site_index", note: "Väiksem boniteediklass tähendab viljakamat kasvukohta." },
  { name: "stocking_basal_area_2025", sheet: "9", title: "Keskmine täius ja rinnaspindala", group: GROUPS[1], x: "species", series: "owner", defaultIndicator: "relative_stocking" },
  { name: "stock_per_ha_2025", sheet: "10", title: "Puistute keskmine hektaritagavara", group: GROUPS[1], x: "species", series: "owner", defaultIndicator: "stock_per_ha" },
  { name: "increment_2025", sheet: "11", title: "Metsamaa tagavara juurdekasv", group: GROUPS[1], x: "species", series: "owner", defaultIndicator: "increment", note: "Juurdekasv on arvutatud mudeli alusel ilma TÜ matemaatikute täiendust arvestamata (tabeli joonealune märkus). Ära võrdle seda aegridade tagavaraga." },
  { name: "stands_increment_2025", sheet: "12", title: "Puistute pindala, tagavara ja juurdekasv", group: GROUPS[1], x: "species", series: "owner", defaultIndicator: "growing_stock", note: "Juurdekasv on arvutatud mudeli alusel ilma TÜ matemaatikute täiendust arvestamata." },
  { name: "age_species_2025", sheet: "13", title: "Puistute pindala vanuseklassiti ja enamuspuuliigiti", group: GROUPS[2], x: "age_class", series: "species", defaultIndicator: "area", defaults: { species: "total" } },
  { name: "stock_per_ha_age_2025", sheet: "15", title: "Hektaritagavara vanuseklassiti", group: GROUPS[2], x: "age_class", series: "species", defaultIndicator: "stock_per_ha" },
  { name: "site_class_species_2025", sheet: "14", title: "Puistute pindala boniteediklassiti", group: GROUPS[2], x: "site_class", series: "species", defaultIndicator: "area" },
  { name: "development_class_2025", sheet: "16", title: "Metsamaa pindala arenguklassiti", group: GROUPS[2], x: "dev_class", series: "species", defaultIndicator: "area" },
  { name: "stock_per_ha_development_2025", sheet: "17", title: "Hektaritagavara arenguklassiti", group: GROUPS[2], x: "dev_class", series: "species", defaultIndicator: "stock_per_ha" },
  { name: "forest_types_2025", sheet: "18", title: "Metsamaa kasvukohatüüpide järgi", group: GROUPS[3], x: "forest_type", series: "owner", defaultIndicator: "area", defaults: { site_type: "total" }, note: "Vali kasvukohatüüp (KKT), et näha ühte tüüpi; „Kokku“ on metsatüübi rühma summa." },
  { name: "tree_species_stock_2025", sheet: "19", title: "Tagavara puuliigiti ja surnud puit", group: GROUPS[3], x: "species", xByIndicator: { deadwood_stock: "deadwood_type", deadwood_per_ha: "deadwood_type" }, series: "owner", defaultIndicator: "growing_stock", note: "Osakaal on elusate puude tagavarast. Surnud puidu osakaale ei ole siin, need saab tagavarast arvutada." },
  { name: "deadwood_species_2025", sheet: "20", title: "Surnud puit puuliigiti", group: GROUPS[4], x: "species", series: "deadwood_type", defaultIndicator: "deadwood_stock", defaults: { owner: "all" } },
  { name: "damaged_forest_2025", sheet: "21", title: "Kahjustatud metsamaa", group: GROUPS[4], x: "species", series: "owner", defaultIndicator: "area" },
  { name: "harvest_2024", sheet: "22", title: "Raied 2024. aastal", group: GROUPS[5], x: ["harvest_group", "harvest_type"], series: "owner", defaultIndicator: "harvest_area" },
  { name: "harvest_5y_mean", sheet: "23", title: "Raied, viie aasta keskmine", group: GROUPS[5], x: ["harvest_group", "harvest_type"], series: "owner", defaultIndicator: "harvest_area", note: "Tabel ei nimeta aastaid; viie aasta vahemik vajab KAURi kinnitust." },
];

export const DIMS: Dim[] = [
  "owner",
  "mgmt_category",
  "forest_scope",
  "land_category",
  "species",
  "naturalness",
  "forest_type",
  "site_type",
  "age_class",
  "site_class",
  "dev_class",
  "deadwood_type",
  "harvest_group",
  "harvest_type",
  "period",
];

export const DIM_TITLES: Record<string, string> = {
  owner: "Valdaja",
  mgmt_category: "Majandatavus",
  forest_scope: "Ala",
  land_category: "Maakategooria / alus",
  species: "Puuliik",
  naturalness: "Looduslikkus",
  forest_type: "Metsatüüp",
  site_type: "Kasvukohatüüp",
  age_class: "Vanuseklass",
  site_class: "Boniteediklass",
  dev_class: "Arenguklass",
  deadwood_type: "Surnud puidu liik",
  harvest_group: "Raieliigi rühm",
  harvest_type: "Raieliik",
  period: "Periood",
};

/** Colours for series dimensions other than species, which use the shared species palette. */
export const SERIES_COLORS: Record<string, Record<string, string>> = {
  owner: { all: "#17211B", rmk: "#0072B2", other: "#E69F00" },
  deadwood_type: { dry_standing: "#D55E00", downed: "#0072B2", decayed: "#8C8C8C", total: "#17211B" },
  land_category: { total_estonia: "#0072B2", total_excl_large_lakes: "#56B4E9" },
};

/** English texts. Estonian remains the source language of this file. */
export const TITLES_EN: Record<string, string> = {
  forest_cover_2025: "Forest cover of Estonia",
  naturalness_2025: "Forest land by naturalness",
  species_composition_2025: "Forest land area and growing stock by dominant tree species",
  stand_age_2025: "Mean stand age",
  site_index_2025: "Mean site index (boniteet)",
  stocking_basal_area_2025: "Mean relative stocking and basal area",
  stock_per_ha_2025: "Mean growing stock per hectare of stands",
  increment_2025: "Growing stock increment of forest land",
  stands_increment_2025: "Stand area, growing stock and increment",
  age_species_2025: "Stand area by age class and dominant tree species",
  stock_per_ha_age_2025: "Stock per hectare by age class",
  site_class_species_2025: "Stand area by site class",
  development_class_2025: "Forest land area by development class",
  stock_per_ha_development_2025: "Stock per hectare by development class",
  forest_types_2025: "Forest land by forest site type",
  tree_species_stock_2025: "Growing stock by tree species and dead wood",
  deadwood_species_2025: "Dead wood by tree species",
  damaged_forest_2025: "Damaged forest land",
  harvest_2024: "Fellings in 2024",
  harvest_5y_mean: "Fellings, five-year mean",
};

export const NOTES_EN: Record<string, string> = {
  naturalness_2025: "“Of which natural forest” is part of primary forest.",
  site_index_2025: "A lower site class number means a more fertile site.",
  increment_2025:
    "Increment is model-based, without the supplement by the University of Tartu mathematicians (table footnote). Do not compare it with the growing stock time series.",
  stands_increment_2025:
    "Increment is model-based, without the supplement by the University of Tartu mathematicians.",
  forest_types_2025: "Choose a forest site type (KKT) to see one type; “Total” is the sum of the forest type group.",
  tree_species_stock_2025:
    "Shares are of living growing stock. Dead wood shares are not shown here; they can be computed from the stock.",
  harvest_5y_mean:
    "The table does not name the years; the five-year range needs confirmation from the Environment Agency (KAUR).",
};

export const GROUPS_EN: Record<string, string> = {
  "Üldandmed": "General",
  "Puistute omadused": "Stand characteristics",
  "Vanus, boniteet ja arengujärk": "Age, site index and development class",
  "Kasvukohatüübid ja puuliigid": "Site types and tree species",
  "Surnud puit ja kahjustused": "Dead wood and damage",
  "Raied": "Fellings",
};

export const INDICATORS_EN: Record<string, { label: string; unit: string }> = {
  area: { label: "Area", unit: "1000 ha" },
  share: { label: "Share of area", unit: "%" },
  forest_cover: { label: "Forest cover", unit: "%" },
  growing_stock: { label: "Growing stock", unit: "1000 m³" },
  share_growing_stock: { label: "Share of growing stock", unit: "%" },
  stock_per_ha: { label: "Stock per hectare", unit: "m³/ha" },
  stand_age: { label: "Mean age", unit: "years" },
  site_index: { label: "Mean site index", unit: "class" },
  relative_stocking: { label: "Mean relative stocking", unit: "%" },
  basal_area: { label: "Basal area", unit: "m²/ha" },
  increment: { label: "Increment", unit: "1000 m³/yr" },
  share_increment: { label: "Share of increment", unit: "%" },
  increment_per_ha: { label: "Increment per hectare", unit: "m³/ha/yr" },
  deadwood_stock: { label: "Dead wood stock", unit: "1000 m³" },
  share_deadwood: { label: "Share of dead wood", unit: "%" },
  deadwood_per_ha: { label: "Dead wood per hectare", unit: "m³/ha" },
  deadwood_share_of_stock: { label: "Dead wood share of living + dead stock", unit: "%" },
  harvest_area: { label: "Felled area", unit: "1000 ha" },
  harvest_volume: { label: "Felled volume", unit: "1000 m³" },
  harvest_volume_dead: { label: "of which dead wood", unit: "1000 m³" },
  share_volume: { label: "Share of volume", unit: "%" },
  harvest_removal_per_ha: { label: "Removal per hectare", unit: "m³/ha" },
};

export const DIM_TITLES_EN: Record<string, string> = {
  owner: "Owner",
  mgmt_category: "Management status",
  forest_scope: "Scope",
  land_category: "Land category / basis",
  species: "Tree species",
  naturalness: "Naturalness",
  forest_type: "Forest type",
  site_type: "Site type",
  age_class: "Age class",
  site_class: "Site class",
  dev_class: "Development class",
  deadwood_type: "Dead wood type",
  harvest_group: "Felling group",
  harvest_type: "Felling type",
  period: "Period",
};

export const tableTitle = (t: TableDef, lang: Lang) => (lang === "en" ? (TITLES_EN[t.name] ?? t.title) : t.title);
export const tableNote = (t: TableDef, lang: Lang) =>
  lang === "en" ? (NOTES_EN[t.name] ?? t.note) : t.note;
