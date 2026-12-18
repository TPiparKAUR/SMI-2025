/** Strings for the stories index page. */
const et = {
  title: "Lood",
  description: "Lood SMI 2025 andmetest: surnud puit ja elurikkuse tingimused.",
  h1: "Lood",
  lead: "Lühikesed jutustused, kus tekst ja joonis liiguvad koos. Iga number on SMI 2025 hinnang või sellest tuletatud ja on märgitud.",
  cards: {
    storyDeadwood: { title: "Surnud puit Eesti metsas", text: "Kuivanud, murdunud ja lamapuud ning kõdupuit: kui palju, kus ja miks ei saa seda lävenditega võrrelda." },
    storyBiodiversity: { title: "Elurikkuse tingimused", text: "Looduslikkus, majanduskategooria, vanad puistud ja kahjustused: mida SMI elurikkuse kohta ütleb ja mida mitte." },
  },
};

type S = typeof et;

const en: S = {
  title: "Stories",
  description: "Stories from the NFI 2025 data: dead wood and conditions for biodiversity.",
  h1: "Stories",
  lead: "Short narratives where text and chart move together. Every number is an NFI 2025 estimate or derived from one, and is labelled as such.",
  cards: {
    storyDeadwood: { title: "Dead wood in Estonian forests", text: "Standing dead, broken and fallen trees and decayed wood: how much, where, and why it cannot be compared with thresholds." },
    storyBiodiversity: { title: "Conditions for biodiversity", text: "Naturalness, management category, old stands and damage: what the NFI says about biodiversity and what it does not." },
  },
};

export const stories = { et, en };
