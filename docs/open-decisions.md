# Avatud otsused ja kontrollimata väited

Need on KAURi otsused või kinnitused, mida sait vajab. Kuni vastus puudub, näitab sait
kohatäitjat (`site/src/lib/status.ts`) ega väida midagi. Täitmisel uuenda selle faili
tabelit ja vastavat kohatäitjat.

| ID | Küsimus | Seisund | Kus saidil |
|---|---|---|---|
| D1 | Andmete litsents (nt CC BY 4.0 on soovitus, mitte otsus) | avatud | Andmed; `status.dataLicense`; LICENSE-DATA.md; CITATION.cff |
| D2 | „Suhtelise vea“ definitsioon: standardviga või usaldusvahemiku poollaius, nivoo | avatud | Metoodika §5; `status.errorDefinition` |
| D3 | Kas kogu aegrida (sh raied, pindalad) on 2025. a meetodil ümber arvutatud; vana rida | avatud | Metoodika §4, docs/data-notes.md |
| D4 | Vastutaja, rolli e-post, ametlik staatus, domeen/hoidla | avatud | Andmed „Staatus ja vastutus“; `status.contact` |
| D5 | Juurdekasv (tabelid 11, 12): kas TÜ-täiendusega väärtused on avaldatavad | avatud | raie ja juurdekasv (kavandatud) |
| D6 | Varem lehel olnud väide „täpsustus on küsitud“: eemaldatud, kuni kinnitus puudub | suletud (eemaldatud) | Metoodika §5 |
| D7 | LULUCF maakasutuse muutuste maatriksi avalikustamine | avatud | – |
| D8 | Ingliskeelse teksti ülevaatus | avatud | PR #3 |
| D9 | FRA, Forest Europe, JFSQ definitsioonide kontroll originaalist | avatud | aruandluse vastavustabel (kavandatud) |
| D10 | Hinnangu mõõtmisaken: kas aasta hinnang põhineb liikuval viiel kalendriaastal (nt 2021–2025) | avatud | Metoodika §3 (sait ei nimeta aastaid; ettekanne: „viie aasta mõõtmiste alusel“) |
| D11 | Tabeli 23 („viie aasta keskmine“ raiemaht) periood; praegu `year = 2024` on eeldus, ettekande jooniselt: „keskmine 2021–2024“ | avatud | `harvest_5y_mean`; `docs/data-notes.md` |
