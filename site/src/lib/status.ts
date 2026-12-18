/**
 * Lehe staatuse ja vastutuse andmed. Kohatäitjad (`null`) on avatud otsused,
 * vt docs/open-decisions.md. Väärtust ei tohi välja mõelda: täida alles pärast
 * Keskkonnaagentuuri kinnitust.
 */
export const status = {
  /** Andmete väljaanne (SMI tulemuste aasta). */
  dataEdition: "SMI 2025",
  /** Lehe versioon, vt CHANGELOG.md. */
  siteVersion: "0.1.0",
  /** Lehe viimase ehituse kuupäev (ISO 8601, UTC). */
  builtOn: new Date().toISOString().slice(0, 10),
  /** Vastutav roll ja rollipõhine e-post. Otsus D4. */
  contact: null as string | null,
  /** Andmete litsents (SPDX või nimi). Otsus D1. */
  dataLicense: null as string | null,
  /** Suhtelise vea definitsioon allikas. Otsus D2. */
  errorDefinition: null as string | null,
};
