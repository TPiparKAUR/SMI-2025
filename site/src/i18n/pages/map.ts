/** Strings for the county map. */
const et = {
  h2: "Maakondade kaart",
  lead: "Kaart näitab SMI 2025 maakonnatulemusi suhtelise näitajana, et suured maakonnad ei domineeriks. Vali näitaja; klassid on viis võrdse suurusega rühma (kvintiilid).",
  indicatorLabel: "Näitaja",
  indicators: {
    forest_cover: "Metsasus",
    stock_per_ha: "Hektaritagavara",
    non_managed_share: "Mittemajandatava metsa osakaal",
  },
  mapLabel: (name: string) => `Maakondade kaart: ${name}`,
  hint: "Maakonna väärtuse näed hiirega üle minnes, puudutades või Tab-klahviga maakonnale fokuseerides; sama on tabelis.",
  classes: "Klassid (viis võrdse suurusega rühma)",
  noError: "Selle näitaja suhtelist viga maakonna tasemel tabelis ei ole.",
  errorNote:
    "Hinnangud on valimipõhised. Võrdle maakondade väärtuste vahet nende veaga: suhteline viga (%) tuleb enne võrdlust teisendada absoluutarvuks (väärtus × viga / 100). Vea usaldusnivoo ei ole avaldatud, seega ei saa vahet ühe lävendiga „oluliseks“ või „ebaoluliseks“ kuulutada.",
  colCounty: "Maakond",
  colValue: "Väärtus",
  colError: "Suhteline viga, %",
  source: "SMI 2025, tabel 24 (maakonnatabel). Piirid: Maa- ja Ruumiamet, haldus- ja asustusjaotus (EHAK), andmefail eksporditud 01.11.2026. CRS: EPSG:3301 (L-EST97), lihtsustatud.",
  basemapToggle: "Näita hallikat taustakaarti",
  basemapFail: "Taustakaarti ei õnnestunud Maa- ja Ruumiameti serverist laadida. Maakonnakaart ja tabel töötavad ilma selleta.",
  basemapPrivacy:
    "Taustakaart laetakse Maa- ja Ruumiameti serverist (kaart.maaamet.ee), mistõttu jõuab sinu IP-aadress ja brauseri andmed sellele serverile. Kaart laetakse alles siis, kui jõuad selle jaotuseni; taustakaardi saad välja lülitada.",
  basemapCredit: "Taustakaart: Maa- ja Ruumiamet (Republic of Estonia Land and Spatial Development Board), hallkaart, WMS, päring tehakse kaardi nägemisel.",
  selected: "Valitud maakond",
  none: "Vali kaardil maakond.",
};

const en: typeof et = {
  h2: "County map",
  lead: "The map shows the NFI 2025 county results as relative indicators, so that large counties do not dominate. Choose an indicator; classes are five equal-count groups (quintiles).",
  indicatorLabel: "Indicator",
  indicators: {
    forest_cover: "Forest cover",
    stock_per_ha: "Stock per hectare",
    non_managed_share: "Share of forest not available for wood supply",
  },
  mapLabel: (name: string) => `County map: ${name}`,
  hint: "Hover, tap or focus a county with the Tab key to read its value; the same values are in the table.",
  classes: "Classes (five equal-count groups)",
  noError: "The county table has no relative error for this indicator.",
  errorNote:
    "Estimates are sample-based. Compare the difference between county values with their errors: the relative error (%) must first be converted to an absolute value (value × error / 100). The confidence level of the error is not published, so no single threshold can declare a difference significant or not.",
  colCounty: "County",
  colValue: "Value",
  colError: "Relative error, %",
  source:
    "NFI 2025, table 24 (county table). Boundaries: Estonian Land and Spatial Development Board, administrative and settlement division (EHAK), data file exported 2026-11-01. CRS: EPSG:3301 (L-EST97), simplified.",
  basemapToggle: "Show grey basemap",
  basemapFail: "The basemap could not be loaded from the Land and Spatial Development Board server. The county map and table work without it.",
  basemapPrivacy:
    "The basemap is loaded from the Estonian Land and Spatial Development Board server (kaart.maaamet.ee), so your IP address and browser details reach that server. It loads only when you scroll to this section, and you can switch it off.",
  basemapCredit: "Base map: Republic of Estonia Land and Spatial Development Board, grayscale map (WMS), requested when the map is in view.",
  selected: "Selected county",
  none: "Select a county on the map.",
};

export const mapText = { et, en };
