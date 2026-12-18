# Persoona: Keskkonnaagentuuri metsaosakonna juhataja

Seis 2026-12-18. Analüüs hõlmab `main` haru (see on avaldatud leht) ning avatud PR-e
#2 (lood), #3 (inglise keel) ja #4 (tabelid 3 ja 5–23). **Ainult analüüs, saiti ei muudetud.**

Persoona on üldistatud rollipõhine, mitte konkreetne inimene. Ootused on analüütiku
hinnang rolli kohta, mitte intervjuu tulemus; need tuleb enne rakendamist päris
rolliesindajaga läbi käia (vt „Kuidas see kinnitada“).

## 1. Profiil

**Roll.** Juhib KAURi metsaosakonda, mille töö hulka kuulub SMI ja metsanduse
andmehõive ning aruandlus. Vastutab selle eest, et väljaspool avaldatud number on
õige, kooskõlas ametliku avaldusega ja kaitstav. Ei ole tavaliselt see, kes tabeleid
ise koostab; kasutab saiti ülevaate, kontrolli ja enda sõnumite toetamiseks.

**Tüüpilised olukorrad.**
1. Ministeeriumi, Riigikogu komisjoni või ajakirjaniku küsimus: „Kui palju raiuti,
   kui palju kasvas, kas tagavara väheneb?“ Vaja vastust minutitega ja allikaga.
2. Ettevalmistus ettekandeks või kirjalikuks selgituseks: vaja joonist/tabelit, mida
   saab otse slaidile või dokumenti panna.
3. Kontroll enne väljaminekut: kas sait ütleb sedasama, mida ametlik SMI-avaldus.
4. Metoodikamuutuse selgitamine: „miks erinevad 2025. a aegread varem avaldatust?“
5. Töötajate ja partnerite (RMK, erametsaliit, teadlased) suunamine ühe lingi alla.
6. Rahvusvahelise aruandluse (FRA, Forest Europe, LULUCF) sisendite taustaküsimused.

**Mida ta ootab (prioriteedi järjekorras).**

| # | Ootus | Miks |
| --- | --- | --- |
| O1 | **Õigsus ja jälgitavus.** Iga number on seotud tabeli numbri, aasta ja päritoluga. | Isiklik ja asutuse maine; väärnumber ministri suus. |
| O2 | **Kooskõla ametliku SMI-avaldusega** ja selge staatus: mis on ametlik allikas, mis on selle lehe roll. | Kaks „tõde“ on halvem kui üks. |
| O3 | **Metsanduse põhiküsimused vastatavad:** raie ja juurdekasvu suhe, tagavara dünaamika, vanuseline ja puuliigiline struktuur, majandatav/mittemajandatav, omand (RMK/eraomanik), maakondlik lõige. | See on poliitiline ja avalik arutelu; mets ei ole ainult „pindala“. |
| O4 | **Ausalt väljendatud ebakindlus.** Aastate vahe, viga ja metoodikamuutus on esitatud nii, et vale järeldust ei saa teha. | SMI on valikuuring; aastane muutus on sageli müra. |
| O5 | **Metoodikamuutuse selgitus** koos „vana vs uus“ numbritega. | 2025. a on uuenduste aasta, kõik mahunäitajad muutusid. |
| O6 | **Kasutatavus otsuste hetkel:** kiire pealeht, otsitav, trükitav/PDF, tabel kopeeritav, stabiilsed lingid. | Aega on vähe. |
| O7 | **Rahvusvaheline sobivus:** inglise keel, FAWS/FNAWS jt terminid, viited aruandlusele. | Partnerid ja EL-i suhtlus. |
| O8 | **Haldus:** kes vastutab, mis versioon, kuidas veast teatada, kuidas uuendatakse järgmisel aastal. | Leht peab elama üle ühe projekti. |

## 2. Hinnang: kas sait vastab ootustele

Skaala: ✔ täidetud, ◐ osaliselt, ✘ puudub. „PR“ tähendab: olemas avatud PR-is, aga
avaldatud lehel (`main`) veel mitte. Hinnang põhineb koodi ja lehetekstide lugemisel;
päris lehte brauseris ei testitud (võrk piiras), seega kuva ja kiirus on kontrollimata.

| Ootus | Hinnang | Põhjus |
| --- | --- | --- |
| O1 Õigsus, jälgitavus | ✔ | Joonistel on tabeli number, päritolusilt (`smi_estimate`/`smi_recomputed`), torustik kontrollib summasid ja avaldatud kontrollnumbreid, andmeleht annab SHA-256. Tugev külg. |
| O2 Kooskõla ja staatus | ◐ | Allikaviide on olemas, kuid puudub selge lause „see on mitteametlik täiendav esitus; ametlik allikas on Keskkonnaportaal“. Metoodikalehel kirjutatakse KAURist kolmandas isikus ja öeldakse „täpsustus on Keskkonnaagentuurilt küsitud“; KAURi töötaja jaoks on see kummaline ja vihjab, et leht on väline. |
| O3 Metsanduse põhiküsimused | ◐ | `main`: pindala, tagavara, puuliigid, majandatavus, vanuseklassid, raie, maakonna hektaritagavara. **Puudub: juurdekasv, raie/juurdekasvu suhe, suremus, kasvukohatüübid, boniteet, kahjustused, omandi lõige tagavara ja raie kohta.** Tabelid 3, 5–23 on PR #4-s, aga lehe osa (samm 4) on pooleli ja juurdekasv on seal mudelipõhine ilma TÜ täienduseta. |
| O4 Ebakindlus | ◐ | Hea: vea sildid, märkus „väike muutus ei pruugi olla päris muutus“, viie aasta kattuvuse skeem. Puudub: **vea definitsioon** (standardviga või CI, mis nivool) on avatud, seega ei saa vearibasid kasutada järeldusteks; trendijooned ei näita, kas muutus on statistiliselt eristatav. |
| O5 Metoodikamuutus | ◐ | Seletus ja eel/järel tabel on olemas (RMSE 2,54 → 1,77 m jne). Puudub **vana ja uue aegrea kõrvutus** (ettekandes on see olemas, saidil mitte), seega ei saa vastata küsimusele „miks 2024. a number oli teine“. |
| O6 Kasutatavus | ◐ | Hea: tabelivaade igal joonisel, CSV allalaadimine, URL jätab valiku meelde, ligipääsetavuse alused (skip link, `aria-current`). Puudub: trükiversioon/PDF, „kopeeri joonis PNG-na“, otsing, ühe lehe lühiülevaade (*briefing*), kindlad püsilingid iga numbri juurde, jooniste allalaadimine. |
| O7 Inglise keel, rahvusvaheline | PR | PR #3 lisab `/en/` neljale lehele; tõlge vajab KAURi ülevaatust. Alles `main`-is puudub. |
| O8 Haldus | ◐ | Muudatuste logi, CITATION.cff, ADR, litsents (kood MIT) on olemas. Puuduvad: vastutaja, uuendusprotsess (kes ja millal järgmise aasta andmed lisab), versioonimärge lehel, veast teatamise kanal, **andmete litsents** (avatud küsimus). |

Kokkuvõte: sait on **andmete kvaliteedi ja läbipaistvuse poolest tugev**, aga metsaosakonna
juhataja jaoks **kitsas sisu poolest** (puudub juurdekasv ja raie/juurdekasvu suhe,
kõige tundlikum poliitiline küsimus) ja **kolmandas isikus kirjutatud** (ei ole
selge, kelle hääl see on).

## 3. Lüüsianalüüs

Prioriteet: **P1** enne avalikku kasutuselevõttu; **P2** esimeses kvartalis;
**P3** soovitav.

| ID | Lüngad | Mõju ootusele | Prio | Sõltuvus |
| --- | --- | --- | --- | --- |
| G1 | Pealehel puudub raie ja juurdekasvu kõrvutus (raie 11–12 mln m³ on ettekandes, juurdekasv PR #4 andmetes tabelitest 11 ja 12). | O3 | P1 | PR #4 + KAURi kinnitus juurdekasvu sildi kohta |
| G2 | Juurdekasv on mudelipõhine ilma TÜ täienduseta (tabelite joonealune märkus). Kui seda näidata ilma selgitava sildita, võrreldakse seda uue meetodiga arvutatud tagavaraga. | O1, O4 | P1 | KAURi vastus: kas TÜ-täiendusega väärtused on olemas |
| G3 | Vea definitsioon ei ole teada. Joonisel „± suhteline viga“ ei saa kasutada nt „on muutus oluline?“. | O4 | P1 | KAURi vastus (sisemine, sama asutus) |
| G4 | Puudub staatuse lause („mitteametlik täiendav esitus, ametlik allikas …“) ja puudub vastutaja. | O2, O8 | P1 | Otsus KAURis |
| G5 | Tekst kirjutab KAURist välisena („Keskkonnaagentuuri avaldatud“, „on küsitud“). | O2 | P1 | Teksti läbivaatus; avatud küsimused viia repo issue'desse |
| G6 | Vana vs uus aegrea kõrvutus puudub. | O5 | P1 | Vana aegrea tabelid KAURilt; muidu ettekande joonis (digitaliseerimine ei ole soovitatav, vt märkus) |
| G7 | Tabelite 3 ja 5–23 leht on pooleli (PR #4 samm 4), sealhulgas kahjustused, surnud puit, kasvukohatüübid. | O3 | P1 | PR #4 lõpetamine |
| G8 | Trükiversioon / PDF „ühe lehe ülevaade“ puudub. | O6 | P2 | — |
| G9 | Joonise allalaadimine (PNG/SVG) ja „kopeeri tabel“. | O6 | P2 | — |
| G10 | Püsilingid üksikute numbrite juurde (ankrud `#forest-area` jne on osaliselt olemas Figure-id kaudu, kuid pole kasutajale nähtavad). | O6 | P2 | — |
| G11 | Inglise keel ei ole avaldatud; tõlge vajab ülevaatust. | O7 | P2 | PR #3 merge ja KAURi keeletoimetus |
| G12 | Maakonnakaart puudub (ainult tulbad/tabel). Maakondlik küsimus on metsaosakonnale tüüpiline. | O3 | P2 | Maakondade geomeetria (avalik halduspiiride allikas, litsents kontrollida) |
| G13 | Omandi lõige (RMK / muu riik / füüsiline / juriidiline isik) pole pealehel. Ettekandes on see peasõnum. | O3 | P2 | tabelid 2, 5–23 omaniku veerg |
| G14 | Andmete litsents määramata. | O8 | P2 | KAURi otsus (nt CC BY 4.0, kontrollida) |
| G15 | Uuendusprotsess (SMI 2026) pole kirjeldatud; torustik on idempotentne, aga puudub „kuidas lisada uus aasta“ juhend ja CI kontroll, et aegrea uus aasta ei muuda vanu väärtusi märkamatult. | O8 | P2 | — |
| G16 | Puudub „mida muutus eelmisest avaldusest“ (aasta-aasta võrdlus, kus pole metoodikamuutust). | O4, O5 | P3 | SMI 2026 |
| G17 | Rahvusvahelise aruandluse vastavus (FRA, Forest Europe, LULUCF): sait ütleb, et SMI sobib, kuid ei näita, milline tabel kuhu läheb. | O7 | P3 | — |
| G18 | Kasutustelemeetria puudub; ei tea, kas leht on kasulik. Privaatsus: eelistada ilma küpsisteta lahendust. | O8 | P3 | otsus |
| G19 | Päris brauseri-, mobiili- ja kiirustest, WCAG-audit puudub. | O6 | P2 | — |

**Märkus G6 kohta.** Ettekande joonist ei tohi „jooniselt maha lugeda“ ega seda tabelina
esitada: see oleks sisuliselt väljamõeldud mõõtmine. Kasuta ainult KAURilt saadud numbreid.

## 4. Tegevuste järjekord

1. **Sisemised otsused/vastused (ei vaja koodi):** vea definitsioon (G3), juurdekasvu
   TÜ-versioon (G2), staatuse lause ja vastutaja (G4), vana aegrida (G6), litsents (G14).
   Neist saab ühe e-kirja metoodika ja aruandluse juhile.
2. **Tekstid:** kirjuta KAURi enda häälena (G5); lisa ülaossa staatuse märge (G4).
3. **PR #4 lõpetamine** ja merge, siis i18n-ühildamine (G7, G11).
4. **Pealehele „Raie ja juurdekasv“ osa** (G1) alles pärast G2 vastust; muidu jäta välja
   ja ütle lehel, et juurdekasv lisatakse.
5. **Vana vs uus** joonis metoodika lehele (G6), kui andmed olemas.
6. **Trükiversioon + joonise allalaadimine + püsilingid** (G8–G10).
7. **Omand ja maakonnakaart** (G12, G13).
8. **Kvaliteet:** brauser/mobiil/WCAG (G19), uuendusprotsessi juhend (G15).

## 5. Kuidas see kinnitada

Pooletunnine intervjuu päris metsaosakonna juhatajaga (või tema asetäitjaga) kolme
küsimusega: (1) millal viimati vajasid SMI numbrit ja kust võtsid; (2) milline number
tekitab kõige rohkem küsimusi; (3) mida sa ei julge sellelt lehelt otse edasi anda
ja miks. Kui vastused llähevad tabelist erinevaks, uuenda seda dokumenti.

## 6. Kirjandus ja allikad

Kontrollitud 2026-12-18 (olemasolu veebist; sisu ei ole siin kokku võetud):

- Tomppo, E., Gschwantner, T., Lawrence, M., McRoberts, R.E. (toim.) 2010. *National
  Forest Inventories: Pathways for Common Reporting.* Springer.
  DOI: [10.1007/978-90-481-3233-1](https://doi.org/10.1007/978-90-481-3233-1).
  Taust: riiklike metsainventuuride võrreldavus ja aruandlus.
- Spiegelhalter, D., Pearson, M., Short, I. 2011. Visualizing uncertainty about the
  future. *Science* 333(6048): 1393–1398.
  [ADS kirje](https://ui.adsabs.harvard.edu/abs/2011Sci...333.1393S).
  Taust: ebakindluse visualiseerimine otsustajale.
- Euroopa Parlamendi ja nõukogu määrus (EL) 2023/839, millega muudetakse määrust (EL)
  2018/841 (LULUCF).
  [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2023/839/oj/eng).

Kontrollimata ja seetõttu mitte viidatud: Eesti metsanduse arengukava hetkeseis
(avalikes uudistes on selle vastuvõtt olnud vaidluse all; enne viitamist kontrolli
Riigi Teatajast) ja usaldusnivoo definitsioon SMI tabelites.

Repo enda allikad: [`docs/data-notes.md`](../data-notes.md),
SMI 2025 ettekanne, TÜ MSI lõpparuanded (2024, 2025), välitööde juhend 2023.
