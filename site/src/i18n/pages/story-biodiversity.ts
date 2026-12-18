/**
 * Strings for the biodiversity-conditions story. Parameterised text takes a context `c`
 * of already-formatted numbers. Values ending in `Html` are trusted inline markup.
 */
interface Ctx {
  primArea: string; primShare: string; primErr: string; modShare: string;
  natArea: string; natShare: string; natErr: string;
  primRmk: string; primOther: string; modOther: string;
  nmRmk: string; nmOther: string; nmAll: string;
  oldFirstYear: number; oldFirst: string; oldLastYear: number; oldLast: string;
  dmgArea: string; dmgErr: string; dmgShare: string;
  storiesDeadwoodHref: string;
}

const et = {
  routeTitle: "Elurikkus",
  description: "Looduslikkus, majanduskategooria, vanad puistud ja kahjustused SMI 2025 andmetes: elupaiga tunnused, mitte liigid.",
  back: "← Kõik lood",
  badge: "Lugu · SMI 2025 tabelid 4, 5, 21 ja 31",
  h1: "Elurikkuse tingimused Eesti metsas",
  lead: "Mida statistiline metsainventuur elurikkuse kohta öelda saab: looduslikkus, kaitse, vanus ja kahjustused. Liike see ei mõõda.",
  tablesH: "Joonised tabelitena",
  refsH: "Kirjandus",
  nat: {
    primary: "Primaarne",
    natural_forest: "sh loodusmets",
    modified_natural: "Muudetud looduslik",
    semi_natural: "Pool-looduslik",
    plantation: "Istandus",
  } as Record<string, string>,
  rmk: "Riigimetskonnad (RMK)",
  other: "Teised valdajad",
  f1: {
    title: (share: string) => `Primaarset metsa on ${share}% metsamaast`,
    subtitle: "Metsamaa pindala looduslikkuse klassi järgi (FRA 2005), tuhat ha, Eesti 2025; vearibad = suhteline viga",
    unit: "tuhat ha",
    cols: ["Klass", "Tuhat ha", "%", "Suhteline viga ±%"],
    source: "SMI 2025 tabel 5",
    summary: "Valdav osa metsast on muudetud looduslik, primaarset on umbes viiendik.",
  },
  f2: {
    title: (ratio: string) => `Primaarsete metsade osakaal on riigimetskondade maal ${ratio} korda suurem`,
    subtitle: "Looduslikkuse klasside osakaal valdajarühma metsamaast, %, Eesti 2025",
    yLabel: "% metsamaast",
    cols: ["Klass", "RMK %", "Teised valdajad %"],
    source: "SMI 2025 tabel 5",
    summary: "Riigimetskondade metsamaal on primaarset metsa suhteliselt rohkem.",
  },
  f3: {
    title: (a: string, b: string) => `Mittemajandatavaid metsi on riigimetskondade maal ${a}%, teistel valdajatel ${b}%`,
    subtitle: "Metsamaa majanduskategooria järgi, % valdajarühma metsamaast, Eesti 2025",
    yLabel: "% metsamaast",
    cols: ["Majanduskategooria", "RMK %", "Teised valdajad %"],
    source: "SMI 2025 tabelid 4 ja 4.1",
    summary: "Mittemajandatavate metsade osakaal on riigimetskondade maal mitu korda suurem.",
  },
  f4: {
    title: (a: string, b: string) => `Üle 100-aastaste puistute pindala on kasvanud: ${a} → ${b} tuh ha`,
    subtitle: (y0: number, y1: number) => `Puistud, mille vanuseklass on vähemalt 101 aastat, tuhat ha, ${y0}–${y1}`,
    unit: "tuhat ha",
    cols: ["Aasta", "Tuhat ha"],
    source: "SMI aegrida (tabel 31, vanuseklassid 101…140 ja 141+, kõik puuliigid kokku)",
    summary: "Vanade puistute pindala on aegreas tõusnud.",
  },
  f5: {
    title: (v: string) => `Kahjustatud metsamaad on ${v} tuh ha`,
    subtitle: "Metsamaa, millel on SMI-s registreeritud kahjustus, enamuspuuliigi järgi, tuhat ha, Eesti 2025; vearibad = suhteline viga",
    unit: "tuhat ha",
    cols: ["Enamuspuuliik", "Tuhat ha", "% kahjustatud alast", "Suhteline viga ±%"],
    source: "SMI 2025 tabel 21",
    summary: "Kahjustatud ala on suurim männikutes, kaasikutes ja kuusikutes.",
  },
  steps: {
    s1: { heading: "SMI ei loe liike, vaid elupaiga tunnuseid", html: (c: Ctx) => `<p>Statistiline metsainventuur ei kaardista liike. See mõõdab metsa ehitust ja päritolu: kui looduslik, kui vana, kui kaitstud, kui palju surnud puitu. Need on elurikkuse <em>tingimused</em>, mitte elurikkus ise.</p>
<p>Esimene näitaja on looduslikkus (FRA 2005 klassid). Primaarset metsa on ${c.primArea} tuh ha ehk ${c.primShare}% metsamaast (suhteline viga ±${c.primErr}%). Muudetud looduslikku metsa on ${c.modShare}%.</p>` },
    s2: { heading: "Loodusmets on väike osa primaarsest", html: (c: Ctx) => `<p>Primaarsest metsast on loodusmetsa (ÜRO FRA aruandluse mõiste) ${c.natArea} tuh ha ehk ${c.natShare}% metsamaast, ja selle hinnangu suhteline viga on ±${c.natErr}%.</p>
<p>Tabeli märkuse järgi muutis Eesti loodusmetsa kontseptsiooni FRA 2015 ja ITTO definitsioonidega kooskõlla. Klasse ei tohi segada: „primaarne“ (FRA 2005) ja „loodusmets“ (FRA 2015) on erinevad määratlused.</p>` },
    s3: { heading: "Riigimetsas on primaarset metsa rohkem", html: (c: Ctx) => `<p>Riigimetskondade metsamaast on primaarne ${c.primRmk}%, teiste valdajate metsamaast ${c.primOther}%. Teiste valdajate puhul on enamik (${c.modOther}%) muudetud looduslik mets.</p>
<p>See on kirjeldus, mitte mõjuhinnang: valdajarühmad erinevad kasvukohtade ja ajaloo poolest.</p>` },
    s4: { heading: "Mittemajandatav mets: kaitse on ebaühtlaselt jaotunud", html: (c: Ctx) => `<p>Majanduskategooria tuleneb kaitsekihtide prioriteetsest loendist (tabel 4.1): reservaadid ja sihtkaitsevööndid on mittemajandatavad, piiranguvööndid majanduspiiranguga. Kategooriad ei kattu.</p>
<p>Riigimetskondade metsamaast on mittemajandatav ${c.nmRmk}%, teistel valdajatel ${c.nmOther}%. Kogu metsamaal on mittemajandatavat metsa ${c.nmAll}%.</p>` },
    s5: { heading: "Vanu puistuid on rohkem", html: (c: Ctx) => `<p>Vanade (üle 100-aastaste) puistute pindala on ${c.oldFirstYear}. aastal ${c.oldFirst} ja ${c.oldLastYear}. aastal ${c.oldLast} tuh ha. Vanad puistud on tavaliselt jämedate puude ja surnud puidu varu, aga selle seose näitamiseks tuleb SMI andmeid vanuse ja surnud puidu järgi ristata, mida tabelid praegu ei võimalda.</p>
<p>Vanus on puistu keskmine vanus enamuspuuliigi järgi, mitte üksikpuu vanus.</p>` },
    s6: { heading: "Kahjustused: mis on kahjustatud mets?", html: (c: Ctx) => `<p>Tabeli 21 järgi on kahjustusega metsamaad ${c.dmgArea} tuh ha (±${c.dmgErr}%), mis on ligikaudu ${c.dmgShare}% metsamaast.</p>
<p><strong>Ettevaatust.</strong> SMI välitööde juhendi (2023) järgi registreeritakse kahjustuse põhjustena näiteks tuli, torm, põud, sõralised, putukad ja juurepess, aga ka raie ja muu inimtegevus. Tabel 21 ei ütle, kui suur kahjustus peab olema. Ka ei ole kahjustus sama mis elurikkuse kadu: torm ja putukakahjustus loovad surnud puitu. Tabeli „kahjustatud mets“ täpset definitsiooni (läve) selle lehe allikad ei anna.</p>` },
    s7: { heading: "Mis jääb lugu piiridest välja", html: (c: Ctx) => `<p>Siin pole liike, populatsioone ega kaitsealuste liikide esinemist. Kõik näitajad on 2025. a ristlõiked, välja arvatud vanade puistute aegrida.</p>
<p>Surnud puidu kohta vaata lugu <a href="${c.storiesDeadwoodHref}">„Surnud puit Eesti metsas“</a>. Kirjanduse kokkuvõte: Stokland jt [<a href="#v-stokland2012">1</a>], Müller ja Bütler [<a href="#v-muller2010">2</a>].</p>` },
  },
};

type S = typeof et;

const en: S = {
  routeTitle: "Biodiversity",
  description: "Naturalness, management category, old stands and damage in the NFI 2025 data: habitat attributes, not species.",
  back: "← All stories",
  badge: "Story · NFI 2025 tables 4, 5, 21 and 31",
  h1: "Conditions for biodiversity in Estonian forests",
  lead: "What a national forest inventory can say about biodiversity: naturalness, protection, age and damage. It does not measure species.",
  tablesH: "Figures as tables",
  refsH: "References",
  nat: {
    primary: "Primary forest",
    natural_forest: "of which natural forest",
    modified_natural: "Modified natural forest",
    semi_natural: "Semi-natural forest",
    plantation: "Plantation forest",
  },
  rmk: "State Forest Management Centre (RMK)",
  other: "Other owners",
  f1: {
    title: (share) => `Primary forest makes up ${share}% of forest land`,
    subtitle: "Forest land area by naturalness class (FRA 2005), 1000 ha, Estonia 2025; error bars = relative error",
    unit: "1000 ha",
    cols: ["Class", "1000 ha", "%", "Relative error ±%"],
    source: "NFI 2025 table 5",
    summary: "Most of the forest is modified natural forest; about a fifth is primary forest.",
  },
  f2: {
    title: (ratio) => `The share of primary forest is ${ratio} times larger on RMK land`,
    subtitle: "Share of naturalness classes in the forest land of each owner group, %, Estonia 2025",
    yLabel: "% of forest land",
    cols: ["Class", "RMK %", "Other owners %"],
    source: "NFI 2025 table 5",
    summary: "RMK forest land has a relatively larger share of primary forest.",
  },
  f3: {
    title: (a, b) => `Forest not available for wood supply is ${a}% of RMK land and ${b}% of other owners' land`,
    subtitle: "Forest land by management category, % of the owner group's forest land, Estonia 2025",
    yLabel: "% of forest land",
    cols: ["Management category", "RMK %", "Other owners %"],
    source: "NFI 2025 tables 4 and 4.1",
    summary: "The share of forest not available for wood supply is several times larger on RMK land.",
  },
  f4: {
    title: (a, b) => `The area of stands older than 100 years has grown: ${a} → ${b} thousand ha`,
    subtitle: (y0, y1) => `Stands in age class 101 years or older, 1000 ha, ${y0}–${y1}`,
    unit: "1000 ha",
    cols: ["Year", "1000 ha"],
    source: "NFI time series (table 31, age classes 101…140 and 141+, all species combined)",
    summary: "The area of old stands has risen over the time series.",
  },
  f5: {
    title: (v) => `${v} thousand ha of forest land are damaged`,
    subtitle: "Forest land with damage recorded in the NFI, by dominant tree species, 1000 ha, Estonia 2025; error bars = relative error",
    unit: "1000 ha",
    cols: ["Dominant species", "1000 ha", "% of damaged area", "Relative error ±%"],
    source: "NFI 2025 table 21",
    summary: "The damaged area is largest in pine, birch and spruce stands.",
  },
  steps: {
    s1: { heading: "The NFI does not count species, it records habitat attributes", html: (c) => `<p>A national forest inventory does not map species. It measures the structure and origin of the forest: how natural, how old, how protected, how much dead wood. These are <em>conditions</em> for biodiversity, not biodiversity itself.</p>
<p>The first indicator is naturalness (FRA 2005 classes). Primary forest covers ${c.primArea} thousand ha, or ${c.primShare}% of forest land (relative error ±${c.primErr}%). Modified natural forest covers ${c.modShare}%.</p>` },
    s2: { heading: "Natural forest is a small part of primary forest", html: (c) => `<p>Of the primary forest, natural forest (a concept of UN FRA reporting) covers ${c.natArea} thousand ha, or ${c.natShare}% of forest land, and the relative error of this estimate is ±${c.natErr}%.</p>
<p>According to the table note, Estonia changed its natural forest concept to align with the FRA 2015 and ITTO definitions. The classes must not be mixed up: “primary” (FRA 2005) and “natural forest” (FRA 2015) are different definitions.</p>` },
    s3: { heading: "State forests have more primary forest", html: (c) => `<p>${c.primRmk}% of RMK forest land is primary forest, against ${c.primOther}% of the forest land of other owners. For other owners most of the forest (${c.modOther}%) is modified natural forest.</p>
<p>This is a description, not an impact assessment: the owner groups differ in their sites and history.</p>` },
    s4: { heading: "Forest not available for wood supply: protection is unevenly distributed", html: (c) => `<p>The management category follows from the prioritised list of protection layers (table 4.1): strict nature reserves and special management zones are not available for wood supply, limited management zones are management-restricted. The categories do not overlap.</p>
<p>${c.nmRmk}% of RMK forest land is not available for wood supply, against ${c.nmOther}% for other owners. Across all forest land the share is ${c.nmAll}%.</p>` },
    s5: { heading: "There are more old stands", html: (c) => `<p>The area of old stands (over 100 years) was ${c.oldFirst} thousand ha in ${c.oldFirstYear} and ${c.oldLast} thousand ha in ${c.oldLastYear}. Old stands are usually a store of thick trees and dead wood, but demonstrating that link requires cross-tabulating NFI data by age and dead wood, which the tables currently do not allow.</p>
<p>Age is the mean age of the stand by dominant tree species, not the age of individual trees.</p>` },
    s6: { heading: "Damage: what is damaged forest?", html: (c) => `<p>According to table 21, ${c.dmgArea} thousand ha of forest land have damage (±${c.dmgErr}%), roughly ${c.dmgShare}% of forest land.</p>
<p><strong>Caution.</strong> According to the NFI field manual (2023), recorded causes of damage include fire, storm, drought, ungulates, insects and root rot, but also felling and other human activity. Table 21 does not state how severe the damage must be. Damage is also not the same as loss of biodiversity: storm and insect damage create dead wood. The sources of this page do not give the exact definition (threshold) of “damaged forest” in the table.</p>` },
    s7: { heading: "What falls outside this story", html: (c) => `<p>There are no species, populations or occurrences of protected species here. All indicators are 2025 cross-sections, except the time series of old stands.</p>
<p>On dead wood, see the story <a href="${c.storiesDeadwoodHref}">“Dead wood in Estonian forests”</a>. Literature overview: Stokland et al. [<a href="#v-stokland2012">1</a>], Müller and Bütler [<a href="#v-muller2010">2</a>].</p>` },
  },
};

export type { Ctx as BiodiversityCtx };
export const storyBiodiversity = { et, en };
