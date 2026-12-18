/**
 * Shared interface strings (layout, components). Page prose lives in `pages/*.ts`.
 * `en` is typed against `et`, so a missing English key is a type error (`npm run check`).
 */
import type { Lang } from "./routes";

const et = {
  siteName: "SMI 2025",
  skip: "Liigu sisu juurde",
  navLabel: "Peamenüü",
  langSwitch: "Language",
  nav: { tables: "2025. aasta tabelid", stories: "Lood", details: "Detailid", home: "Ülevaade", explorer: "Andmete uurija", methodology: "Metoodika", data: "Andmed" },
  footerLinks: { collected: "Mida SMI kogub", glossary: "Sõnastik ja KKK", resources: "Allikad ja metaandmed" },
  footerSource:
    'Andmed: Keskkonnaagentuur, <a href="https://keskkonnaportaal.ee/et/teemad/mets/metsastatistika-sh-smi">statistiline metsainventuur (SMI) 2025</a>.',
  footerEstimates: "SMI tulemused on statistilised hinnangud. Kõik numbrid on koos veaga leitavad",
  footerDataPage: "andmete lehelt",
  footerCode: "Kood MIT litsentsiga",
  footerNoTracking: "Leht ei kasuta küpsiseid ega jälgimist. Ainus kolmanda osapoole päring on maakonnakaardi valikuline taustakaart Maa- ja Ruumiameti serverist.",
  footerVersion: "leht v",
  footerBuilt: "ehitatud",
  footerStatus: "staatus ja vastutus",
  badgeEstimate: "Statistiline hinnang",
  badgeRecomputed: "Statistiline hinnang · arvutatud 2025. a meetodiga",
  badgeDerived: "Tuletatud näitaja · SMI hinnangute jagatis, viga arvutamata",
  source: "Allikas",
  showTable: "Näita tabelina",
  relError: "suhteline viga",
  yearCol: "Aasta",
  thousandHa: "tuhat ha",
  millionM3: "mln m³",
};

type Strings = typeof et;

const en: Strings = {
  siteName: "NFI 2025",
  skip: "Skip to content",
  navLabel: "Main menu",
  langSwitch: "Keel",
  nav: { tables: "2025 tables", stories: "Stories", details: "Details", home: "Overview", explorer: "Data explorer", methodology: "Methodology", data: "Data" },
  footerLinks: { collected: "What the NFI collects", glossary: "Glossary and FAQ", resources: "Sources and metadata" },
  footerSource:
    'Data: Estonian Environment Agency (Keskkonnaagentuur), <a href="https://keskkonnaportaal.ee/et/teemad/mets/metsastatistika-sh-smi">National Forest Inventory (NFI, Estonian SMI) 2025</a>. The source portal is in Estonian.',
  footerEstimates: "NFI results are statistical estimates. Every number is available with its error on the",
  footerDataPage: "data page",
  footerCode: "Code under the MIT licence",
  footerNoTracking: "This site uses no cookies or tracking. The only third-party request is the optional basemap of the county map, loaded from the Estonian Land and Spatial Development Board.",
  footerVersion: "site v",
  footerBuilt: "built",
  footerStatus: "status and responsibility",
  badgeEstimate: "Statistical estimate",
  badgeRecomputed: "Statistical estimate · computed with the 2025 method",
  badgeDerived: "Derived indicator · ratio of SMI estimates, error not computed",
  source: "Source",
  showTable: "Show as table",
  relError: "relative error",
  yearCol: "Year",
  thousandHa: "1000 ha",
  millionM3: "million m³",
};

export const UI: Record<Lang, Strings> = { et, en };
export const useUi = (lang: Lang): Strings => UI[lang];
