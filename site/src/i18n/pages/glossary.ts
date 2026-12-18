/**
 * Strings for the glossary and FAQ page. Each term carries the term in the page language and
 * the counterpart in the other language. Values ending in `Html` contain trusted inline markup.
 * Definitions are limited to what the field manual 2023, the SMI 2025 presentation and the
 * published workbook support; anything else is marked as unverified.
 */
interface Term { id: string; term: string; alt: string; def: string }
interface Faq { q: string; a: string }

const et = {
  title: "Sõnastik ja KKK",
  description: "SMI mõisted eesti ja inglise keeles ning korduma kippuvad küsimused andmete kohta.",
  h1: "Sõnastik ja KKK",
  lead: "Mõisted, mida SMI tabelites ja sellel lehel kasutatakse, koos ingliskeelsete vastetega. Definitsioonid põhinevad välitööde juhendil 2023 ja SMI 2025 materjalidel; kus täpset definitsiooni avalikest allikatest ei selgu, on see märgitud.",
  h2Glossary: "Sõnastik",
  terms: [
    { id: "smi", term: "SMI (statistiline metsainventuur)", alt: "National Forest Inventory, NFI", def: "Valikuuring, kus metsa mõõdetakse süstemaatiliselt üle Eesti paigutatud proovitükkidel ja tulemused üldistatakse kogu riigile koos veaga. Eestis tehakse seda alates 1999. aastast." },
    { id: "trakt", term: "Trakt", alt: "tract", def: "800 × 800 m ruut, mille külgedel asuvad proovitükid. Traktid on kas alalised või ajutised." },
    { id: "proovitukk", term: "Proovitükk", alt: "sample plot", def: "Ringikujuline ala, kus tehakse mõõtmisi. Tüübid: tagavaraproovitükk, kasvukohaproovitükk ja hooaja raie proovitükk." },
    { id: "alaline", term: "Alaline trakt (AL)", alt: "permanent tract", def: "Mõõdetakse uuesti iga 5 aasta järel. Võimaldab hinnata muutust, juurdekasvu ja suremust." },
    { id: "ajutine", term: "Ajutine trakt (AJ)", alt: "temporary tract", def: "Mõõdetakse üks kord ja suurendab valimit." },
    { id: "kluppimine", term: "Kluppimine", alt: "callipering", def: "Puu rinnasdiameetri mõõtmine klupiga. SMI-s kluppitakse tagavaraproovitükil kõik puud alates 8 cm, väiksemaid osasektoris." },
    { id: "mudelpuu", term: "Mudelpuu", alt: "model tree", def: "Juhuslikult valitud puu, millelt mõõdetakse lisaks kõrgus ja võetakse puursüdamik. Nende põhjal arvutatakse kõrgus ja maht teistele puudele." },
    { id: "tagavara", term: "Tagavara", alt: "growing stock", def: "Kasvavate puude maht, tabelites mln m³ või m³/ha. Mahu täpne definitsioon (koorega või koorita, jämeduse alampiir) tuleb kontrollida Keskkonnaagentuuri metoodikast." },
    { id: "juurdekasv", term: "Juurdekasv, suremus, netojuurdekasv", alt: "increment, mortality, net increment", def: "Puude mahu muutus kordusmõõdetavatel proovitükkidel: juurdekasv on elus puude kasv, suremus on kadunud (surnud) puude maht, netojuurdekasv on nende vahe. Alates 2025. aastast arvutatakse mudelipõhiselt." },
    { id: "raie", term: "Raiemaht", alt: "felling volume, harvest volume", def: "Hinnang raiutud puude mahule, mis tehakse kändude diameetri põhjal. Raiete aegrida on aastatest 1999–2024, tagavara oma 1999–2025." },
    { id: "metsamaa", term: "Metsamaa", alt: "forest land", def: "Maakategooria, mille määratlus lähtub metsaseadusest (sh 0,5 ha piirmäär). FRA kriteeriumide järgi on tabelites eraldi rida „metsamaa FRA määratluse järgi“." },
    { id: "metsata", term: "Metsata metsamaa (MM)", alt: "unstocked forest land", def: "Metsamaa, millel puistut hetkel ei ole, näiteks lage raiesmik või uuenemata ala." },
    { id: "puistu", term: "Puistu", alt: "stand (stocked forest land)", def: "Puudega kaetud metsamaa. Tabelites on „metsamaa“ ja „puistud“ eraldi, sest metsamaa sisaldab ka metsata alasid." },
    { id: "maakategooria", term: "Maakategooria", alt: "land category", def: "Proovitüki liigitus (nt metsamaa, põõsastik, soo, põllumaa, asustusala). Määrab, kas metsa tunnuseid mõõdetakse." },
    { id: "majandatav", term: "Majandatav mets", alt: "forest available for wood supply, FAWS", def: "Mets, kus puidu varumine on lubatud. Lehe andmestikus on see majandusmetsa ja majanduspiiranguga metsa summa. Mittemajandatav mets on FNAWS." },
    { id: "kodupuit", term: "Kõdupuit", alt: "decayed wood", def: "Lagunev lamav või seisev puit. SMI mõõdab tagavaraproovitükil üle 15 cm jämedused vähemalt 1 m pikkused osad. Surnud puit tabelites = kuivanud jalalseisvad puud + murdunud ja lamapuud + kõdupuit." },
    { id: "taius", term: "Täius", alt: "relative stocking", def: "Puistu täius protsentides: kui tihe puistu on võrreldes normaalpuistuga (täpne arvutus tuleb kontrollida metoodikast). Tabelis 9 koos rinnaspindalaga (basal area, m²/ha)." },
    { id: "boniteet", term: "Boniteet", alt: "site index / site class", def: "Kasvukoha tootlikkuse klass; madalam number tähendab viljakamat kasvukohta (1A on kõrgeim)." },
    { id: "arenguklass", term: "Arenguklass", alt: "development class", def: "Puistu arengujärk: noorendik, latimets, keskealine, valmiv ja küps mets." },
    { id: "looduslikkus", term: "Looduslikkus", alt: "naturalness", def: "FRA 2005 klassid: primaarne, muudetud looduslik, pool-looduslik, istandus. Loodusmets on primaarse metsa osa." },
    { id: "hinnang", term: "Statistiline hinnang", alt: "statistical estimate", def: "Proovitükkidelt arvutatud väärtus, mis ei ole täpne arv. Igal hinnangul on viga; seetõttu võib väike muutus olla juhuslik." },
    { id: "viga", term: "Suhteline viga (±%)", alt: "relative error", def: "SMI tabelites avaldatud hinnangu täpsuse näitaja. Avalikest allikatest ei selgu, kas tegu on standardvea või usaldusvahemiku poollaiusega ega millise usaldusnivooga; ära muuda seda ise usaldusvahemikuks." },
    { id: "imputeerimine", term: "Mitmene imputeerimine", alt: "multiple imputation", def: "Meetod, mis täidab puuduva väärtuse (siin kasvukohaproovitüki tagavara) mudeli põhjal mitu korda (SMI 2025: 20 korda) ja ühendab tulemused. Võimaldab hinnata ka määramatust." },
    { id: "relaskoop", term: "Relaskoop", alt: "relascope", def: "Bitterlichi relaskoop on sihikuga vahend, millega valitakse mudelpuud ja hinnatakse rinnaspindala." },
    { id: "lulucf", term: "LULUCF", alt: "land use, land-use change and forestry", def: "Maakasutuse, maakasutuse muutuse ja metsanduse kasvuhoonegaaside aruandlus. SMI annab sinna maakasutuse muutuse ja metsa tunnused." },
    { id: "fra", term: "FRA", alt: "Global Forest Resources Assessment", def: "FAO ülemaailmne metsaressursside hindamine. SMI maakategooriate ja metsa määratlused on kooskõlas FRA kriteeriumidega." },
  ] as Term[],
  h2Faq: "Korduma kippuvad küsimused",
  faqMore: "Lisaks vaata metoodika lehe KKK-d (kas mets kahaneb, raie ja juurdekasv, erinevus varem avaldatust).",
  faq: [
    { q: "Mida SMI mõõdab ja mida mitte?", a: "SMI mõõdab proovitükkidel puid, puistu ja kasvukoha tunnuseid ning elurikkuse indikaatoreid. Ta ei loenda liike ega kaardista metsa: tulemus on hinnang riigile või maakonnale, mitte konkreetsele metsatükile. Vt <a href=\"__COLLECTED__\">Mida SMI kogub</a>." },
    { q: "Kas SMI tulemusi võib kasutada ühe kinnistu või metsaeraldise kohta?", a: "Ei. Valim on liiga väike ja väikeste osakogumite viga suur. Kinnistu kohta on <a href=\"https://keskkonnaportaal.ee/et/teemad/mets/metsainfo-hetkeseis\">metsainfo hetkeseis</a> ja metsaregister." },
    { q: "Miks üks proovitükk esindab 156,2 ha?", a: "Hinnang tugineb ligikaudu 28 000 proovitükile ja iga proovitükk kaalub kogu pindalast võrdse osa. Alaliste proovitükkide asukohad ei ole avalikud." },
    { q: "Miks on hinnang viie aasta mõõtmistest?", a: "Ühe aasta proovitükke oleks vähe. Seetõttu tugineb iga aasta hinnang viimase viie aasta mõõtmistele ja järjestikused aastad jagavad neli viiendikku andmetest. Seepärast on aegrida sujuv." },
    { q: "Miks 2025. aasta tagavara erineb varem avaldatust?", a: "2025. aastal uuendati kõrgusmudelit, kasvukohaproovitükkide tagavara arvutust (mitmene imputeerimine), alla 8 cm puude mahtu ning juurdekasvu ja suremuse arvutust. Muutuvad kõik mahtu näitavad hinnangud, ka aegrea varasemad aastad." },
    { q: "Kust saab allalaadimiseks andmed?", a: "Sellel lehel <a href=\"__DATA__\">Andmed</a> (CSV, JSON). Algfail on Keskkonnaportaalis. Andmete litsents on avaldaja poolt märkimata, seega viita allikale." },
    { q: "Kuidas viidata?", a: "Keskkonnaagentuur. Statistiline metsainventuur (SMI) 2025. Keskkonnaportaal. Täpne viide koos lehe versiooniga on <a href=\"__DATA__#allikas\">andmete lehel</a>." },
    { q: "Kellele küsimusi esitada?", a: "Metoodika ja andmete kohta Keskkonnaagentuuri metsaosakonnale. Selle lehe kontakt on andmete lehe staatuse blokis." },
  ] as Faq[],
};

type S = typeof et;

const en: S = {
  title: "Glossary and FAQ",
  description: "NFI terms in English and Estonian, and frequently asked questions about the data.",
  h1: "Glossary and FAQ",
  lead: "Terms used in the NFI tables and on this site, with Estonian equivalents. Definitions are based on the 2023 field manual and the NFI 2025 materials; where the public sources do not give a precise definition, this is stated.",
  h2Glossary: "Glossary",
  terms: [
    { id: "smi", term: "National Forest Inventory, NFI", alt: "SMI, statistiline metsainventuur", def: "A sample survey in which forest is measured on plots placed systematically across Estonia and results are generalised to the whole country with an error estimate. Carried out in Estonia since 1999." },
    { id: "trakt", term: "Tract", alt: "trakt", def: "An 800 × 800 m square with sample plots along its sides. Tracts are either permanent or temporary." },
    { id: "proovitukk", term: "Sample plot", alt: "proovitükk", def: "A circular area where measurements are made. Types: growing-stock plot, site plot and felling-season plot." },
    { id: "alaline", term: "Permanent tract (AL)", alt: "alaline trakt", def: "Remeasured every 5 years. Allows change, increment and mortality to be estimated." },
    { id: "ajutine", term: "Temporary tract (AJ)", alt: "ajutine trakt", def: "Measured once; it enlarges the sample." },
    { id: "kluppimine", term: "Callipering", alt: "kluppimine", def: "Measuring tree diameter at breast height with a calliper. On a growing-stock plot all trees from 8 cm are callipered; thinner trees in a sector only." },
    { id: "mudelpuu", term: "Model tree", alt: "mudelpuu", def: "A randomly selected tree on which height is measured and an increment core is taken. Height and volume of the other trees are computed from these." },
    { id: "tagavara", term: "Growing stock", alt: "tagavara", def: "Volume of living trees, in the tables million m³ or m³/ha. The exact volume definition (with or without bark, minimum diameter) should be checked in the Environment Agency's methodology." },
    { id: "juurdekasv", term: "Increment, mortality, net increment", alt: "juurdekasv, suremus, netojuurdekasv", def: "Change in tree volume on remeasured plots: increment is growth of living trees, mortality is the volume of trees that died, net increment is the difference. Model-based from 2025." },
    { id: "raie", term: "Felling volume (harvest volume)", alt: "raiemaht", def: "Estimate of the volume of felled trees, based on stump diameters. The felling series covers 1999–2024, growing stock 1999–2025." },
    { id: "metsamaa", term: "Forest land", alt: "metsamaa", def: "A land category defined on the basis of the Forest Act (including a 0.5 ha threshold). The tables also have a separate “forest land by FRA definition” row." },
    { id: "metsata", term: "Unstocked forest land (MM)", alt: "metsata metsamaa", def: "Forest land currently without a stand, for example a clear-cut or an area not yet regenerated." },
    { id: "puistu", term: "Stand (stocked forest land)", alt: "puistu", def: "Forest land covered with trees. The tables list “forest land” and “stands” separately because forest land also includes unstocked areas." },
    { id: "maakategooria", term: "Land category", alt: "maakategooria", def: "Classification of a plot (e.g. forest land, shrubland, mire, agricultural land, settlement). Decides whether forest variables are recorded." },
    { id: "majandatav", term: "Forest available for wood supply, FAWS", alt: "majandatav mets", def: "Forest where wood supply is permitted. In this site's datasets it is commercial plus restricted forest. Forest not available for wood supply (FNAWS) is non-managed forest (mittemajandatav mets)." },
    { id: "kodupuit", term: "Decayed wood", alt: "kõdupuit", def: "Decaying fallen or standing wood. On the growing-stock plot NFI measures parts over 15 cm thick and at least 1 m long. Dead wood in the tables = dry standing trees + broken and downed trees + decayed wood." },
    { id: "taius", term: "Relative stocking", alt: "täius", def: "Stand density in percent: how dense the stand is compared with a normal stand (check the exact calculation in the methodology). Table 9 gives it with basal area (m²/ha)." },
    { id: "boniteet", term: "Site index / site class", alt: "boniteet", def: "Productivity class of the site; a lower number means a more fertile site (1A is highest)." },
    { id: "arenguklass", term: "Development class", alt: "arenguklass", def: "Stage of stand development: young stand, pole stand, middle-aged, maturing and mature stand." },
    { id: "looduslikkus", term: "Naturalness", alt: "looduslikkus", def: "FRA 2005 classes: primary, modified natural, semi-natural, plantation. Natural forest (loodusmets) is a subset of primary forest." },
    { id: "hinnang", term: "Statistical estimate", alt: "statistiline hinnang", def: "A value computed from sample plots; it is not an exact number. Every estimate has an error, so a small change may be random." },
    { id: "viga", term: "Relative error (±%)", alt: "suhteline viga", def: "The accuracy measure published in the NFI tables. The public sources do not say whether it is a standard error or a confidence-interval half-width, nor at what confidence level; do not convert it into a confidence interval yourself." },
    { id: "imputeerimine", term: "Multiple imputation", alt: "mitmene imputeerimine", def: "A method that fills a missing value (here the growing stock of a site plot) from a model several times (NFI 2025: 20 times) and combines the results. It also allows uncertainty to be estimated." },
    { id: "relaskoop", term: "Relascope", alt: "relaskoop", def: "The Bitterlich relascope is a sighting device used to select model trees and to estimate basal area." },
    { id: "lulucf", term: "LULUCF", alt: "maakasutus, maakasutuse muutus ja metsandus", def: "Greenhouse gas reporting for land use, land-use change and forestry. NFI supplies land-use change and forest variables to it." },
    { id: "fra", term: "FRA", alt: "ülemaailmne metsaressursside hindamine", def: "FAO's Global Forest Resources Assessment. NFI land-category and forest definitions are aligned with FRA criteria." },
  ],
  h2Faq: "Frequently asked questions",
  faqMore: "See also the FAQ on the methodology page (is the forest shrinking, felling and increment, differences from earlier publications).",
  faq: [
    { q: "What does the NFI measure and what not?", a: "On plots the NFI measures trees, stand and site variables and biodiversity indicators. It does not count species or map the forest: the result is an estimate for the country or a county, not for a particular forest patch. See <a href=\"__COLLECTED__\">What the NFI collects</a>." },
    { q: "Can NFI results be used for a single property or forest compartment?", a: "No. The sample is too small and the error for small subpopulations is large. For a property, see the <a href=\"https://keskkonnaportaal.ee/et/teemad/mets/metsainfo-hetkeseis\">current forest information</a> (in Estonian) and the forest register." },
    { q: "Why does one plot represent 156.2 ha?", a: "An estimate rests on about 28,000 plots and each plot carries an equal share of the total area. Locations of permanent plots are not public." },
    { q: "Why is the estimate based on five years of measurements?", a: "One year of plots would be too few. Each year's estimate therefore uses the last five years of measurements, and consecutive years share four fifths of the data. This is why the series is smooth." },
    { q: "Why does growing stock for 2025 differ from earlier publications?", a: "In 2025 the height model, the site-plot stock calculation (multiple imputation), the volume of trees under 8 cm and the increment and mortality calculation were updated. All volume estimates change, including earlier years of the series." },
    { q: "Where can I download the data?", a: "On the <a href=\"__DATA__\">Data</a> page (CSV, JSON). The original workbook is on the Environmental Portal (in Estonian). The publisher has not stated a data licence, so cite the source." },
    { q: "How do I cite?", a: "Estonian Environment Agency (Keskkonnaagentuur). National Forest Inventory (SMI) 2025. Environmental Portal. The full citation with the site version is on the <a href=\"__DATA__#allikas\">data page</a>." },
    { q: "Whom do I ask?", a: "For methodology and data, the Forestry Department of the Environment Agency. The contact for this site is in the status block on the data page." },
  ],
};

export const glossary = { et, en };
