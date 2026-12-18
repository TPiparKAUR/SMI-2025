/**
 * Strings for the "what SMI collects" page. Values ending in `Html` contain trusted inline markup.
 * Sources: field manual 2023 (SMI_valitoode_juhend_2023), SMI 2025 presentation,
 * "Statistiline mets: 20 aastat statistilist metsainventeerimist Eestis" (Keskkonnaagentuur, 2021).
 */
interface Row { what: string; detail: string }
interface Group { id: string; title: string; intro: string; rows: Row[] }
interface PlotType { type: string; radius: string; purpose: string }

const et = {
  title: "Mida SMI kogub",
  description: "Milliseid andmeid statistiline metsainventuur välitöödel kogub: proovitüki tüübid, puude, puistu ja kasvukoha tunnused ning bioloogilise mitmekesisuse indikaatorid.",
  h1: "Mida SMI kogub",
  lead: "SMI töötajad käivad igal aastal läbi umbes 360 trakti ja mõõdavad ning kirjeldavad seal metsa ühtse välitööde juhendi järgi. Siin on kokkuvõte sellest, mida kohapeal registreeritakse ja milleks.",
  h2Plots: "Proovitükkide tüübid",
  plotsIntroHtml: "<p>Mõõtmised tehakse ringikujulistel proovitükkidel, mis asuvad 800 × 800 m traktide külgedel. Trakti ülesehitust selgitab <a href=\"__METHOD__\">metoodika leht</a>. Juhend eristab kolme proovitüki tüüpi:</p>",
  plotCols: ["Tüüp", "Raadius", "Mida seal tehakse"],
  plotTypes: [
    { type: "1 · tagavaraproovitükk (400 m punkt)", radius: "10 m alalisel, 7 m ajutisel trakti", purpose: "Puude kluppimine (diameetri mõõtmine), lisaks kõik kasvukohaproovitüki mõõtmised." },
    { type: "2 · kasvukohaproovitükk (200 m punkt)", radius: "ligikaudu 20 m", purpose: "Maakategooria, kasvukoha, puistu ja elurikkuse tunnuste hindamine. Puid ei kluppita." },
    { type: "4 · hooaja raie proovitükk", radius: "10 m", purpose: "Eelmisel raiehooajal raiutud puude kändude kluppimine." },
  ] as PlotType[],
  plotsNoteHtml: "Subjektiivsemaid hinnanguid (koosseis, kasvukohatüüp, kahjustused, raie liik, bioloogilise mitmekesisuse indikaatorid) tehakse mõlemal juhul umbes 20 m raadiuses. Alla 8 cm jämedused puud kluppitakse ainult osal ringist: alalisel proovitükil 5 m raadiusega 90° sektoris, ajutisel sisemises väiksemas ringis. Alaliste proovitükkide asukohad ei ole avalikud.",
  h2Vars: "Mõõdetavad ja hinnatavad tunnused",
  varsIntro: "Allolev loetelu on lühike ülevaade välitööde juhendi 2023 põhjal, mitte täielik tunnuskoodide nimekiri. Täpsed koodid ja reeglid on juhendis.",
  groups: [
    {
      id: "ala", title: "Ala üldandmed", intro: "Iga proovitükk liigitatakse maakategooriasse, mis määrab, kas seal mõõdetakse metsa tunnuseid.",
      rows: [
        { what: "Maakategooria ja endine maakategooria", detail: "Metsamaa, metsata metsamaa, põõsastik, loodusliku rohumaa ja muud kategooriad. Endine kategooria võimaldab hinnata maakasutuse muutust." },
        { what: "Natura 2000 elupaigatüüp", detail: "Registreeritakse, kui proovitükk jääb elupaigatüübile." },
        { what: "Metsa vastavus metsaseadusele", detail: "Sh 0,5 ha piirmäär metsamaa määramisel." },
      ],
    },
    {
      id: "puistu", title: "Puistu kirjeldus", intro: "Hinnatakse kasvukohaproovitükil ja tagavaraproovitükil umbes 20 m raadiuses.",
      rows: [
        { what: "Enamuspuuliik ja puistu koosseis", detail: "Puuliigid koosseisuvalemina." },
        { what: "Arenguklass, vanus, kõrgus, diameeter", detail: "Keskmine vanus, keskmine kõrgus ja diameeter, rinnaspindalade summa." },
        { what: "Liitus, rinded, järelkasv, alusmets", detail: "Puistu struktuur, teine rinne ja uuenemine." },
        { what: "Kahjustused", detail: "Kahjustuse liik ja aste, sh metsamulla kahjustus roobastest (sügavamad kui 30 cm)." },
        { what: "Kultuurpuistu, looduslikkus, olmesurve", detail: "Majandamise ja loodusliku arengu tunnused." },
      ],
    },
    {
      id: "puud", title: "Puud", intro: "Tagavaraproovitükil klupitakse iga puu.",
      rows: [
        { what: "Puuliik ja rinnasdiameeter (D1,3, mm)", detail: "Täisproovitükil kõik puud alates 8 cm, väiksemad osasektoris. Alalistel proovitükkidel registreeritakse puu asukoht (asimuut ja kaugus), et sama puud saaks viie aasta pärast uuesti mõõta." },
        { what: "Seisukord", detail: "Kuivanud jalalseisev puu, murdunud või lamapuu, raiehooajal raiutud puu." },
        { what: "Kõdupuit ja tüükad", detail: "Üle 15 cm jämedused vähemalt 1 m pikkused kõdupuidu osad ning tüükapuit mõõdetakse tagavaraproovitükil." },
        { what: "Kännud", detail: "Raiutud puude kännud alates 8 cm, mõõdetuna juurekaelalt. Neist hinnatakse raiemaht." },
      ],
    },
    {
      id: "mudel", title: "Mudelpuud", intro: "Kõiki puid ei mõõdeta kõrguse järgi. Iga proovitüki kohta valitakse tavaliselt 2–4 mudelpuud.",
      rows: [
        { what: "Valik", detail: "Bitterlichi relaskoobiga, iga n-s puu, nii et valik on juhuslik." },
        { what: "Mõõtmised", detail: "Kõrgus, võra alguse kõrgus, juurekaela läbimõõt ja rinnasläbimõõt, kasvuklass, kahjustus." },
        { what: "Puursüdamik", detail: "Puursüdamikust loetakse aastarõngad vanuse ja juurdekasvu määramiseks (üldjuhul puudel, mille D on üle 4 cm)." },
      ],
    },
    {
      id: "kasvukoht", title: "Kasvukoht", intro: "Mullastiku ja niiskuse tunnused.",
      rows: [
        { what: "Kasvukohatüüp, kuivendus, boniteediklass", detail: "Kasvukohatüübi ja kuivenduse hinnang ning puistu boniteet." },
        { what: "Organogeense horisondi paksus, mullatüüp", detail: "Vajalik turvasmuldade ja kasvuhoonegaaside aruandluse jaoks." },
      ],
    },
    {
      id: "elurikkus", title: "Bioloogilise mitmekesisuse indikaatorid", intro: "Registreeritakse maakategooria M ja MM puhul kõigil proovitükkidel, alates 2019. aastast ka ajutistel.",
      rows: [
        { what: "Indikaatorliigid ja -tunnused", detail: "Näiteks suured juurekettad (tuuleheide), bioloogiliselt vanad ja laasumata puud, kuni kolm liiki/tunnust proovitüki kohta." },
        { what: "Maastikulised mõõtmed, naabermaakategooria", detail: "Ümbritsev valdav mitte-mets ja maastiku tunnused." },
        { what: "Värsked ja vanad kännud, valitud liikide kattuvus", detail: "Näiteks vaarika kattuvus." },
      ],
    },
  ] as Group[],
  h2Use: "Millised näitajad nendest tekivad",
  useHtml: `<ul>
<li><strong>Pindala</strong> maakategooriate ja metsa tunnuste kaupa: proovitükkide osakaal korrutatakse maakonna pindalaga.</li>
<li><strong>Tagavara</strong>: puu maht tuletatakse diameetrist ja kõrgusest mudeli abil, kasvukohaproovitükkidel mitmese imputeerimisega (uus 2025. aastal).</li>
<li><strong>Juurdekasv ja suremus</strong>: alaliste proovitükkide kordusmõõtmisest (5 aasta tagune ja praegune mõõtmine).</li>
<li><strong>Raiemaht</strong>: kändude diameetrist.</li>
<li><strong>Maakasutuse muutus</strong> (LULUCF): endise ja praeguse maakategooria võrdlusest.</li>
<li><strong>Elurikkuse tingimused</strong>: indikaatortunnuste esinemine, kuid mitte liikide kaupa loendus.</li>
</ul>
<p>Kuidas need arvutatakse ja mis 2025. aastal muutus, on <a href="__METHOD__">metoodika lehel</a>.</p>`,
  h2Sources: "Allikad",
  sourcesHtml: (links: { manual: string; twenty: string; dev: string; portal: string; yearbooks: string }) => `<ul>
<li><a href="${links.manual}">SMI välitööde juhend 2023</a> (PDF, Keskkonnaagentuur): proovitüki tüübid, tunnuskoodid, mõõtmisreeglid.</li>
<li><a href="${links.twenty}">Statistiline mets: 20 aastat statistilist metsainventeerimist Eestis</a> (Keskkonnaagentuur, 2021): SMI ajalugu ja metoodika.</li>
<li><a href="${links.dev}">SMI arendusprojekt 2023–24</a> (Keskkonnaportaal): maakasutuse muutuse maatriks ja kasvukohaproovitükkide kasutamine.</li>
<li><a href="${links.portal}">Metsastatistika, sh SMI</a> ja <a href="${links.yearbooks}">Eesti metsa aastaraamatud</a>.</li>
</ul>`,
  caveat: "Juhend on aastast 2023. 2024. ja 2025. aasta välitööde juhendis tehtud muudatusi ei ole siin kontrollitud; vajaduse korral küsi kehtivat versiooni Keskkonnaagentuurilt.",
};

type S = typeof et;

const en: S = {
  title: "What the NFI collects",
  description: "What the Estonian National Forest Inventory (SMI) records in the field: plot types, tree, stand and site variables, and biodiversity indicators.",
  h1: "What the NFI collects",
  lead: "Every year, SMI field crews visit about 360 tracts and measure and describe the forest according to one field manual. This page summarises what is recorded on site and what it is used for.",
  h2Plots: "Plot types",
  plotsIntroHtml: "<p>Measurements are taken on circular plots along the sides of 800 × 800 m tracts. The tract layout is explained on the <a href=\"__METHOD__\">methodology page</a>. The manual distinguishes three plot types:</p>",
  plotCols: ["Type", "Radius", "What is done there"],
  plotTypes: [
    { type: "1 · growing-stock plot (400 m point)", radius: "10 m on permanent, 7 m on temporary tracts", purpose: "Tree callipering (diameter measurement), plus everything measured on a site plot." },
    { type: "2 · site plot (200 m point)", radius: "about 20 m", purpose: "Assessment of land category, site, stand and biodiversity variables. Trees are not callipered." },
    { type: "4 · felling-season plot", radius: "10 m", purpose: "Callipering of stumps of trees felled in the previous felling season." },
  ],
  plotsNoteHtml: "More subjective assessments (composition, site type, damage, felling type, biodiversity indicators) use a radius of about 20 m in both cases. Trees thinner than 8 cm are callipered on part of the circle only: a 90° sector of 5 m radius on permanent plots, a smaller inner circle on temporary plots. Locations of permanent plots are not public.",
  h2Vars: "Variables measured and assessed",
  varsIntro: "The list below is a short overview based on the 2023 field manual, not the full list of variable codes. Exact codes and rules are in the manual (in Estonian).",
  groups: [
    {
      id: "ala", title: "General plot data", intro: "Each plot is assigned to a land category, which decides whether forest variables are recorded.",
      rows: [
        { what: "Land category and former land category", detail: "Forest land, forest land without forest, shrubland, natural grassland and other categories. The former category allows land-use change to be estimated." },
        { what: "Natura 2000 habitat type", detail: "Recorded when the plot lies within a habitat type." },
        { what: "Conformity with the Forest Act", detail: "Including the 0.5 ha threshold for defining forest land." },
      ],
    },
    {
      id: "puistu", title: "Stand description", intro: "Assessed on site plots and growing-stock plots within about 20 m.",
      rows: [
        { what: "Dominant species and stand composition", detail: "Tree species as a composition formula." },
        { what: "Development class, age, height, diameter", detail: "Mean age, mean height and diameter, basal area sum." },
        { what: "Canopy closure, layers, regeneration, understorey", detail: "Stand structure, second layer and renewal." },
        { what: "Damage", detail: "Type and degree of damage, including forest soil damage from ruts deeper than 30 cm." },
        { what: "Plantation, naturalness, recreation pressure", detail: "Indicators of management and natural development." },
      ],
    },
    {
      id: "puud", title: "Trees", intro: "Every tree on a growing-stock plot is callipered.",
      rows: [
        { what: "Species and diameter at breast height (D1.3, mm)", detail: "Full plot: all trees from 8 cm; thinner trees in a sector only. On permanent plots the position of each tree (azimuth and distance) is recorded so it can be remeasured after five years." },
        { what: "Condition", detail: "Standing dead tree, broken or fallen tree, tree felled in the felling season." },
        { what: "Decayed wood and stumps", detail: "Decayed wood over 15 cm thick and at least 1 m long, and stump wood, are measured on the growing-stock plot." },
        { what: "Stumps", detail: "Stumps of felled trees from 8 cm, measured at the root collar. Felling volume is estimated from them." },
      ],
    },
    {
      id: "mudel", title: "Model trees", intro: "Not every tree has its height measured. Usually 2–4 model trees are chosen per plot.",
      rows: [
        { what: "Selection", detail: "With a Bitterlich relascope, every n-th tree, so that the choice is random." },
        { what: "Measurements", detail: "Height, crown base height, root-collar and breast-height diameter, growth class, damage." },
        { what: "Increment core", detail: "Annual rings are counted from an increment core to determine age and increment (generally for trees with D over 4 cm)." },
      ],
    },
    {
      id: "kasvukoht", title: "Site", intro: "Soil and moisture variables.",
      rows: [
        { what: "Site type, drainage, site class", detail: "Assessment of site type and drainage, and stand site class." },
        { what: "Organic horizon thickness, soil type", detail: "Needed for peat soils and greenhouse gas reporting." },
      ],
    },
    {
      id: "elurikkus", title: "Biodiversity indicators", intro: "Recorded on all plots for land categories M and MM; since 2019 also on temporary plots.",
      rows: [
        { what: "Indicator species and features", detail: "For example large root plates (wind throw), biologically old and open-grown trees, up to three per plot." },
        { what: "Landscape dimensions, neighbouring land category", detail: "Dominant surrounding non-forest and landscape features." },
        { what: "Fresh and old stumps, cover of selected species", detail: "For example cover of raspberry." },
      ],
    },
  ],
  h2Use: "What indicators come from these data",
  useHtml: `<ul>
<li><strong>Area</strong> by land category and forest variables: the share of plots multiplied by the county area.</li>
<li><strong>Growing stock</strong>: tree volume is derived from diameter and height with a model; on site plots with multiple imputation (new in 2025).</li>
<li><strong>Increment and mortality</strong>: from remeasurement of permanent plots (the measurement five years ago and the current one).</li>
<li><strong>Felling volume</strong>: from stump diameters.</li>
<li><strong>Land-use change</strong> (LULUCF): from comparing the former and current land category.</li>
<li><strong>Conditions for biodiversity</strong>: occurrence of indicator features, not a species-by-species count.</li>
</ul>
<p>How these are computed and what changed in 2025 is on the <a href="__METHOD__">methodology page</a>.</p>`,
  h2Sources: "Sources",
  sourcesHtml: (links: { manual: string; twenty: string; dev: string; portal: string; yearbooks: string }) => `<ul>
<li><a href="${links.manual}">SMI field manual 2023</a> (PDF, Estonian Environment Agency, in Estonian): plot types, variable codes, measurement rules.</li>
<li><a href="${links.twenty}">Statistiline mets: 20 years of statistical forest inventory in Estonia</a> (Environment Agency, 2021, in Estonian): history and methodology.</li>
<li><a href="${links.dev}">SMI development project 2023–24</a> (Environmental Portal, in Estonian): land-use change matrix and use of site plots.</li>
<li><a href="${links.portal}">Forest statistics incl. SMI</a> and <a href="${links.yearbooks}">Estonian forest yearbooks</a> (in Estonian).</li>
</ul>`,
  caveat: "The manual is from 2023. Changes made to the field manual in 2024 and 2025 have not been checked here; ask the Environment Agency for the current version where needed.",
};

export const collected = { et, en };
