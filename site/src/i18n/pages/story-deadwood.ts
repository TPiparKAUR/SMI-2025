/**
 * Strings for the dead wood story. Parameterised text takes a context `c` of
 * already-formatted numbers (strings) so the wording stays in this file.
 * Values ending in `Html` are trusted inline markup.
 */
interface Ctx {
  broken: string; standing: string; decayed: string; total: string;
  rmk: string; other: string; nmRmk: string; nmOther: string;
  spruceStanding: string; spruceBroken: string; pineStanding: string; pineBroken: string;
}

const et = {
  routeTitle: "Surnud puit",
  description: "Kui palju surnud puitu on Eesti metsamaal ja kuidas see jaguneb: SMI 2025 tabel 20 koos piirangutega.",
  back: "← Kõik lood",
  badge: "Lugu · SMI 2025 tabel 20",
  h1: "Surnud puit Eesti metsas",
  lead: "Kuivanud, murdunud ja lamapuud ning kõdupuit on metsa elurikkuse oluline tingimus. Siin on näha, kui palju seda SMI 2025 järgi on ja mida see arv ei tähenda.",
  tablesH: "Joonised tabelitena",
  refsH: "Kirjandus",
  refsNote: "Allikad on avatud ja kontrollitud 2026-12-18. Leheküljel on kasutatud ainult seda, mida kokkuvõte või avaleht kinnitas.",
  kinds: { standing_dead: "Kuivanud puud", broken_lying: "Murdunud, lamapuud", decayed: "Kõdupuit" } as Record<string, string>,
  f1: {
    title: (total: string) => `Surnud puitu on metsamaal keskmiselt ${total} m³/ha`,
    subtitle: "Kolm SMI surnud puidu kategooriat, m³ metsamaa hektari kohta, Eesti 2025",
    cols: ["Kategooria", "m³/ha", "Tuhat m³", "Päritolu"],
    originDirect: "SMI tabel 20 (otse)",
    originDerived: "tuletatud: tabel 20 ÷ metsamaa pindala",
    source: (area: string) => `SMI 2025 tabelid 5 ja 20; hektaritagavara = maht ÷ metsamaa pindala (${area} tuh ha)`,
    summary: "Murdunud ja lamapuud moodustavad suurima osa, seejärel kuivanud puud ja kõdupuit.",
  },
  f2: {
    title: "Riigimetsas on surnud puitu hektari kohta rohkem kui teiste valdajate metsades",
    subtitle: "m³ metsamaa hektari kohta, Eesti 2025, valdajarühma järgi",
    rmk: "Riigimetskonnad (RMK)",
    other: "Teised valdajad",
    cols: ["Kategooria", "RMK m³/ha", "Teised valdajad m³/ha"],
    source: "SMI 2025 tabelid 5 ja 20; hektaritagavara arvutatud valdajarühma metsamaa pindalaga",
    summary: "Kõigis kolmes kategoorias on riigimetskondade hektarikohane maht suurem.",
  },
  f3: {
    title: "Kuuske ja mändi on surnud puidus kõige rohkem",
    subtitle: "Surnud puidu maht puuliigiti, miljonit m³, Eesti 2025 (kõdupuit ei ole puuliigiti jaotatud)",
    standing: "Kuivanud",
    broken: "Murdunud ja lamapuud",
    cols: ["Puuliik", "Kuivanud, tuh m³", "Murdunud ja lamapuud, tuh m³"],
    source: "SMI 2025 tabel 20",
    summary: "Kuusk on mõlemas kategoorias suurim, mänd on kuivanud puudes teisel kohal.",
  },
  steps: {
    s1: { heading: "Surnud puit on metsa elupaik", html: (c: Ctx) => `<p>Surnud puit on paljudele seentele, putukatele, samblikele ja sammaldele elupaik ja toit. Stokland jt (2012) võtavad selle teema kokku raamatus <em>Biodiversity in Dead Wood</em> ning märgivad, et puitu asustavat liigirikkust ohustavad metsakadu, killustumine ja surnud puidu vähenemine majandatavates metsades [<a href="#v-stokland2012">1</a>].</p>
<p>SMI 2025 järgi on Eesti metsamaal murdunud ja lamapuitu ${c.broken} m³/ha, kuivanud seisvat puitu ${c.standing} m³/ha ja kõdupuitu ${c.decayed} m³/ha. Kolme kategooria summa on ${c.total} m³/ha. <strong>Summeerimine on meie eeldus:</strong> tabel 20 ei ütle, et kategooriad on omavahel välistavad.</p>` },
    s2: { heading: "Mida SMI surnud puiduna loeb", html: () => `<p>SMI välitööde juhendi (2023) järgi mõõdetakse kuivanud, murdunud ja lamapuud, mille läbimõõt rinnakõrgusel on vähemalt 4 cm ja millel on vähemalt küttepuidu väärtus. Kütteväärtuseta kõdupuit mõõdetakse siis, kui see on üle 15 cm jämedune ja vähemalt 1 m pikk.</p>
<p>Seega jäävad hõlmamata peened ja tugevalt lagunenud tükid. <strong>Number ei ole otse võrreldav</strong> uuringutega, mis mõõdavad kogu surnud puitu ilma sellise alampiirita. Veel tuleb kontrollida, kas 2025. a välitööde definitsioon on sama mis 2023. a juhendis.</p>` },
    s3: { heading: "Riigimetsas on hektari kohta rohkem", html: (c: Ctx) => `<p>Riigimetskondade metsamaal on kolme kategooria summa ${c.rmk} m³/ha, teiste valdajate metsamaal ${c.other} m³/ha.</p>
<p>Põhjust ei saa sellest tabelist välja lugeda. Riigimetskondade metsamaast on mittemajandatavad metsad ${c.nmRmk}%, teistel valdajatel ${c.nmOther}% (tabel 4), ja metsade vanuseline ning kasvukohatüüpide koosseis võib samuti erineda. Seetõttu ei ole vahe tõend majandamise mõjust.</p>
<p>Hektarikohased arvud on meie jagatis. Tabel 20 ei anna mahtudele suhtelist viga, seega ei saa me vigu edasi arvutada.</p>` },
    s4: { heading: "Okaspuid on rohkem kuivanud, lehtpuid lamapuuna", html: (c: Ctx) => `<p>Kuusk on kõige suurem nii kuivanud (${c.spruceStanding} mln m³) kui ka murdunud ja lamapuidu (${c.spruceBroken} mln m³) poolest. Mänd moodustab kuivanud puidu mahust ${c.pineStanding}% ja murdunud ning lamapuidu mahust ${c.pineBroken}%.</p>
<p>Üldine muster: mänd ja kuusk moodustavad suurema osa kuivanud puudest kui lamapuidust, lehtpuudel (kask, haab, sanglepp, hall lepp ja teised) on vastupidi. Tabel ei selgita põhjust (näiteks suremuse tüüpi või lagunemiskiirust).</p>` },
    s5: { heading: "Mis see tähendab elurikkusele?", html: (c: Ctx) => `<p>Müller ja Bütler (2010) kogusid 36 Euroopa metsade kriitilist väärtust. Boreaalsetes ja madalikumetsades jäävad need vahemikku 10–80 m³/ha, okasmetsades on kõige sagedasem väärtus 20–30 m³/ha [<a href="#v-muller2010">2</a>]. Need on elupaigalävendid, mitte eesmärgid, ja nad sõltuvad metsatüübist ning mõõtmismeetodist.</p>
<p>Meie ${c.total} m³/ha jääb samasse suurusjärku, aga <strong>võrdlust ei tohi teha</strong>: SMI mõõdab alampiiriga (vt eelmist sammu) ja läved on mõeldud kogu surnud puidule.</p>
<p>Kontekstiks: ICP Forests 1. taseme andmestikus oli riikide keskmine surnud puit 5,6–33,1 m³/ha ja kõigi riikide keskmine 15,8 m³/ha (mõõdetud 2006–2008) [<a href="#v-puletti2019">3</a>]. Läänetaiga elupaigatüübi *9010 100 Natura-prooviala uuringus Ida-Eestis oli lamapuitu umbes 41–44 m³/ha [<a href="#v-poldveer2025">4</a>]. Lahemaa rahvuspargi läänetaiga hindamisel ei olnud umbes 32%-l vanametsa klassist olulist hulka jämedat surnud puitu (lävi üle 5 m³/ha) [<a href="#v-lahemaa2018">5</a>]. Kõik need on teise meetodi ja valimiga tulemused, mitte SMI.</p>` },
    s6: { heading: "Mida see leht veel ei näita", html: () => `<p>Tabelis 20 on ainult 2025. aasta läbilõige. <strong>Suundumust ei saa sellest välja lugeda.</strong> Samuti puudub jaotus kasvukohatüübi, vanuseklassi või kaitsekategooria järgi. Need lisanduvad, kui vastavad SMI tabelid on lehel olemas.</p>
<p>Surnud puidu mahtude vea arvutuskäiku kasutatud allikad ei kirjelda, seetõttu ei tõlgenda leht tabelis esitatud viga täpsemalt.</p>` },
  },
};

type S = typeof et;

const en: S = {
  routeTitle: "Dead wood",
  description: "How much dead wood there is on Estonian forest land and how it is distributed: NFI 2025 table 20 with its limitations.",
  back: "← All stories",
  badge: "Story · NFI 2025 table 20",
  h1: "Dead wood in Estonian forests",
  lead: "Standing dead trees, broken and fallen trees and decayed wood are an important condition for forest biodiversity. This page shows how much of it there is according to NFI 2025, and what that number does not mean.",
  tablesH: "Figures as tables",
  refsH: "References",
  refsNote: "The sources were opened and checked on 2026-12-18. The page uses only what the abstract or landing page confirmed.",
  kinds: { standing_dead: "Standing dead trees", broken_lying: "Broken and fallen trees", decayed: "Decayed wood" },
  f1: {
    title: (total) => `Forest land holds on average ${total} m³/ha of dead wood`,
    subtitle: "The three NFI dead wood categories, m³ per hectare of forest land, Estonia 2025",
    cols: ["Category", "m³/ha", "1000 m³", "Origin"],
    originDirect: "NFI table 20 (direct)",
    originDerived: "derived: table 20 ÷ forest land area",
    source: (area) => `NFI 2025 tables 5 and 20; per-hectare volume = volume ÷ forest land area (${area} thousand ha)`,
    summary: "Broken and fallen trees make up the largest share, followed by standing dead trees and decayed wood.",
  },
  f2: {
    title: "State forests hold more dead wood per hectare than other owners' forests",
    subtitle: "m³ per hectare of forest land, Estonia 2025, by owner group",
    rmk: "State Forest Management Centre (RMK)",
    other: "Other owners",
    cols: ["Category", "RMK m³/ha", "Other owners m³/ha"],
    source: "NFI 2025 tables 5 and 20; per-hectare volume computed with the forest land area of the owner group",
    summary: "In all three categories the per-hectare volume is larger in RMK forests.",
  },
  f3: {
    title: "Spruce and pine account for the most dead wood",
    subtitle: "Volume of dead wood by tree species, million m³, Estonia 2025 (decayed wood is not split by species)",
    standing: "Standing dead",
    broken: "Broken and fallen",
    cols: ["Tree species", "Standing dead, 1000 m³", "Broken and fallen, 1000 m³"],
    source: "NFI 2025 table 20",
    summary: "Spruce is the largest in both categories; pine is second among standing dead trees.",
  },
  steps: {
    s1: { heading: "Dead wood is forest habitat", html: (c) => `<p>Dead wood is habitat and food for many fungi, insects, lichens and mosses. Stokland et al. (2012) summarise the topic in <em>Biodiversity in Dead Wood</em> and note that the species richness depending on wood is threatened by forest loss, fragmentation and the reduction of dead wood in managed forests [<a href="#v-stokland2012">1</a>].</p>
<p>According to NFI 2025, Estonian forest land holds ${c.broken} m³/ha of broken and fallen wood, ${c.standing} m³/ha of standing dead wood and ${c.decayed} m³/ha of decayed wood. The three categories add up to ${c.total} m³/ha. <strong>Adding them up is our assumption:</strong> table 20 does not state that the categories are mutually exclusive.</p>` },
    s2: { heading: "What the NFI counts as dead wood", html: () => `<p>According to the NFI field manual (2023), standing dead, broken and fallen trees are measured if their diameter at breast height is at least 4 cm and they have at least firewood value. Decayed wood without fuel value is measured if it is more than 15 cm thick and at least 1 m long.</p>
<p>Fine and strongly decomposed pieces are therefore not covered. <strong>The number is not directly comparable</strong> with studies that measure all dead wood without such a lower limit. It also remains to be checked whether the 2025 field definition is the same as in the 2023 manual.</p>` },
    s3: { heading: "State forests hold more per hectare", html: (c) => `<p>On RMK forest land the sum of the three categories is ${c.rmk} m³/ha; on forest land of other owners it is ${c.other} m³/ha.</p>
<p>The reason cannot be read from this table. Forests not available for wood supply make up ${c.nmRmk}% of RMK forest land and ${c.nmOther}% of other owners' forest land (table 4), and the age and site-type composition of the forests may differ too. The difference is therefore not evidence of an effect of management.</p>
<p>The per-hectare figures are our ratios. Table 20 gives no relative error for the volumes, so we cannot propagate errors.</p>` },
    s4: { heading: "Conifers more often standing dead, broadleaves as fallen wood", html: (c) => `<p>Spruce is the largest in both standing dead wood (${c.spruceStanding} million m³) and broken and fallen wood (${c.spruceBroken} million m³). Pine makes up ${c.pineStanding}% of the volume of standing dead wood and ${c.pineBroken}% of the volume of broken and fallen wood.</p>
<p>General pattern: pine and spruce make up a larger share of standing dead trees than of fallen wood, while for broadleaves (birch, aspen, black alder, grey alder and others) it is the opposite. The table does not explain the cause (for example the type of mortality or the rate of decay).</p>` },
    s5: { heading: "What does this mean for biodiversity?", html: (c) => `<p>Müller and Bütler (2010) compiled 36 critical values for European forests. In boreal and lowland forests they lie in the range 10–80 m³/ha, and in coniferous forests the most common value is 20–30 m³/ha [<a href="#v-muller2010">2</a>]. These are habitat thresholds, not targets, and they depend on forest type and measurement method.</p>
<p>Our ${c.total} m³/ha is of the same order of magnitude, but <strong>the comparison must not be made</strong>: the NFI measures with a lower limit (see the previous step) and the thresholds refer to all dead wood.</p>
<p>For context: in the ICP Forests level I dataset the national mean of dead wood was 5.6–33.1 m³/ha and the mean over all countries 15.8 m³/ha (measured 2006–2008) [<a href="#v-puletti2019">3</a>]. In a study of 100 Natura 2000 plots of the Western Taiga habitat type *9010 in eastern Estonia, lying dead wood was about 41–44 m³/ha [<a href="#v-poldveer2025">4</a>]. In an assessment of Western taiga in Lahemaa National Park, about 32% of the old-forest class had no significant amount of coarse dead wood (threshold above 5 m³/ha) [<a href="#v-lahemaa2018">5</a>]. All of these are results from a different method and sample, not from the NFI.</p>` },
    s6: { heading: "What this page does not show yet", html: () => `<p>Table 20 contains only a 2025 cross-section. <strong>No trend can be read from it.</strong> There is also no breakdown by site type, age class or protection category. These will be added when the corresponding NFI tables are on the site.</p>
<p>The sources used do not describe how the error of the dead wood volumes was calculated, so the page does not interpret the error given in the table any further.</p>` },
  },
};

export type { Ctx as DeadwoodCtx };
export const storyDeadwood = { et, en };
