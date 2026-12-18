/**
 * Literature used on the story pages. Every entry was opened and checked on 2026-12-18
 * (title, authors, journal and DOI as shown on the publisher or indexing page).
 * Only statements made in the abstract or key message are used on the pages.
 */
export interface Ref {
  id: string;
  text: string;
  /** English wording where the Estonian text contains Estonian words (e.g. "jt", "ptk"). */
  textEn?: string;
  url: string;
}

export const refText = (ref: Ref, lang: "et" | "en"): string => (lang === "en" ? (ref.textEn ?? ref.text) : ref.text);

export const REFS: Record<string, Ref> = {
  muller2010: {
    id: "muller2010",
    text: "Müller, J., Bütler, R. (2010). A review of habitat thresholds for dead wood: a baseline for management recommendations in European forests. European Journal of Forest Research 129, 981–992.",
    url: "https://doi.org/10.1007/s10342-010-0400-5",
  },
  stokland2012: {
    id: "stokland2012",
    text: "Stokland, J.N., Siitonen, J., Jonsson, B.G. (2012). Biodiversity in Dead Wood. Cambridge University Press (ptk 1, „Introduction“).",
    textEn: "Stokland, J.N., Siitonen, J., Jonsson, B.G. (2012). Biodiversity in Dead Wood. Cambridge University Press (chapter 1, “Introduction”).",
    url: "https://doi.org/10.1017/CBO9781139025843.002",
  },
  puletti2019: {
    id: "puletti2019",
    text: "Puletti, N., Canullo, R., Mattioli, W., Gawryś, R., Corona, P., Czerepko, J. (2019). A dataset of forest volume deadwood estimates for Europe. Annals of Forest Science 76, 68.",
    url: "https://doi.org/10.1007/s13595-019-0832-0",
  },
  poldveer2025: {
    id: "poldveer2025",
    text: "Põldveer, E., Paluots, T., Korjus, H., Arumäe, T., Kangur, A., Laarmann, D. (2025). Ecological quality and structural diversity of Western Taiga habitat (*9010) in Estonia's Natura 2000 network. Environmental Monitoring and Assessment 197, 482.",
    textEn: "Põldveer, E., Paluots, T., Korjus, H., Arumäe, T., Kangur, A., Laarmann, D. (2025). Ecological quality and structural diversity of Western Taiga habitat (*9010) in Estonia's Natura 2000 network. Environmental Monitoring and Assessment 197, 482.",
    url: "https://doi.org/10.1007/s10661-025-13922-w",
  },
  lahemaa2018: {
    id: "lahemaa2018",
    text: "„Assessment of Western taiga habitat in Lahemaa National Park, Estonia“. Metsanduslikud Uurimused / Forestry Studies, detsember 2018 (autorid ja köide jäid kontrollimata; vt indekseerija kirjet).",
    textEn: "“Assessment of Western taiga habitat in Lahemaa National Park, Estonia”. Metsanduslikud Uurimused / Forestry Studies, December 2018 (authors and volume not verified; see the indexing record).",
    url: "https://doaj.org/article/493659b7844f4c08a01634a17af41d89",
  },
};
