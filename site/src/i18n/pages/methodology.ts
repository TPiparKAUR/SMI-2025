/**
 * Strings for the methodology page. Values ending in `Html` contain trusted inline
 * markup and are rendered with `set:html`.
 */
interface Step { n: string; name: string; lines: string[]; changed?: boolean }
interface Change { what: string; before: string; after: string; effect: string }

const et = {
  title: "Metoodika",
  description: "Kuidas statistiline metsainventuur (SMI) töötab, mis muutus 2025. aastal ja kuidas tulemusi lugeda.",
  h1: "Kuidas SMI töötab",
  lead: "Statistiline metsainventuur on valikuuring: kogu Eesti metsa ei mõõdeta, vaid süstemaatiliselt paigutatud proovitükke. Nende põhjal arvutatakse hinnang kogu riigile koos veaga. SMI on Eestis tehtud alates 1999. aastast.",
  collectedLink: "Mida kohapeal mõõdetakse? Vaata lehte „Mida SMI kogub“.",
  h2Sample: "1. Valim: traktid ja proovitükid",
  sampleHtml: `<p>Proovitükid asuvad 800 × 800 m ruudukujuliste <strong>traktide</strong> külgedel. Traktid on paigutatud süstemaatiliselt üle kogu Eesti, nii et iga maakategooria on valimis esindatud oma pindala järgi.</p>
<ul>
<li><strong>Alalised traktid (AL)</strong> mõõdetakse uuesti iga 5 aasta järel. Need näitavad, kuidas sama mets muutub.</li>
<li><strong>Ajutised traktid (AJ)</strong> mõõdetakse üks kord. Need suurendavad valimit.</li>
<li>Aastas mõõdetakse umbes 180 alalist ja 180 ajutist trakti (välitööde juhend 2023).</li>
<li><strong>Tagavaraproovitükil</strong> mõõdetakse iga puu (raadius 10 m alalistel, 7 m ajutistel). <strong>Kasvukohaproovitükil</strong> (raadius umbes 20 m) kirjeldatakse kasvukohta ja puistut.</li>
</ul>`,
  schematic: "Joonis on skemaatiline. Alaliste proovitükkide asukohad ei ole avalikud.",
  tractAria: "Trakti skeem: 800 x 800 m ruut, proovitükid külgedel iga 200 m järel",
  tract: "trakt",
  legendStock: "tagavaraproovitükk (iga 400 m)",
  legendSite: "kasvukohaproovitükk (vahepunktid)",
  h2Flow: "2. Puust Eesti hinnanguni",
  changedBadge: "Muutus 2025",
  steps: [
    { n: "1", name: "Valim", lines: ["Traktid 800 × 800 m üle Eesti", "Alalised traktid: kordusmõõtmine iga 5 aasta järel", "Ajutised traktid: mõõdetakse üks kord"] },
    { n: "2", name: "Mõõtmine", lines: ["Rinnasdiameeter igal puul", "Kõrgus 2–4 mudelpuul", "Maakasutus ja puistu kirjeldus kohapeal"] },
    { n: "3", name: "Puu maht", lines: ["Kõrgus mudelist teistele puudele", "Maht valemist diameetri ja kõrguse järgi"], changed: true },
    { n: "4", name: "Proovitükk", lines: ["Tagavara, juurdekasv, surnud puit", "Kasvukohaproovitükkidele mitmene imputeerimine"], changed: true },
    { n: "5", name: "Laiendamine", lines: ["Üks proovitükk esindab umbes 156,2 ha", "Hinnang kogu Eestile koos veaga"] },
    { n: "6", name: "Avaldamine", lines: ["Aasta hinnang viie aasta mõõtmistest", "Tabelid ja aegread igal aastal"] },
  ] as Step[],
  flowNote: "Aasta hinnang põhineb ligikaudu 28 000 proovitükil ja üks proovitükk esindab umbes 156,2 ha (SMI 2025 ettekanne).",
  h2Five: "3. Iga aasta hinnang tugineb viiele aastale",
  fiveHtml: "<p>Ühe aasta hinnang antakse viimase viie aasta mõõtmiste alusel (SMI 2025 ettekanne; TÜ MSI 2023–24 aruanne). Kui hinnang tugineb igal aastal viimasele viiele aastale, kasutavad kõrvuti aastad suures osas samu mõõtmisi. Mõõtmisakna täpseid aastaid saidil ei väideta.</p>",
  fiveAria: "Skeem: kaks järjestikust hinnangut, kumbki põhineb viiel mõõtmisaastal; viiest aastast neli on mõlemal sama (illustratsioon)",
  fiveCaption: "Illustratsioon: kui akent liigutatakse aasta võrra, on neli viiest aastast mõlemas hinnangus samad. Seepärast muutub hinnang aastast aastasse sujuvalt ja väike muutus ei pruugi olla päris muutus.",
  fiveYears: ["t−5", "t−4", "t−3", "t−2", "t−1", "t"],
  smi24: "Hinnang aastal t−1",
  smi25: "Hinnang aastal t",
  h2Changes: "4. Mis muutus 2025. aastal",
  changesIntroHtml: "2025. aastal võttis Keskkonnaagentuur kasutusele Tartu Ülikooli matemaatika ja statistika instituudi välja töötatud meetodid. <strong>Muutusid kõik mahtu näitavad hinnangud</strong> (tagavara, hektaritagavara, juurdekasv). Aegread on 2025. a meetodiga ümber arvutatud, seepärast võivad need erineda varem avaldatud numbritest.",
  changesCols: ["Mis", "Varem", "2025", "Mõju"],
  changes: [
    { what: "Puu kõrguse mudel", before: "Üks mudel kogu aegreale; sisendid puuliik, kõrgusindeks H100, diameeter, mereäärsus", after: "Igale aastale uus mudel, kalibreeritud 6 aasta andmetel (ettekande järgi); arvestab puu suurust võrreldes proovitüki keskmisega", effect: "TÜ MSI aruande järgi on uue mudeli kõrguse prognoosiviga SMI praeguse mudeliga võrreldes väiksem 30% (RMSE 2,54 → 1,77 m) ja mahu prognoosiviga 24% (RMSE 0,068 → 0,052 m³). Võrdlus on uue mudeli struktuuri kohta, mitte 6 aasta akna kohta." },
    { what: "Kasvukohaproovitükkide tagavara", before: "Üks mudel kogu aegreale; sisendid enamuspuuliik, H100, vanus, mereäärsus", after: "Mitmene imputeerimine: igale proovitükile leitakse sobivaim tagavara 20 korda, mudel kalibreeritud 6 aasta andmetel", effect: "2024. a aruande järgi aitab see täpsustada hektaritagavara hinnangut 12–15% (aruande sõnastus; mõõdik määratlemata) ja vea saab arvutada nõuetekohaselt" },
    { what: "Alla 8 cm puude maht", before: "Varasem hindamisviis", after: "Täiendatud metoodika", effect: "Peenpuude maht täpsem" },
    { what: "Juurdekasv, suremus, netojuurdekasv", before: "Varasem mudel", after: "Uus meetod (mudelipõhine ja mitmene imputeerimine)", effect: "Täpsem süsiniku sidumise ja tagavara muutuse hinnang" },
  ] as Change[],
  changesSources: "Allikad: SMI 2025 ettekanne; TÜ MSI lõpparuanne „SMI ja LULUCF andmehõive metoodika arendamine“ (v4, 19.12.2025); TÜ MSI lõpparuanne „SMI arendamine“ (v2.0, 2024).",
  h2Error: "5. Kuidas lugeda viga",
  errorHtml: `<p>SMI tulemused on statistilised hinnangud. Tabelites on iga hinnangu juures <strong>suhteline viga ±%</strong>. Mida väiksem osakogum (näiteks üks puuliik ühes maakonnas), seda suurem viga.</p>
<ul>
<li>Pindalaliste tunnuste usalduspiirid arvutatakse binoomjaotuse, teiste tunnuste puhul valdavalt normaaljaotuse alusel.</li>
<li>Mudelite prognoosivead (näiteks kõrgusmudeli viga) veahinnangus ei kajastu.</li>
<li>Leht näitab viga nii, nagu Keskkonnaagentuur selle avaldab, ega teisenda seda usaldusvahemikuks.</li>
</ul>`,
  errorCaveat: "Avalikest allikatest ei selgu, kas suhteline viga on standardviga või usaldusvahemiku poollaius ja millise usaldusnivooga. Täpsustus on Keskkonnaagentuurilt küsitud.",
  errorSourceHtml: `Allikas: <a href="https://keskkonnaportaal.ee/et/statistiline-mets-20-aastat-statistilist-metsainventeerimist-eestis">„Statistiline mets: 20 aastat statistilist metsainventeerimist Eestis“</a>.`,
  h2Mgmt: "6. Majandatav ja mittemajandatav mets",
  cats: [
    { name: "Majandusmets", text: "Majandamine metsaseaduse järgi, olulisi lisapiiranguid ei ole." },
    { name: "Majanduspiiranguga mets", text: "Raie on lubatud, kuid teised õigusaktid (eelkõige looduskaitseseadus) seavad olulisi piiranguid." },
    { name: "Mittemajandatav mets", text: "Puidu varumine majanduslikel eesmärkidel on keelatud (nt reservaadid, sihtkaitsevööndid)." },
  ],
  mgmtHtml: "<p><strong>Majandatav mets</strong> = majandusmets + majanduspiiranguga mets; rahvusvaheliselt <em>forest available for wood supply</em> (FAWS). Mittemajandatav mets vastab mõistele <em>forest not available for wood supply</em> (FNAWS). Kategooria määratakse kaitsekihtide järgi prioriteetsuse järjekorras (29 kihti, tulemuste faili tabel 4.1); iga metsaala saab ühe kategooria.</p>",
  h2Use: "7. Milleks SMI sobib",
  suitsTitle: "Sobib",
  suits: ["Eesti ja maakonna metsade seis ning trendid", "Rahvusvaheline aruandlus: FRA, Forest Europe, LULUCF, JFSQ", "Puuliikide, vanuse ja majandatavuse struktuur"],
  unsuitTitle: "Ei sobi",
  unsuits: ["Konkreetse kinnistu või eraldise kirjeldamiseks", "Väga väikeste osakogumite täpseks hindamiseks (viga on suur)", "Aasta-aastase väikese muutuse tõlgendamiseks ilma veata"],
};

type S = typeof et;

const en: S = {
  title: "Methodology",
  description: "How the Estonian National Forest Inventory (SMI) works, what changed in 2025 and how to read the results.",
  h1: "How the National Forest Inventory works",
  lead: "The Estonian National Forest Inventory (NFI, Estonian abbreviation SMI) is a sample-based survey: not all forest in Estonia is measured, only systematically placed sample plots. From these, national estimates are computed together with their error. The NFI has been carried out in Estonia since 1999.",
  collectedLink: "What is measured on site? See the page “What the NFI collects”.",
  h2Sample: "1. Sample: clusters and plots",
  sampleHtml: `<p>Plots are located along the sides of square <strong>clusters</strong> of 800 × 800 m. The clusters are placed systematically across Estonia, so that every land category is represented in the sample in proportion to its area.</p>
<ul>
<li><strong>Permanent clusters (AL)</strong> are re-measured every 5 years. They show how the same forest changes.</li>
<li><strong>Temporary clusters (AJ)</strong> are measured once. They increase the sample size.</li>
<li>About 180 permanent and 180 temporary clusters are measured per year (field manual 2023).</li>
<li>On a <strong>growing stock plot</strong> every tree is measured (radius 10 m on permanent plots, 7 m on temporary plots). On a <strong>site plot</strong> (radius about 20 m) the site and the stand are described.</li>
</ul>`,
  schematic: "The figure is schematic. Locations of permanent plots are not public.",
  tractAria: "Cluster layout: an 800 x 800 m square with plots on the sides every 200 m",
  tract: "cluster",
  legendStock: "growing stock plot (every 400 m)",
  legendSite: "site plot (intermediate points)",
  h2Flow: "2. From a tree to a national estimate",
  changedBadge: "Changed in 2025",
  steps: [
    { n: "1", name: "Sampling", lines: ["800 × 800 m clusters across Estonia", "Permanent clusters: re-measured every 5 years", "Temporary clusters: measured once"] },
    { n: "2", name: "Measurement", lines: ["Diameter at breast height of every tree", "Height of 2–4 sample trees", "Land use and stand description in the field"] },
    { n: "3", name: "Tree volume", lines: ["Height of other trees from a model", "Volume from a function of diameter and height"], changed: true },
    { n: "4", name: "Plot level", lines: ["Growing stock, increment, dead wood", "Multiple imputation for site plots"], changed: true },
    { n: "5", name: "Expansion", lines: ["One plot represents about 156.2 ha", "National estimate with its error"] },
    { n: "6", name: "Publication", lines: ["Annual estimate from five years of measurements", "Tables and time series every year"] },
  ],
  flowNote: "The annual estimate is based on roughly 28,000 plots, and one plot represents about 156.2 ha (NFI 2025 press presentation).",
  h2Five: "3. Each annual estimate rests on five years of measurements",
  fiveHtml: "<p>An annual estimate is given on the basis of the last five years of measurements (NFI 2025 presentation; University of Tartu 2023–24 report). If each year's estimate rests on the latest five years, neighbouring years share much of their measurements. The site does not state the exact calendar years of the measurement window.</p>",
  fiveAria: "Diagram: two consecutive estimates, each based on five measurement years; four of the five years are shared (illustration)",
  fiveCaption: "Illustration: when the window moves by one year, four of the five years are the same in both estimates. This is why the estimate changes smoothly from year to year, and why a small change is not necessarily a real change.",
  fiveYears: ["t−5", "t−4", "t−3", "t−2", "t−1", "t"],
  smi24: "Estimate, year t−1",
  smi25: "Estimate, year t",
  h2Changes: "4. What changed in 2025",
  changesIntroHtml: "In 2025 the Estonian Environment Agency adopted methods developed by the Institute of Mathematics and Statistics of the University of Tartu. <strong>All volume-based estimates changed</strong> (growing stock, growing stock per hectare, increment). The time series have been recomputed with the 2025 method, so they can differ from previously published numbers.",
  changesCols: ["What", "Before", "2025", "Effect"],
  changes: [
    { what: "Tree height model", before: "One model for the whole time series; inputs: tree species, height index H100, diameter, distance to the sea", after: "A new model for each year, fitted on 6 years of data (per the presentation); accounts for tree size relative to the plot mean", effect: "According to the University of Tartu report, the new model's height prediction error is 30% smaller than that of the current NFI model (RMSE 2.54 → 1.77 m) and its volume prediction error 24% smaller (RMSE 0.068 → 0.052 m³). The comparison is about the new model structure, not about the 6-year window." },
    { what: "Growing stock on site plots", before: "One model for the whole time series; inputs: dominant species, H100, age, distance to the sea", after: "Multiple imputation: for every plot the best-fitting growing stock is found 20 times, model fitted on 6 years of data", effect: "According to the 2024 report this helps to refine the growing stock per hectare estimate by 12–15% (the report's wording; the measure is not defined), and its error can be computed properly" },
    { what: "Volume of trees under 8 cm", before: "Previous estimation approach", after: "Updated methodology", effect: "More accurate volume of small trees" },
    { what: "Increment, mortality, net increment", before: "Previous model", after: "New method (model-based and multiple imputation)", effect: "More accurate estimate of carbon sequestration and growing stock change" },
  ],
  changesSources: "Sources: NFI 2025 press presentation; University of Tartu (Institute of Mathematics and Statistics) final report “Development of NFI and LULUCF data collection methodology” (v4, 19 Dec 2025); University of Tartu final report “Development of the NFI” (v2.0, 2024). Both reports are in Estonian.",
  h2Error: "5. How to read the error",
  errorHtml: `<p>NFI results are statistical estimates. Every estimate in the tables comes with a <strong>relative error ±%</strong>. The smaller the subset (for example one tree species in one county), the larger the error.</p>
<ul>
<li>Confidence limits for area-based variables are computed from the binomial distribution; for other variables mostly from the normal distribution.</li>
<li>Prediction errors of the models (for example of the height model) are not reflected in the error estimate.</li>
<li>This site shows the error as published by the Estonian Environment Agency and does not convert it into a confidence interval.</li>
</ul>`,
  errorCaveat: "Public sources do not make clear whether the relative error is a standard error or the half-width of a confidence interval, nor at which confidence level. A clarification has been requested from the Estonian Environment Agency.",
  errorSourceHtml: `Source (in Estonian): <a href="https://keskkonnaportaal.ee/et/statistiline-mets-20-aastat-statistilist-metsainventeerimist-eestis">“Statistiline mets: 20 aastat statistilist metsainventeerimist Eestis”</a> (“Statistical forest: 20 years of the National Forest Inventory in Estonia”).`,
  h2Mgmt: "6. Forest available and not available for wood supply",
  cats: [
    { name: "Commercial forest", text: "Managed under the Forest Act, with no significant additional restrictions." },
    { name: "Forest with management restrictions", text: "Felling is allowed, but other legislation (above all the Nature Conservation Act) sets significant restrictions." },
    { name: "Forest not available for wood supply", text: "Wood harvesting for economic purposes is prohibited (for example strict nature reserves and special management zones of protected areas)." },
  ],
  mgmtHtml: "<p><strong>Forest available for wood supply</strong> (FAWS; Estonian <em>majandatav mets</em>) = commercial forest + forest with management restrictions. <strong>Forest not available for wood supply</strong> (FNAWS; <em>mittemajandatav mets</em>) is defined as in the international forest reporting (FAO FRA, Forest Europe). The category is assigned from protection layers in order of priority (29 layers, table 4.1 of the results file); each forest area gets exactly one category.</p>",
  h2Use: "7. What the NFI is suited for",
  suitsTitle: "Suited for",
  suits: ["State and trends of forests in Estonia and its counties", "International reporting: FRA, Forest Europe, LULUCF, JFSQ", "Structure by tree species, age and availability for wood supply"],
  unsuitTitle: "Not suited for",
  unsuits: ["Describing a specific property or forest stand", "Precise estimates for very small subsets (the error is large)", "Interpreting small year-to-year changes without the error"],
};

export const methodology = { et, en };
