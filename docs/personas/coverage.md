# Persoonade uurimisküsimuste katvusmaatriks

Seis 2026-12-18 (`main` pärast PR 1–8). Kolm persoonat esitasid kokku 52 uurimisküsimust:
15 (peadirektor, `PD-Q`), 18 (metoodika ja aruandluse juht, `MA-RQ`), 19 (metsaosakonna juhataja, `MO-RQ`).
Iga küsimuse hinnang on persoona enda hinnang (vt persoonafailid), siin täiendatud sellega, mida
need küsimused **joonise** või skeemina vajavad. Saidil ei ole persoonanimesid; jooniste tekstid on üldistatud.

**Joonised (uus leht „Detailid“ / „Details“, `/detailid/` ja `/en/details/`):**

| ID | Joonis | Andmed | Päritolu | Seis |
|---|---|---|---|---|
| V1 | Tagavara aegrida + 2025. a viga | `forest_land_series` (ts 25), `counties_2025` | `smi_recomputed`; viga ainult 2025. a punktil | ehitatud |
| V2 | Muutus ja vea suurusjärk (2017 tipp vs 2025) | sama | tuletatud; **ei ole olulisuse test** | ehitatud |
| V3 | Raie, tagavara ja juurdekasv ühes vaates | `harvest_volume_series`, `forest_land_series`, `increment_2025` | raie ja tagavara `smi_estimate`/`smi_recomputed`; juurdekasv **ajutine, mudelipõhine** | ehitatud |
| V4 | Meetodimuutus: uus rida + vana rea kohatäide | `forest_land_series` | uus rida `smi_recomputed`; vana rida **puudub (D3)** | ehitatud (kohatäitja) |
| V5 | Omand: pind ja raie omanikuti | `land_cover_by_owner_2025`, `harvest_volume_series` | `smi_estimate` | ehitatud |
| V6 | Aruandluse vastavusskeem | tekst (`addenda`) | **kontrollimata (D9)** | ehitatud (märgitud kontrollimata) |
| V7 | Maakasutuse muutuste voog (LULUCF) | puudub | – | kohatäitja (D7) |
| V8 | Viga eri näitajatel (suhteline viga, 2025) | `counties_2025`, `harvest_2024`, `increment_2025`, `mgmt_categories_2025` | `smi_estimate` + mudelipõhine | ehitatud |
| (olemas) | Valimi skeem, viieaastane aken, töövoog, vana vs uus meetod (tabel), KKK, aruandluse tabel | Metoodika §1–§4, §9 | – | `main` |
| (PR 9 teine lõim) | Maakondade kaart | – | – | **teise lõime töö**, ei puutu siia |

Hinnang: ✔ vastab, ◐ osaliselt, ✘ ei vasta. „Plaan“ = joonis, mis lisab detaili.

## Peadirektor (PD-Q)

| ID | Küsimus (lühidalt) | Praegu | Plaan |
|---|---|---|---|
| PD-Q1 | Kui palju metsa ja kuidas muutunud | ✔ Ülevaade | V1 kontekstiks |
| PD-Q2 | Kas tagavara kahaneb, kas muutus oluline | ◐ | V1 + V2 (suurusjärk vs viga; olulisuse testi ei väideta) |
| PD-Q3 | Kui kindlad numbrid, mida viga tähendab | ◐ Metoodika §5 | V8 (vea võrdlus näitajati), V1 veariba; definitsioon D2 |
| PD-Q4 | Miks 2025 numbrid erinevad | ◐ tabel Metoodika §4 | V4 (uus rida + vana rea kohatäide, D3) |
| PD-Q5 | Raie vs juurdekasv vs tagavara | ◐ tabel | V3 |
| PD-Q6 | Mittemajandatav/kaitstud | ✔ | V8 näitab viga; muu olemas |
| PD-Q7 | Puuliigi- ja vanusestruktuur | ◐ | olemas (Ülevaade, lood, tabelid); lisajoonist pole |
| PD-Q8 | Maakondade võrdlus | ◐ | kaart: PR 9 lõim |
| PD-Q9 | Mida SMI abil ei saa väita | ✔ Metoodika §7, KKK | V2 märkus, V3 „ajutine“ silt |
| PD-Q10 | Ametlik väljund, vastutaja | ✘ | tekst, mitte joonis (D4) |
| PD-Q11 | Taaskasutus, viitamine | ◐ | tekst (D1) |
| PD-Q12 | Klapivus aruandlusega | ◐ | V6 (kontrollimata märgiga) |
| PD-Q13 | Värskus, järgmine uuendus | ✘ | tekst (staatuse plokk); joonist pole |
| PD-Q14 | Kasutuslood | ◐ PR 2 lood | olemas |
| PD-Q15 | Inglise keel | ◐ | kõik uued joonised kakskeelsed |

## Metoodika ja aruandluse juht (MA-RQ)

| ID | Küsimus | Praegu | Plaan |
|---|---|---|---|
| MA-RQ1 | Mida suhteline viga tähendab | ✘ | V8 näitab väärtusi **ilma** tõlgenduseta, silt „definitsioon avatud (D2)“ |
| MA-RQ2 | Kuidas viga arvutati | ◐ | olemas Metoodika §1 skeem + §5; valemeid ei lisata kuni allikata |
| MA-RQ3 | Kas kahe aasta erinevus oluline | ◐ | V2 (ainult suurusjärk); kovariatsioon teadmata, märgitud |
| MA-RQ4 | Kas aegread ümber arvutatud | ◐ | V4 näitab, millised read on `smi_recomputed`; kinnitus D3 |
| MA-RQ5 | Kui palju uus erineb vanast | ✘ | V4 **kohatäitja**: vana rida pole saadaval |
| MA-RQ6 | Avaldatud versioonid | ✘ | V4 märkus; versioonide ajalugu pole andmetes |
| MA-RQ7 | Mõisted vs FRA/FE/LULUCF/JFSQ | ◐ | V6 (kontrollimata, D9) |
| MA-RQ8 | LULUCF muutuste maatriks | ✘ | V7 kohatäitja (D7) |
| MA-RQ9 | Juurdekasv, suremus, raie | ◐ | V3 (juurdekasv ajutine); suremus ja netojuurdekasv puuduvad andmetest |
| MA-RQ10 | Surnud puit, elurikkus | ◐ | olemas (lood, tabelid) |
| MA-RQ11 | SMI vs teine allikas | ◐ | V3/V6 päritolusildid |
| MA-RQ12 | Masinloetavus | ◐ | joonist pole vaja |
| MA-RQ13 | Viitamine | ◐ | tekst |
| MA-RQ14 | Andmelitsents | ✘ | tekst (D1) |
| MA-RQ15 | Vastavus aruandega | ✘ | V6 nimetab, mida tuleb kontrollida; kontrolli tulemust ei väideta |
| MA-RQ16 | Vastutaja, errata | ✘ | tekst (D4) |
| MA-RQ17 | Inglise keel | ◐ | kõik uued joonised kakskeelsed |
| MA-RQ18 | Järgmise aasta uuendus | ◐ | ADR 0001; joonist pole |

## Metsaosakonna juhataja (MO-RQ)

| ID | Küsimus | Praegu | Plaan |
|---|---|---|---|
| MO-RQ1 | Metsamaa pindala muutus | ✔ | V1 kontekst |
| MO-RQ2 | Tagavara stabiliseerunud? | ◐ | V1 + V2 |
| MO-RQ3 | Raiemaht ja muutus | ✔ | V3, V5 (omanikuti) |
| MO-RQ4 | Juurdekasv ja raie osakaal | ✘ | V3: raie 2024 vs juurdekasv 2025 vea-ribadega, aastad erinevad ja juurdekasv ajutine; aegrida puudub |
| MO-RQ5 | Kas muutus statistiliselt tõeline | ✘ | V2 (ainult suurusjärk, test puudub) |
| MO-RQ6 | Puuliikide koosseis | ◐ | olemas |
| MO-RQ7 | Noored/küpsed/vanad | ◐ | olemas; raieküpsus väljaspool SMI-d |
| MO-RQ8 | Majandatav ja tagavara/raie | ◐ | olemas (mgmt); V8 |
| MO-RQ9 | Omand | ◐ | V5 |
| MO-RQ10 | Maakondlikud erinevused | ◐ | kaart: PR 9 lõim |
| MO-RQ11 | Surnud puit, kahjustused | ◐ | olemas (lood) |
| MO-RQ12 | Elurikkus | ◐ | olemas (lood) |
| MO-RQ13 | Kasvukohatüübid, boniteet | ◐ | tabelid; joonis jääb hilisemaks |
| MO-RQ14 | Kui täpne number | ◐ | V8 |
| MO-RQ15 | Miks erinevad numbrid | ◐ | V4 |
| MO-RQ16 | Ametlik, viitamine | ◐ | tekst |
| MO-RQ17 | Mida SMI ei saa öelda | ✔ | olemas |
| MO-RQ18 | Seos rahvusvahelise aruandlusega | ◐ | V6, V7 |
| MO-RQ19 | Uus aasta ja muutused | ✘ | tekst; joonist pole |

## Kokkuvõte

- 52 küsimust: joonis lisab detaili 29 küsimusele, 8 jääb teksti (staatus, litsents, vastutaja, ajakava) ja 7 olemasolevate osade või PR 9 kaardi kanda. Ülejäänud on juba kaetud.
- **Ei saa joonistada** (andmed puuduvad, ei mõelda välja): aegrea ebakindlusribad (vea väärtused on ainult 2025. a punktidel), vana meetodi aegrida (D3), juurdekasvu aegrida (D5), maakasutuse muutuste voog (D7), olulisuse test (D2 ja kovariatsioon).
