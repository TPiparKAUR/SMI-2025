/** Strings for the 2025 cross-section tables page. `client` is serialised for the browser script. */
const et = {
  title: "2025. aasta tabelid",
  description:
    "SMI 2025 tulemuste tabelid: puistute omadused, vanuse-, boniteedi- ja arenguklassid, kasvukohatüübid, surnud puit, kahjustused ja raied.",
  h1: "2025. aasta tabelid",
  lead: "Siin on SMI 2025 tulemuste faili ristlõiketabelid (tabelid 3 ja 5–23). Vali tabel ja näitaja; ülejäänud valikud tekivad tabeli järgi. Tulbad näitavad hinnangut; kus tabelis on suhteline viga (±%), näitavad seda absoluutarvuks teisendatud jooned.",
  formLabel: "Tabeli valik",
  tableLegend: "Tabel",
  indicatorLegend: "Näitaja",
  download: "Laadi valik alla (CSV)",
  tableSummary: "Tabel",
  client: {
    badgeModel: "Mudelipõhine hinnang (ilma TÜ täienduseta)",
    badgeEstimate: "Statistiline hinnang · SMI 2025",
    noData: "Selle valiku kohta andmeid ei ole.",
  },
};

const en: typeof et = {
  title: "2025 tables",
  description:
    "NFI 2025 result tables: stand characteristics, age, site and development classes, forest site types, dead wood, damage and fellings.",
  h1: "2025 tables",
  lead: "These are the cross-section tables of the NFI 2025 results workbook (tables 3 and 5–23). Choose a table and an indicator; the other selectors depend on the table. Bars show the estimate; where the table gives a relative error (±%), whiskers show it converted to absolute units. Table titles are translated; source column and row labels follow the Estonian workbook.",
  formLabel: "Table selection",
  tableLegend: "Table",
  indicatorLegend: "Indicator",
  download: "Download selection (CSV)",
  tableSummary: "Table",
  client: {
    badgeModel: "Model-based estimate (without the University of Tartu supplement)",
    badgeEstimate: "Statistical estimate · NFI 2025",
    noData: "No data for this selection.",
  },
};

export const tables = { et, en };
