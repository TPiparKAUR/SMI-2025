/**
 * Strings for the status block, harvest-vs-stock table, FAQ and reporting crosswalk.
 * Values ending in `Html` contain trusted inline markup.
 */
import type { Lang } from "../routes";

const REPO = "https://github.com/TPiparKAUR/SMI-2025";
const PORTAL = "https://keskkonnaportaal.ee/et/teemad/mets/metsastatistika-sh-smi";

const et = {
  // Home
  h1: "Eesti mets 2025: metsamaa pindala on kasvanud, tagavara on 2017. aasta tipust madalam",
  headlineCaveat:
    "Pealkirja väited on hinnangute võrdlus; muutuse statistilist olulisust lehel ei hinnata, sest vea tüüp on avatud ja viieaastased aknad kattuvad.",
  statusLink: "Staatus ja vastutus",
  h2HarvestStock: "Raie ja tagavara",
  harvestStockHtml:
    "Raiemaht ja tagavara on siin kõrvuti, kuid <strong>juurdekasvu lehel veel ei ole</strong> (ootab Keskkonnaagentuuri kinnitust), seega raie ja juurdekasvu suhet sellest tabelist välja lugeda ei saa. Tagavara muutus ei võrdu juurdekasvuga: see sisaldab ka raiet ja suremust.",
  hsCols: ["Aasta", "Tagavara, mln m³", "Raiemaht, mln m³"],
  hsSource: (last: number) =>
    `Allikas: SMI 2025, tabelid 25 ja 34. Tagavara on arvutatud 2025. a meetodiga, raiemaht kuni ${last}.`,
  // Data
  h2Status: "Staatus ja vastutus",
  statusRows: (v: { edition: string; site: string; built: string; contact: string | null }) => [
    [
      "Mis see leht on",
      `Keskkonnaagentuuri avaldatud SMI 2025 tulemuste täiendav, selgitav esitus koos korrastatud andmestikega. See ei asenda ametlikku avaldamist <a href="${PORTAL}">Keskkonnaportaalis</a>; lahknevuse korral kehtib ametlik allikas.`,
    ],
    [
      "Andmete väljaanne",
      `${v.edition}. Lehe versioon ${v.site}, ehitatud ${v.built}. Muudatused: <a href="${REPO}/blob/main/CHANGELOG.md">muudatuste logi</a>.`,
    ],
    [
      "Vastutaja ja kontakt",
      `${v.contact ?? "Määramata: ootab Keskkonnaagentuuri otsust. Vigadest ja parandusettepanekutest saab teada anda GitHubi probleemide lehel."} <a href="${REPO}/issues">Teata veast</a>.`,
    ],
    [
      "Avatud küsimused",
      `Lehe avatud otsused ja kontrollimata väited on loetletud <a href="${REPO}/blob/main/docs/open-decisions.md">avatud otsuste failis</a>.`,
    ],
  ],
  licenseHtml: (lic: string | null) =>
    `Lehe kood on MIT litsentsiga. Andmete litsents: ${lic ?? "määramata, Keskkonnaagentuur ei ole seda seni märkinud"}. Kuni litsents on kinnitatud, kasuta andmeid allikale viidates ja lisa kasutatud väljaande ning lehe versioon:`,
  citation: (v: string) =>
    `Keskkonnaagentuur. Statistiline metsainventuur (SMI) 2025. Keskkonnaportaal, 2026. Korrastatud andmestik: SMI-2025 versioon ${v}.`,
  // Methodology
  errorCaveatHtml: `Avalikest allikatest ei selgu, kas suhteline viga on standardviga või usaldusvahemiku poollaius ja millise usaldusnivooga. Seni ei tohi viga seetõttu ise usaldusvahemikuks teisendada ega kasutada rahvusvahelises ebakindlusarvutuses. Definitsioon on <a href="${REPO}/blob/main/docs/open-decisions.md">avatud otsus</a>.`,
  h2Faq: "8. Korduma kippuvad küsimused",
  faq: [
    [
      "Kas mets Eestis kahaneb?",
      `Metsamaa pindala on aegreas kasvanud. Kasvava metsa tagavara hinnang on 2025. aastal madalam kui 2017. aasta tipp, kuid muutuse statistilist olulisust leht ei hinda: vea tüüp on avatud (<a href="#viga">vt 5</a>) ja viieaastased aknad kattuvad (<a href="#viis-aastat">vt 3</a>). Seega ei saa lehe põhjal öelda, et tagavara kahaneb või on stabiilne.`,
    ],
    [
      "Kas raiutakse rohkem, kui metsa juurde kasvab?",
      "Sellele lehel veel ei vastata. Raiemaht on olemas, juurdekasv aga mitte: faili tabelite 11 ja 12 juurdekasv on mudelipõhine ning ootab Keskkonnaagentuuri kinnitust. Tagavara muutus ei võrdu juurdekasvuga, sest sinna kuuluvad ka raie ja suremus.",
    ],
    [
      "Miks erinevad 2025. aasta numbrid varem avaldatutest?",
      `2025. aastal muutus arvutusmeetod (<a href="#muutused-2025">vt 4</a>). Vana ja uut rida kõrvuti lehel ei ole; selle lisamine vajab Keskkonnaagentuurilt vana rida.`,
    ],
    [
      "Kas saan andmeid kinnistu või väikese piirkonna kohta kasutada?",
      "Ei. SMI on riigi- ja maakonnataseme valikuuring; väikeste osakogumite viga on suur.",
    ],
    ["Kas andmeid võib taaskasutada?", "Andmete litsents on seni määramata; vaata andmete lehe staatuse ja viitamise juhist."],
  ],
  h2Report: "9. Seos rahvusvahelise aruandlusega",
  reportIntroHtml:
    "SMI on Eesti metsaandmete üks põhiallikas järgmistes aruandlusraamistikes. Tabelis on ainult see, millisest raamistikust millist laadi näitajat tavaliselt küsitakse; mõistete täpne vastavus on <strong>kontrollimata</strong> ja tuleb enne kasutamist üle vaadata raamistiku kehtivast juhendist.",
  reportCols: ["Raamistik", "Milleks", "SMI näitajad, mida see tavaliselt kasutab", "Seisund"],
  report: [
    ["FRA (FAO)", "Maailma metsaressursside hindamine", "Metsamaa pindala, tagavara, majandatav ja mittemajandatav mets", "Definitsioonid kontrollimata"],
    ["Forest Europe", "Euroopa metsade seisundi aruanne", "Pindala, tagavara, puuliigid, vanuseklassid, surnud puit, elurikkuse näitajad", "Definitsioonid kontrollimata"],
    ["LULUCF (EL määrus 2018/841, muudetud 2023/839)", "Maakasutuse ja metsanduse kasvuhoonegaasid", "Maakasutus ja selle muutused, tagavara, juurdekasv, raie", "Maakasutuse muutuste maatriksit lehel ei ole; avalikustamine otsustamata"],
    ["JFSQ", "Metsasektori ühine küsimustik", "Raiemaht tuleb sageli teisest allikast kui SMI; seose peab kinnitama aruandlusega tegelev ekspert", "Kontrollimata"],
  ],
};

type S = typeof et;

const en: S = {
  h1: "Estonia's forests in 2025: forest land area has grown, growing stock is below its 2017 peak",
  headlineCaveat:
    "The headline compares estimates; the site does not assess whether the changes are statistically significant, because the error type is an open question and the five-year windows overlap.",
  statusLink: "Status and responsibility",
  h2HarvestStock: "Fellings and growing stock",
  harvestStockHtml:
    "Felling volume and growing stock are shown side by side, but <strong>the site does not yet show increment</strong> (awaiting confirmation from the Estonian Environment Agency), so the ratio of fellings to increment cannot be read from this table. The change in growing stock is not the same as increment: it also reflects fellings and mortality.",
  hsCols: ["Year", "Growing stock, million m³", "Felling volume, million m³"],
  hsSource: (last: number) =>
    `Source: NFI 2025, tables 25 and 34. Growing stock is computed with the 2025 method; felling volume runs to ${last}.`,
  h2Status: "Status and responsibility",
  statusRows: (v) => [
    [
      "What this site is",
      `A supplementary, explanatory presentation of the NFI 2025 results published by the Estonian Environment Agency, with tidied datasets. It does not replace the official publication on the <a href="${PORTAL}">Environmental Portal</a>; where they differ, the official source prevails.`,
    ],
    [
      "Data edition",
      `${v.edition}. Site version ${v.site}, built ${v.built}. Changes: <a href="${REPO}/blob/main/CHANGELOG.md">changelog</a>.`,
    ],
    [
      "Owner and contact",
      `${v.contact ?? "Not assigned: awaiting a decision from the Estonian Environment Agency. Errors and suggested corrections can be reported on the GitHub issues page."} <a href="${REPO}/issues">Report an error</a>.`,
    ],
    [
      "Open questions",
      `Open decisions and unverified statements are listed in the <a href="${REPO}/blob/main/docs/open-decisions.md">open decisions file</a>.`,
    ],
  ],
  licenseHtml: (lic) =>
    `The site code is MIT-licensed. Data licence: ${lic ?? "not assigned; the Estonian Environment Agency has not stated one so far"}. Until a licence is confirmed, cite the source and include the data edition and site version used:`,
  citation: (v) =>
    `Keskkonnaagentuur (Estonian Environment Agency). Statistical Forest Inventory (SMI) 2025. Keskkonnaportaal, 2026. Tidied dataset: SMI-2025 version ${v}.`,
  errorCaveatHtml: `Public sources do not make clear whether the relative error is a standard error or the half-width of a confidence interval, nor at which confidence level. Until this is settled, do not convert the error into a confidence interval yourself or use it in international uncertainty calculations. The definition is an <a href="${REPO}/blob/main/docs/open-decisions.md">open decision</a>.`,
  h2Faq: "8. Frequently asked questions",
  faq: [
    [
      "Is Estonia's forest shrinking?",
      `Forest land area has grown over the time series. The 2025 estimate of growing stock is below the 2017 peak, but the site does not assess the significance of the change: the error type is open (<a href="#viga">see 5</a>) and the five-year windows overlap (<a href="#viis-aastat">see 3</a>). The site therefore cannot say that growing stock is declining or stable.`,
    ],
    [
      "Is more being felled than grows?",
      "The site does not answer this yet. Felling volume is available but increment is not: the increment in tables 11 and 12 of the file is model-based and awaits confirmation from the Estonian Environment Agency. The change in growing stock is not increment, because it also includes fellings and mortality.",
    ],
    [
      "Why do the 2025 numbers differ from those published earlier?",
      `The calculation method changed in 2025 (<a href="#muutused-2025">see 4</a>). The old and new series are not shown side by side; adding the old series requires it from the Estonian Environment Agency.`,
    ],
    [
      "Can I use the data for a property or a small area?",
      "No. The NFI is a sample survey designed for national and county level; errors for small subpopulations are large.",
    ],
    ["Can the data be reused?", "The data licence is not yet assigned; see the status and citation guidance on the data page."],
  ],
  h2Report: "9. Relation to international reporting",
  reportIntroHtml:
    "The NFI is one of the main sources of Estonian forest data in the reporting frameworks below. The table only lists what kind of indicator each framework usually asks for; the exact correspondence of definitions is <strong>unverified</strong> and must be checked against the framework's current guidance before use.",
  reportCols: ["Framework", "Purpose", "NFI indicators it usually draws on", "Status"],
  report: [
    ["FRA (FAO)", "Global forest resources assessment", "Forest land area, growing stock, managed and unmanaged forest", "Definitions unverified"],
    ["Forest Europe", "State of Europe's Forests report", "Area, growing stock, tree species, age classes, dead wood, biodiversity indicators", "Definitions unverified"],
    ["LULUCF (EU Regulation 2018/841, amended by 2023/839)", "Greenhouse gases from land use and forestry", "Land use and its changes, growing stock, increment, fellings", "No land-use change matrix on the site; publication undecided"],
    ["JFSQ", "Joint Forest Sector Questionnaire", "Felling volume often comes from a source other than the NFI; the link must be confirmed by a reporting expert", "Unverified"],
  ],
};

export const addenda = (lang: Lang): S => (lang === "en" ? en : et);
