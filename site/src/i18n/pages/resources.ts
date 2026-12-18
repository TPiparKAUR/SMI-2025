/**
 * Strings for the sources, metadata and further-reading page. Every external URL here was opened
 * and read on 2026-12-18 (see the PR description); the video could not be checked.
 */
interface Link { title: string; url: string; note: string }
interface Section { id: string; title: string; intro: string; links: Link[] }

const P = "https://keskkonnaportaal.ee";

const et = {
  title: "Allikad, metaandmed ja lisalugemist",
  description: "SMI ametlikud allikad, metaandmete ja dokumentatsiooni asukohad, tutvustav video ning Loodusveebi artiklid.",
  h1: "Allikad, metaandmed ja lisalugemist",
  lead: "Kust leida SMI algandmed, metoodika ja selgitused. Lingid on kontrollitud lehe koostamisel; Keskkonnaportaal on eestikeelne.",
  h2Video: "Tutvustav video",
  videoNote: "Video laaditakse alles pärast nupule vajutamist, et leht ei saadaks külastaja andmeid YouTube’ile enne seda. Videot ei ole selle lehe koostamisel automaatselt kontrollitud; pealkiri ja sisu tuleb vaadata YouTube’is.",
  videoButton: "Esita video (laadib YouTube’ist)",
  videoTitle: "SMI tutvustav video",
  videoFallback: "Ava YouTube’is",
  videoCaption: "SMI tutvustav video (YouTube).",
  h2Meta: "Metaandmed ja litsents",
  metaIntroHtml: "<p>Keskkonnaportaali SMI lehel ei ole eraldi metaandmekirjet (ISO 19115 või INSPIRE) ega andmete litsentsi märget. Ka INSPIRE geoportaali kirjet ei õnnestunud kontrollida. Kuni Keskkonnaagentuur seda ei kinnita, käsitle SMI andmeid kui avaldatud tulemusi, mille litsents on määramata, ja viita allikale. Küsimused: Keskkonnaagentuuri metsaosakond.</p>",
  sections: [
    {
      id: "andmed", title: "Andmed ja tulemused",
      intro: "Keskkonnaportaali SMI leht („Metsastatistika, sh SMI“) koondab tulemusfailid ja ettekanded.",
      links: [
        { title: "Metsastatistika, sh SMI", url: `${P}/et/teemad/mets/metsastatistika-sh-smi`, note: "Tulemused (xlsx, pdf) ja ettekanded 2023–2025, välitööde juhend." },
        { title: "SMI 2025 tulemused (xlsx)", url: `${P}/sites/default/files/Teemad/Mets/SMI%20tulemused%202025/SMI%202025%20tulemused.xlsx`, note: "Selle lehe andmestike algfail." },
        { title: "SMI 2025 ettekanne (pdf)", url: `${P}/sites/default/files/Teemad/Mets/SMI%20tulemused%202025/SMI%202025%20ettekanne.pdf`, note: "Pressikonverentsi slaidid." },
        { title: "Eesti metsa aastaraamatud", url: `${P}/et/metsa-aastaraamatud`, note: "SMI tulemuste põhjalikum käsitlus." },
        { title: "Avaandmete failihoidla", url: "https://avaandmed.keskkonnaportaal.ee/dhs/Active", note: "Lehel ei ole öeldud, kas SMI andmed on seal; kontrolli enne kasutamist." },
      ],
    },
    {
      id: "metoodika", title: "Metoodika ja dokumentatsioon",
      intro: "Välitööde reeglid ja arendusprojektide aruanded.",
      links: [
        { title: "SMI välitööde juhend 2023 (pdf)", url: `${P}/sites/default/files/Teemad/Mets/SMI_valitoode_juhend_2023.pdf`, note: "Proovitükkide tüübid, tunnuskoodid, mõõtmisreeglid." },
        { title: "Statistiline mets: 20 aastat statistilist metsainventeerimist Eestis", url: `${P}/et/statistiline-mets-20-aastat-statistilist-metsainventeerimist-eestis`, note: "Ajalugu ja metoodika (Keskkonnaagentuur, 2021)." },
        { title: "SMI arendamine (TÜ MSI arendusprojekt 2023–24)", url: `${P}/et/statistilise-metsainventuuri-smi-arendamine`, note: "Maakasutuse muutuse maatriks, kasvukohaproovitükkide kasutamine, kalibreerimisaken." },
        { title: "SMI arendusprojekt 2023–24 lõpparuanne (pdf)", url: `${P}/sites/default/files/2024-07/SMI%20arendusprojekt%202023-24%20L%C3%95PPARUANNE.pdf`, note: "Täielik aruanne." },
        { title: "SMI traktivõrgu analüüs ja arvutusmeetoditega seotud uuring", url: `${P}/et/statistilise-metsainventuuri-smi-traktivorgu-analuus-ja-arvutusmeetoditega-seotud-uuring`, note: "Eelnev arendusprojekt (2022–2023)." },
        { title: "Maakasutus, maakasutuse muutus ja metsandus (LULUCF)", url: `${P}/et/teemad/mets/maakasutus-maakasutuse-muutus-ja-metsandus-lulucf`, note: "SMI roll kasvuhoonegaaside aruandluses." },
      ],
    },
    {
      id: "stat", title: "Statistikaamet",
      intro: "Statistikaamet avaldab SMI-põhise raiestatistika ja selle metaandmed.",
      links: [
        { title: "Metsandus: metaandmed (Statistikaamet, 21001)", url: "https://www.stat.ee/et/metaandmed/21001", note: "Statistikaameti metaandmete kirje; SMI-põhine raie (tabel MM03) on selle üks osa. Vastavalt kirjele annab SMI tulemused Keskkonnaagentuur ja raie avaldatakse kahe aasta viitega." },
      ],
    },
    {
      id: "loodusveeb", title: "Loodusveeb",
      intro: "Loodusveebi metsateemalised lehed viitavad SMI-le. Need on inglise keeles (autor Madis Raudsaar, toimetajad M. Raudsaar ja F. Sirkas; viimati muudetud 2023).",
      links: [
        { title: "The distribution and protection of forests", url: "https://loodusveeb.ee/en/themes/forest/distribution-and-protection-forests", note: "Metsamaa pindala ja kaitse SMI 2022 järgi." },
        { title: "Forest as a source of timber", url: "https://loodusveeb.ee/en/themes/forest/forest-source-timber", note: "Kirjeldab SMI-d kui valikuuringut ja tabelite vea tähendust." },
      ],
    },
  ] as Section[],
  footnote: "Loodusveeb on Keskkonnaagentuuri portaal; selle lehtede taaskasutuse tingimusi ei kontrollitud, seepärast ei ole sisu siia kopeeritud, vaid lingitud.",
};

type S = typeof et;

const en: S = {
  title: "Sources, metadata and further reading",
  description: "Official NFI sources, where metadata and documentation are, an introductory video and Loodusveeb articles.",
  h1: "Sources, metadata and further reading",
  lead: "Where to find the original NFI data, methodology and explanations. Links were checked when the page was written; the Environmental Portal is in Estonian.",
  h2Video: "Introductory video",
  videoNote: "The video loads only after you press the button, so the page does not send visitor data to YouTube before that. The video was not checked automatically when this page was written; see YouTube for its title and content.",
  videoButton: "Play video (loads from YouTube)",
  videoTitle: "NFI introductory video",
  videoFallback: "Open on YouTube",
  videoCaption: "NFI introductory video (YouTube).",
  h2Meta: "Metadata and licence",
  metaIntroHtml: "<p>The Environmental Portal NFI page has no separate metadata record (ISO 19115 or INSPIRE) and no data licence statement. An INSPIRE geoportal record could not be verified either. Until the Estonian Environment Agency confirms otherwise, treat NFI data as published results with an unstated licence and cite the source. Questions: the Forestry Department of the Environment Agency.</p>",
  sections: [
    {
      id: "andmed", title: "Data and results",
      intro: "The Environmental Portal NFI page (“Metsastatistika, sh SMI”) collects result files and presentations.",
      links: [
        { title: "Forest statistics incl. SMI (Metsastatistika, sh SMI)", url: `${P}/et/teemad/mets/metsastatistika-sh-smi`, note: "Results (xlsx, pdf) and presentations 2023–2025, field manual." },
        { title: "SMI 2025 results (xlsx, Estonian)", url: `${P}/sites/default/files/Teemad/Mets/SMI%20tulemused%202025/SMI%202025%20tulemused.xlsx`, note: "The original file for this site's datasets." },
        { title: "SMI 2025 presentation (pdf, Estonian)", url: `${P}/sites/default/files/Teemad/Mets/SMI%20tulemused%202025/SMI%202025%20ettekanne.pdf`, note: "Press-conference slides." },
        { title: "Estonian forest yearbooks (Eesti metsa aastaraamatud)", url: `${P}/et/metsa-aastaraamatud`, note: "A fuller treatment of NFI results." },
        { title: "Open data file repository (Avaandmete failihoidla)", url: "https://avaandmed.keskkonnaportaal.ee/dhs/Active", note: "The portal does not say whether NFI data are there; check before relying on it." },
      ],
    },
    {
      id: "metoodika", title: "Methodology and documentation",
      intro: "Field rules and development-project reports (all in Estonian).",
      links: [
        { title: "NFI field manual 2023 (pdf)", url: `${P}/sites/default/files/Teemad/Mets/SMI_valitoode_juhend_2023.pdf`, note: "Plot types, variable codes, measurement rules." },
        { title: "Statistiline mets: 20 years of statistical forest inventory in Estonia", url: `${P}/et/statistiline-mets-20-aastat-statistilist-metsainventeerimist-eestis`, note: "History and methodology (Environment Agency, 2021)." },
        { title: "SMI development (University of Tartu MSI project 2023–24)", url: `${P}/et/statistilise-metsainventuuri-smi-arendamine`, note: "Land-use change matrix, use of site plots, calibration window." },
        { title: "SMI development project 2023–24, final report (pdf)", url: `${P}/sites/default/files/2024-07/SMI%20arendusprojekt%202023-24%20L%C3%95PPARUANNE.pdf`, note: "The full report." },
        { title: "Study on the NFI tract network and calculation methods", url: `${P}/et/statistilise-metsainventuuri-smi-traktivorgu-analuus-ja-arvutusmeetoditega-seotud-uuring`, note: "The preceding development project (2022–2023)." },
        { title: "Land use, land-use change and forestry (LULUCF)", url: `${P}/et/teemad/mets/maakasutus-maakasutuse-muutus-ja-metsandus-lulucf`, note: "The role of NFI in greenhouse gas reporting." },
      ],
    },
    {
      id: "stat", title: "Statistics Estonia",
      intro: "Statistics Estonia publishes NFI-based felling statistics and their metadata.",
      links: [
        { title: "Forestry (Metsandus): metadata (Statistics Estonia, 21001)", url: "https://www.stat.ee/et/metaandmed/21001", note: "Statistics Estonia metadata record; NFI-based felling (table MM03) is one part of it. According to the record, the Environment Agency supplies the NFI results and felling is published with a two-year lag." },
      ],
    },
    {
      id: "loodusveeb", title: "Loodusveeb",
      intro: "Forest theme pages on Loodusveeb (Estonian Nature Portal) that refer to the NFI (text by Madis Raudsaar, editors M. Raudsaar and F. Sirkas; last modified 2023).",
      links: [
        { title: "The distribution and protection of forests", url: "https://loodusveeb.ee/en/themes/forest/distribution-and-protection-forests", note: "Forest area and protection according to NFI 2022." },
        { title: "Forest as a source of timber", url: "https://loodusveeb.ee/en/themes/forest/forest-source-timber", note: "Describes the NFI as a sample survey and what the stated error means." },
      ],
    },
  ],
  footnote: "Loodusveeb is an Environment Agency portal; the terms for reusing its pages were not checked, so its content is linked, not copied.",
};

export const resources = { et, en };
export const VIDEO_ID = "oaIfUI5o4UE";
