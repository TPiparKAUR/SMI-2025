/** Strings of the "Details" page. `en` is typed against `et`, so a missing key fails `npm run check`. */
import type { Lang } from "../routes";

const REPO = "https://github.com/TPiparKAUR/SMI-2025";

const et = {
  title: "Detailid: joonised ja skeemid",
  description: "SMI 2025 detailsemad joonised: tagavara ja viga, muutus vs viga, raie ja juurdekasv, meetodimuutus, omand, vea suurus näitajati ja aruandluse seos.",
  h1: "Detailid: joonised ja skeemid",
  lead: "Siin on detailsemad vaated neile, kes tahavad näha, kui kindel number on ja mida sellest võib järeldada. Iga joonis ütleb, mis on tema päritolu, ja kohtades, kus andmeid ei ole, on selge kohatäitja. Midagi ei ole välja mõeldud.",
  honestHtml: `<strong>Mida siin ei ole ja miks.</strong> Veahinnang on tulemustes olemas ainult 2025. aasta punktidel, mitte aegrea igal aastal. Seetõttu ei ole aegridadel usaldusribasid ega olulisuse testi. Vana meetodi aegrida, juurdekasvu aegrida ja maakasutuse muutuste maatriks ei ole meile kättesaadavad. Need on <a href="${REPO}/blob/main/docs/open-decisions.md">avatud otsused</a> (D2, D3, D5, D7).`,
  toc: "Sisukord",
  tocItems: [
    ["stock", "Tagavara ja viga"],
    ["change", "Muutus ja vea suurusjärk"],
    ["flows", "Raie, tagavara ja juurdekasv"],
    ["method", "Meetodimuutus 2025"],
    ["owner", "Omand: pind ja raie"],
    ["error", "Viga näitajati"],
    ["report", "Seos aruandlusega"],
    ["landuse", "Maakasutuse muutus"],
  ] as [string, string][],
  badgeRecomputed: "Statistiline hinnang · arvutatud 2025. a meetodiga",
  badgeEstimate: "Statistiline hinnang",
  badgeModel: "Mudelipõhine · ajutine",
  badgeDerived: "Tuletatud näitaja · viga arvutamata",
  badgeUnverified: "Kontrollimata",
  badgePlaceholder: "Kohatäitja · andmed puuduvad",
  yearCol: "Aasta",
  // V1
  v1Title: (peakYear: number, peak: string, last: string, lastYear: number) =>
    `Tagavara hinnang oli ${peakYear}. aastal ${peak} mln m³ ja ${lastYear}. aastal ${last} mln m³`,
  v1Sub: "Kasvava metsa tagavara metsamaal, mln m³, 1999–2025. Telg ei alga nullist.",
  v1Summary: (first: string, peakYear: number, peak: string, last: string, err: string) =>
    `Joon tõuseb väärtuselt ${first} tipuni ${peak} mln m³ aastal ${peakYear} ja langeb siis väärtuseni ${last}. Viimasel punktil on vearibana ±${err} mln m³.`,
  v1Axis: "mln m³",
  v1Peak: (y: number) => `tipp ${y}`,
  v1ErrLabel: "2025. a viga",
  v1Window: "SMI 2025 aken (2021–2025)",
  v1Note: (err: string, abs: string) =>
    `Veariba (±${err} % ehk ±${abs} mln m³) on allika suhteline viga ainult 2025. a hinnangul. Teiste aastate veahinnangut tulemustes ei ole, seega aegrea ebakindlusriba ei ole joonistatud. Viga ei ole teisendatud usaldusvahemikuks (definitsioon avatud, D2). Aastad kattuvad viieaastases aknas, seega naaberaastad ei ole sõltumatud.`,
  v1Cols: ["Aasta", "Tagavara, mln m³"],
  v1Source: "SMI 2025 tulemused, tabel 25 (tagavara) ja tabel 24 (viga 2025)",
  // V2
  v2Title: "Muutuste suurus tuleb panna vea suurusjärku, aga see ei ole olulisuse test",
  v2Sub: "Muutus võrreldes viimase aastaga, protsenti viimase aasta hinnangust, ja viimase aasta suhteline viga.",
  v2Summary: (a: string, b: string, ea: string, eb: string) =>
    `Metsamaa pindala muutus on ${a} % ja tagavara muutus ${b} %. Viimase aasta suhteline viga on vastavalt ±${ea} % ja ±${eb} %.`,
  v2RowArea: (from: number, to: number) => `Metsamaa pindala, ${from} → ${to}`,
  v2RowStock: (from: number, to: number) => `Tagavara, ${from} → ${to}`,
  v2Err: "viimase aasta suhteline viga (±)",
  v2Change: "hinnangute vahe",
  v2Axis: "% viimase aasta hinnangust",
  v2Note:
    "Hall riba on ühe aasta hinnangu viga, mitte kahe hinnangu vahe viga. Vahe viga sõltub aastate kovariatsioonist, mida tulemustes ei ole, ja viieaastaste akende kattuvusest. Joonis näitab ainult suurusjärku. Üks aasta ei kinnita ega lükka ümber trendi.",
  v2Cols: ["Näitaja", "Vahe, %", "Viimase aasta viga, ± %"],
  v2Source: "SMI 2025 tulemused, tabelid 24 ja 25",
  // V3
  v3Title: (h: string, hy: number, inc: string) =>
    `Raiemaht oli ${hy}. aastal ${h} mln m³, 2025. a juurdekasv on ajutiselt hinnatud ${inc} mln m³ aastas`,
  v3Sub: "Raiemaht 1999–2024 ja aastane juurdekasv 2025, mln m³ aastas. Erinevad aastad, erinev päritolu.",
  v3Summary: (h: string, inc: string) =>
    `Raiemaht kõikub aastati ja oli viimasel aastal ${h} mln m³. Üks täpp 2025. aastal näitab juurdekasvu ${inc} mln m³ koos vearibaga.`,
  v3Harvest: "raiemaht (SMI hinnang)",
  v3Increment: "juurdekasv 2025 (mudel, ajutine)",
  v3Axis: "mln m³ aastas",
  v3Note: (ratio: string, hy: number) =>
    `Raiemaht ${hy}. a ja juurdekasv 2025. a on erinevad aastad. Nende jagatis ${ratio} % on ligikaudne tuletatud arv, mille viga ei ole arvutatud. Juurdekasv on tabeli 11 mudelipõhine hinnang <strong>ilma TÜ matemaatikute täienduseta</strong> ega kajasta mudelivigu (D5). Juurdekasvu aegrida tulemustes ei ole. Suremus ja netojuurdekasv puuduvad.`,
  v3Cols: ["Aasta", "Raiemaht, mln m³", "Juurdekasv, mln m³/a"],
  v3Source: "SMI 2025 tulemused, tabel 34 (raie), tabel 11 (juurdekasv)",
  v3Err: "veariba: allika suhteline viga",
  // V4
  v4Title: "Tagavara aegrida on ümber arvutatud; vana rida ei ole võrdluseks saadaval",
  v4Sub: "Kasvava metsa tagavara, mln m³, 2000–2025, 2025. a meetodil.",
  v4Summary: "Joonisel on uus tagavara aegrida. Vana, varem avaldatud rida puudub ja selle koht on märgitud kohatäitjaga.",
  v4New: "uus rida (2025. a meetod)",
  v4Old: "vana rida (varem avaldatud): andmed puuduvad",
  v4Placeholder: "KAUR peab andma vana rea (D3)",
  v4Note:
    "Vana ja uue rea vahe oleks vastus küsimusele „miks 2025. a numbrid erinevad“. Ettekandes on see joonis olemas, aga selle andmeid meile ei ole antud. Kuni selleni ei näita sait vahet.",
  v4Source: "SMI 2025 tulemused, tabel 25; vana rida: puudub",
  v4TableTitle: "Millised read on 2025. a meetodil ümber arvutatud",
  v4TableCols: ["Näitaja", "Aastad", "Päritolu", "Kinnitus"],
  v4Rows: [
    ["Metsamaa pindala", "1999–2025", "Statistiline hinnang", "Pindala ei sõltu mahumudelitest"],
    ["Tagavara ja hektaritagavara", "1999–2025", "Arvutatud 2025. a meetodiga", "Silt tuleneb tulemuste failist; täielik kinnitus D3"],
    ["Raiemaht", "1999–2024", "Statistiline hinnang", "Ümberarvutuse staatus kinnitamata (D3)"],
    ["Juurdekasv", "2025", "Mudelipõhine, ajutine", "Ilma TÜ täienduseta (D5)"],
  ] as string[][],
  // V5
  v5Title: (rmkArea: string, rmkHarvest: string) =>
    `RMK-l on ${rmkArea} % metsamaast, aga ${rmkHarvest} % raiemahust`,
  v5Sub: (year: number) => `Metsamaa pindala (2025) ja raiemaht (${year}) omaniku järgi, % kogusummast.`,
  v5Summary: (a: string, h: string) =>
    `Riigimetskonnad moodustavad ${a} % metsamaa pindalast ja ${h} % raiemahust. Teised valdajad moodustavad ülejäänu.`,
  v5Area: "Metsamaa pindala",
  v5Harvest: "Raiemaht",
  v5Rmk: "RMK",
  v5Other: "Teised valdajad",
  v5Note:
    "Metsamaa omandi jaotus on põhjalikum (RMK, muu riik, füüsilised isikud, juriidilised isikud, määramata, vt tabel), raiemahu andmetes on ainult RMK ja teised valdajad. Osakaalud on tuletatud, viga arvutamata. Raie on ühe aasta osakaal, mitte omaniku tegevuse hinnang.",
  v5Cols: ["Omanik", "Metsamaa, tuhat ha", "Metsamaa, %"],
  v5Source: "SMI 2025 tulemused, tabelid 2 ja 34",
  // V8
  v6Title: "Mida väiksem alamhulk, seda suurem on hinnangu suhteline viga",
  v6Sub: "Valitud 2025. aasta näitajate suhteline viga allika järgi, %. Arvud ei ole omavahel samal alusel võrreldavad.",
  v6Summary: (lo: string, hi: string) =>
    `Suhteline viga on kõige väiksem koondnäitajatel (${lo} %) ja suurem väikestel alamhulkadel, kuni ${hi} %.`,
  v6Axis: "suhteline viga, %",
  v6Cols: ["Näitaja", "Väärtus", "Suhteline viga, %"],
  v6Note:
    "Definitsioon (standardviga või usaldusvahemiku poollaius, nivoo) on avatud otsus D2. Juurdekasvu viga ei sisalda mudelivigu. Alamhulga viga näitab, miks väikeste rühmade või üksikute kinnistute kohta ei tohi SMI põhjal järeldusi teha.",
  v6Source: "SMI 2025 tulemused, tabelid 2, 4, 11, 24 ja 25",
  v6Items: {
    forestArea: "Metsamaa pindala",
    stock: "Tagavara",
    stockHa: "Hektaritagavara",
    increment: "Juurdekasv (mudel, ajutine)",
    nonManaged: "Mittemajandatav mets, pindala",
    restricted: "Piiratud majandamisega mets, pindala",
    rmk: "Metsamaa RMK-l",
    private_individuals: "Metsamaa füüsilistel isikutel",
    legal_entities: "Metsamaa juriidilistel isikutel",
    other_state: "Metsamaa muul riigimaal",
    undetermined: "Metsamaa, omand määramata",
  } as Record<string, string>,
  // V6 crosswalk
  v7Title: "SMI näitajad ja aruandlusraamistikud: kes mida tavaliselt küsib",
  v7Sub: "Ring tähendab „raamistik küsib seda tüüpi näitajat“. Mõistete täpne vastavus on kontrollimata.",
  v7Summary: "Maatriks näitab, millised SMI näitajad kuuluvad millise raamistiku tavapärasesse andmepäringusse. Kõik vastavused on kontrollimata.",
  v7Rows: ["Metsamaa pindala", "Tagavara", "Majandatav ja mittemajandatav", "Puuliigid, vanuseklassid", "Surnud puit, elurikkus", "Juurdekasv", "Raiemaht", "Maakasutuse muutuste maatriks"],
  v7Cols: ["FRA", "Forest Europe", "LULUCF", "JFSQ"],
  // rows x cols: 1 = asked (unverified), 2 = other source usual, 3 = SMI does not provide
  v7Legend: ["raamistik küsib seda tüüpi näitajat (kontrollimata)", "tavaliselt teisest allikast, kinnitab aruandlusekspert", "SMI-st ei ole meil saadaval"],
  v7Source: "Metoodika, peatükk „Seos rahvusvahelise aruandlusega“; definitsioonid kontrollimata (D9)",
  v7Note: "Maatriks on lugemisjuhis, mitte vastavustabel. Enne aruandluses kasutamist tuleb kontrollida mõisted raamistiku kehtivast juhendist ja kinnitada, et numbrid ühtivad esitatuga.",
  // V7 landuse
  v8Title: "Maakasutuse muutuste voog: andmed puuduvad",
  v8Html: `LULUCF-aruandluse maakasutuse muutuste maatriks (7 kategooriat, vt Tartu Ülikooli 2024. a lõpparuanne) ei ole tulemuste failis ega meile kättesaadav. Joonist ei ole mõtet teha ilma andmeteta. Kui KAUR otsustab selle avalikustada (D7), tuleb siia vooskeem kategooriate vahelisest üleminekust.`,
  statusPlaceholder: "Seisund: kohatäitja",
  back: "Tagasi ülevaatesse",
};

type S = typeof et;

const en: S = {
  title: "Details: figures and diagrams",
  description: "More detailed SMI 2025 figures: growing stock with error, change versus error, felling and increment, the 2025 method change, ownership, error by indicator, and the link to reporting.",
  h1: "Details: figures and diagrams",
  lead: "More detailed views for readers who want to see how certain a number is and what can be concluded from it. Every figure states its provenance, and where data are missing there is a clearly marked placeholder. Nothing has been invented.",
  honestHtml: `<strong>What is not here, and why.</strong> The results contain an error estimate only for the 2025 values, not for each year of a time series. For that reason the time series have no confidence bands and no significance test. The old-method time series, an increment time series and the land-use change matrix are not available to us. These are <a href="${REPO}/blob/main/docs/open-decisions.md">open decisions</a> (D2, D3, D5, D7).`,
  toc: "Contents",
  tocItems: [
    ["stock", "Growing stock and error"],
    ["change", "Change versus the size of the error"],
    ["flows", "Felling, growing stock and increment"],
    ["method", "The 2025 method change"],
    ["owner", "Ownership: area and felling"],
    ["error", "Error by indicator"],
    ["report", "Link to reporting"],
    ["landuse", "Land-use change"],
  ],
  badgeRecomputed: "Statistical estimate · computed with the 2025 method",
  badgeEstimate: "Statistical estimate",
  badgeModel: "Model-based · provisional",
  badgeDerived: "Derived indicator · error not computed",
  badgeUnverified: "Unverified",
  badgePlaceholder: "Placeholder · data missing",
  yearCol: "Year",
  v1Title: (peakYear, peak, last, lastYear) =>
    `Growing stock was estimated at ${peak} million m³ in ${peakYear} and ${last} million m³ in ${lastYear}`,
  v1Sub: "Growing stock of forest land, million m³, 1999–2025. The axis does not start at zero.",
  v1Summary: (first, peakYear, peak, last, err) =>
    `The line rises from ${first} to a peak of ${peak} million m³ in ${peakYear}, then falls to ${last}. The last point has an error bar of ±${err} million m³.`,
  v1Axis: "million m³",
  v1Peak: (y) => `peak ${y}`,
  v1ErrLabel: "2025 error",
  v1Window: "NFI 2025 window (2021–2025)",
  v1Note: (err, abs) =>
    `The error bar (±${err} % or ±${abs} million m³) is the source's relative error for the 2025 estimate only. The results contain no error estimate for other years, so no uncertainty band is drawn on the time series. The error is not converted into a confidence interval (definition open, D2). Years overlap within the five-year window, so neighbouring years are not independent.`,
  v1Cols: ["Year", "Growing stock, million m³"],
  v1Source: "NFI 2025 results, table 25 (growing stock) and table 24 (2025 error)",
  v2Title: "A change should be read against the size of the error, but this is not a significance test",
  v2Sub: "Change relative to the last year, as % of the last year's estimate, and the last year's relative error.",
  v2Summary: (a, b, ea, eb) =>
    `Forest land area changed by ${a} % and growing stock by ${b} %. The last year's relative error is ±${ea} % and ±${eb} % respectively.`,
  v2RowArea: (from, to) => `Forest land area, ${from} → ${to}`,
  v2RowStock: (from, to) => `Growing stock, ${from} → ${to}`,
  v2Err: "last year's relative error (±)",
  v2Change: "difference between estimates",
  v2Axis: "% of the last year's estimate",
  v2Note:
    "The grey band is the error of a single year's estimate, not the error of the difference between two estimates. The error of the difference depends on the covariance between years, which the results do not contain, and on the overlap of the five-year windows. The figure shows orders of magnitude only. One year neither confirms nor refutes a trend.",
  v2Cols: ["Indicator", "Difference, %", "Last year's error, ± %"],
  v2Source: "NFI 2025 results, tables 24 and 25",
  v3Title: (h, hy, inc) =>
    `Felling was ${h} million m³ in ${hy}; the 2025 increment is provisionally estimated at ${inc} million m³ per year`,
  v3Sub: "Felling 1999–2024 and annual increment 2025, million m³ per year. Different years, different provenance.",
  v3Summary: (h, inc) =>
    `Felling varies from year to year and was ${h} million m³ in the last year. A single point in 2025 shows increment of ${inc} million m³ with an error bar.`,
  v3Harvest: "felling (NFI estimate)",
  v3Increment: "increment 2025 (model, provisional)",
  v3Axis: "million m³ per year",
  v3Note: (ratio, hy) =>
    `Felling in ${hy} and increment in 2025 are different years. Their ratio of ${ratio} % is an approximate derived figure whose error has not been computed. Increment is the table 11 model-based estimate <strong>without the University of Tartu mathematicians' supplement</strong> and excludes model error (D5). No increment time series is in the results. Mortality and net increment are not available.`,
  v3Cols: ["Year", "Felling, million m³", "Increment, million m³/a"],
  v3Source: "NFI 2025 results, table 34 (felling), table 11 (increment)",
  v3Err: "error bar: relative error from the source",
  v4Title: "The growing stock series has been recomputed; the old series is not available for comparison",
  v4Sub: "Growing stock, million m³, 2000–2025, 2025 method.",
  v4Summary: "The figure shows the new growing stock series. The old, previously published series is missing and its place is marked with a placeholder.",
  v4New: "new series (2025 method)",
  v4Old: "old series (previously published): data missing",
  v4Placeholder: "KAUR must supply the old series (D3)",
  v4Note:
    "The gap between the old and the new series would answer the question \"why do the 2025 numbers differ\". The presentation contains this figure, but we have not been given its data. Until then the site does not show the gap.",
  v4Source: "NFI 2025 results, table 25; old series: not available",
  v4TableTitle: "Which series have been recomputed with the 2025 method",
  v4TableCols: ["Indicator", "Years", "Provenance", "Confirmation"],
  v4Rows: [
    ["Forest land area", "1999–2025", "Statistical estimate", "Area does not depend on volume models"],
    ["Growing stock and stock per hectare", "1999–2025", "Computed with the 2025 method", "Label comes from the results file; full confirmation pending D3"],
    ["Felling volume", "1999–2024", "Statistical estimate", "Recomputation status unconfirmed (D3)"],
    ["Increment", "2025", "Model-based, provisional", "Without the University of Tartu supplement (D5)"],
  ],
  v5Title: (rmkArea, rmkHarvest) =>
    `RMK holds ${rmkArea} % of forest land but accounts for ${rmkHarvest} % of felling`,
  v5Sub: (year) => `Forest land area (2025) and felling volume (${year}) by owner, % of the total.`,
  v5Summary: (a, h) =>
    `The State Forest Management Centre holds ${a} % of forest land area and accounts for ${h} % of felling volume. Other owners make up the rest.`,
  v5Area: "Forest land area",
  v5Harvest: "Felling volume",
  v5Rmk: "RMK",
  v5Other: "Other owners",
  v5Note:
    "Land ownership has more categories (RMK, other state, private individuals, legal entities, undetermined; see the table), whereas the felling data only separate RMK from other owners. The shares are derived and their error is not computed. Felling is one year's share, not an assessment of any owner's activity.",
  v5Cols: ["Owner", "Forest land, thousand ha", "Forest land, %"],
  v5Source: "NFI 2025 results, tables 2 and 34",
  v6Title: "The smaller the subset, the larger the relative error of the estimate",
  v6Sub: "Relative error of selected 2025 indicators as given by the source, %. The values are not on a comparable basis.",
  v6Summary: (lo, hi) =>
    `The relative error is smallest for aggregate indicators (${lo} %) and larger for small subsets, up to ${hi} %.`,
  v6Axis: "relative error, %",
  v6Cols: ["Indicator", "Value", "Relative error, %"],
  v6Note:
    "The definition (standard error or confidence-interval half-width, level) is open decision D2. The increment error excludes model error. The subset error shows why no conclusions should be drawn from the NFI about small groups or individual holdings.",
  v6Source: "NFI 2025 results, tables 2, 4, 11, 24 and 25",
  v6Items: {
    forestArea: "Forest land area",
    stock: "Growing stock",
    stockHa: "Growing stock per hectare",
    increment: "Increment (model, provisional)",
    nonManaged: "Non-managed forest, area",
    restricted: "Restricted-management forest, area",
    rmk: "Forest land held by RMK",
    private_individuals: "Forest land held by private individuals",
    legal_entities: "Forest land held by legal entities",
    other_state: "Forest land on other state land",
    undetermined: "Forest land, ownership undetermined",
  },
  v7Title: "NFI indicators and reporting frameworks: who usually asks for what",
  v7Sub: "A circle means \"the framework asks for this kind of indicator\". The exact correspondence of concepts is unverified.",
  v7Summary: "The matrix shows which NFI indicators belong to the usual data request of which framework. All correspondences are unverified.",
  v7Rows: ["Forest land area", "Growing stock", "Managed and non-managed", "Tree species, age classes", "Dead wood, biodiversity", "Increment", "Felling volume", "Land-use change matrix"],
  v7Cols: ["FRA", "Forest Europe", "LULUCF", "JFSQ"],
  v7Legend: ["the framework asks for this kind of indicator (unverified)", "usually from another source; a reporting expert confirms", "not available to us from the NFI"],
  v7Source: "Methodology, section \"Link to international reporting\"; definitions unverified (D9)",
  v7Note: "The matrix is a reading aid, not a correspondence table. Before use in reporting, check the concepts against the framework's current guidance and confirm that the numbers match what was submitted.",
  v8Title: "Land-use change flow: data missing",
  v8Html: `The land-use change matrix for LULUCF reporting (7 categories, see the University of Tartu 2024 final report) is neither in the results file nor available to us. A figure without data would be pointless. If KAUR decides to publish it (D7), a flow diagram of transitions between categories will go here.`,
  statusPlaceholder: "Status: placeholder",
  back: "Back to the overview",
};

export const details = (lang: Lang): S => (lang === "en" ? en : et);
export const detailsStrings = { et, en };
