---
title: Personaanalüüside vahekokkuvõte ja ühtne tegevuskava
status: vahekokkuvõte, 2026-12-18
sources: PR #5 (peadirektor), PR #6 (metoodika ja aruandluse juht), PR #7 (metsaosakonna juhataja)
---

# Personaanalüüside vahekokkuvõte

Kolm rollipõhist (hüpoteetilist, intervjuudega kinnitamata) analüüsi jõuavad samadele
järeldustele. **Persooni eripärad ei lähe saidile**; sinna jõuavad ainult üldistatud
vajadused, mis on kirjeldatud allpool kui saidi funktsioonid.

## 1. Ühised järeldused

Leht on sisuliselt aus (piirangud, päritolusildid, kontrollsummad, avatud kood), aga
**institutsionaalselt ja metoodiliselt veel mitte kaitstav viide**. Kolm persooni
nimetavad sõltumatult samu lünki:

| Teema | Peadirektor | Metoodikajuht | Metsaosakond |
|---|---|---|---|
| Vastutaja, kontakt, staatus | G1 (N2) | #5, #17 | G4, G5 |
| Andmete litsents | G2 | #4 | G14 |
| „Suhtelise vea“ definitsioon | G3 | #1, #2 | G3 |
| Aegrea ümberarvutuse kinnitus, vana vs uus | G4, G8 | #3, #8 | G6 |
| Versioon, kuupäev, muudatuslogi | G5 | #9 | G15 |
| Trendiväited (nt „stabiliseerunud“) vs viga | G7 | #6 | O4 |
| Seos aruandlusega (FRA, Forest Europe, LULUCF, JFSQ) | G12 | #7, #12 | G17 |
| Peamine küsimus: raie vs juurdekasv vs tagavara | Q5 | #13 | G1, G2 |
| Jagatavus (püsilink, prindivaade, allalaadimine) | G6 | #19 | G8–G10 |
| Inglise keel (PR #3), ligipääsetavus | G10, G11 | #18 | G11, G19 |
| Kasutuslood (PR #2) | Q14 | — | — |

## 2. Üldistatud saidifunktsioonid (rakendatav ilma KAURi otsuseta)

| ID | Funktsioon | Seotud lüngad |
|---|---|---|
| F1 | **Andmete staatuse ja versiooni ribana**: andmed seisuga, lehe uuendus, versioon, viide muudatuslogile; vastutaja ja kontakt märgitud kohatäitjana | G1, G5, G15 |
| F2 | **Staatuse ja vastutuse lõik** (Andmed-lehel): mis see leht on, mis ei ole; ametlik allikas; errata/tagasiside | G1, G5 |
| F3 | **Andmelitsentsi kohatäitja** ja viitamisjuhis, mis ei väida avatud litsentsi enne otsust | G2, G14 |
| F4 | **Ebakindluse sõnastik**: mida „suhteline viga“ praegu tähendab (teadmata), mida ei tähenda, kuidas lugeda; kohatäitja kuni KAUR vastab | G3 |
| F5 | **Ausad pealkirjad**: trendiväited tingimusega või neutraalsed; tekstid kirjutatud teavet esitava, mitte KAURi nimel kinnitatud kujul, kus pole kinnitust | G5, G7 |
| F6 | **Aruandluse vastavustabel** (SMI näitaja ↔ FRA / Forest Europe / LULUCF / JFSQ) ilma väidetud täpse definitsioonita, kus allikat pole kontrollitud: märgitud „kontrollimata“ | G12, G17 |
| F7 | **Peamised küsimused ja vastused** (KKK): kas mets kahaneb, miks number erineb, mida SMI ei ütle, kas kasutada kinnistu kohta | Q2, Q4, Q9 |
| F8 | **Raie ja tagavara kõrvutus**, juurdekasv ainult siis, kui andmestikus olemas ja siltidega „mudelipõhine“; muidu aus märge | G1, G2 |
| F9 | **Jagamine**: prindivaade, püsilingid, graafikute allalaadimine | G8–G10 |
| F10 | **Avatud otsuste leht** (`docs/open-decisions.md`) | kõik KAURi otsused |

## 3. Vajavad KAURi otsust või kinnitust (kohatäitjad)

| # | Küsimus | Kus kohatäitja saidil |
|---|---|---|
| D1 | Andmete litsents (nt CC BY 4.0 on soovitus, mitte otsus) | Andmed |
| D2 | „Suhtelise vea“ definitsioon (SE või CI poollaius, nivoo) | Metoodika, andmesõnastik |
| D3 | Kas kogu aegrida (sh raied, pindalad) on 2025. a meetodil ümber arvutatud; vana rida | Metoodika |
| D4 | Vastutaja, rolli e-post, ametlik staatus, domeen/hoidla (GitLab vs GitHub) | Staatuseriba |
| D5 | Kas juurdekasv on TÜ-täiendusega kujul avaldatav (tabelid 11, 12) | Raie ja juurdekasv |
| D6 | Metoodika §5 väide „täpsustus on KAURilt küsitud“: õige või eemalda | Metoodika |
| D7 | Maakasutuse muutuste maatriksi (LULUCF) avalikustamine | – |
| D8 | Ingliskeelse teksti ülevaatus | PR #3 |
| D9 | FRA/Forest Europe/JFSQ definitsioonide kontroll originaalist | Vastavustabel |

## 4. Kirjandus (kontrollitud / kontrollimata)

Kontrollitud olemasolu isikliku kontrolliga persoonathreadides: Tomppo jt 2010
(10.1007/978-90-481-3233-1), Spiegelhalter jt 2011 (*Science* 333:1393), määrus (EL)
2023/839, van der Bles jt 2019/2020. IPCC 2006 juhiste peatükiviited, FAO, Forest Europe
ja JFSQ originaaldefinitsioonid: **kontrollimata**, saidil ei esitata nende sisu
väidetena.

## 5. Rakendamise järjekord

1. PR A: F1–F3, F10 (staatus, versioon, litsents, avatud otsused).
2. PR B: F4, F5 (ebakindluse selgitus, ausad pealkirjad).
3. PR C: F7 (KKK) ja F6 (vastavustabel kontrollimata märkega).
4. PR D: F8 (raie ja tagavara), pärast PR #4 merge'i.
5. PR E: F9 (prindivaade, püsilingid).

Struktuurilised mõjud: PR #3 (i18n) muudab lehtede ehitust; PR-id A–C kirjutatakse
`main`-ile ja tõlgitakse pärast PR #3 merge'i. Koodi- ja UI-ülevaadet teeb eraldi lõim.
