# QA-logi (tunniaudit)

Meetod: `astro build` + preview, Playwright (Chromium, 1280 ja 375 px) + axe-core (wcag2a/aa, wcag21aa, best-practice) kõigil 17 lehel; konsoolivead, 4xx vastused, sisemiste linkide kontroll dist vastu, ET/EN pariteet. Saidi koodi see käivitus ei paranda.

## 2026-12-18 02:12 EET (main 32c2a1c)

Puhas: konsoolivead 0, 4xx 0, katkised sisemised lingid 0, horisontaalne ülevool 0 (1280 ja 375 px). Graafiku hüpikaken avalehel: tekst #17211b valgel taustal (loetav).

| # | Raskus | Leid | Koht |
|---|--------|------|------|
| Q1 | kriitiline (axe select-name) | `#tbl-indicator` select'il puudub ligipääsetav nimi (label puudub; `#tbl-select` on labeliga) | `site/src/pages/tabelid.astro:38` |
| Q2 | tõsine (scrollable-region-focusable) | Kerimise konteinerid (`.table-scroll` details'i sees, `#v-stock > .canvas[role=img]` jt) ei ole klaviatuuriga fokuseeritavad; 375 px laiusel kuni 7 sõlme lehe kohta | lood/*, metoodika, detailid (ET+EN) |
| Q3 | keskmine | `/tabelid/`'il puudub ingliskeelne vaste ja keelevahetuse hreflang (8 EN lehte vs 9 ET) | `site/src/pages/tabelid.astro` |
| Q4 | madal | `/en/data/` sisaldab eestikeelseid termineid (kõdupuit, täius, Võrtsjärv); kontrollida, kas on tahtlik (originaalterminid) | `/en/data/` |

Kontrollimata / piirangud: hüpikaken `/detailid/` ja lugude lehtedel (automaatne hover ei leidnud märki), kaart puudub, EN teksti sisuline ülevaatus, ühikute/UTC/päritolusiltide sisuline kontroll (järgmistel käivitustel).

## 2026-12-18 04:12 EET (main 06cacd7, 24 lehte, ET/EN pariteet 12+12)

Puhas: konsoolivead 0, 4xx 0, katkised sisemised lingid 0. Hüpikaken avalehel ja `/en/explorer/`: valge tekst tumedal taustal (#17211b), loetav. Lahendatud eelmisest: Q1 (select-name), Q3 (EN tabelid), Q2 osaliselt (tabelikonteinerid ok).

| # | Raskus | Leid | Koht |
|---|--------|------|------|
| Q2 | tõsine, osaliselt avatud | `#v-stock > .canvas[role=img]` (6 tk) kerimiskonteiner pole klaviatuuriga fokuseeritav (375 px) | `/detailid/`, `/en/details/` |
| Q5 | keskmine | Horisontaalne ülevool 375 px laiusel: avalehe indikaatori `<select>` (parem serv 456 px) | `/en/` (ka ET avaleht kontrollida) |
| Q6 | keskmine | Horisontaalne ülevool 375 px (scrollWidth 452); põhjustajat väljaspool kerimiskonteinereid ei leitud, tõenäoliselt tabel või pikk sõna | `/mida-kogutakse/` |
| Q7 | madal | axe landmark-unique: kaks `.table-scroll[role=region]` sama nimega | `/metoodika/`, `/en/methodology/` |
| Q4 | madal | (avatud) eestikeelsed terminid `/en/data/`; ei kontrollitud uuesti | `/en/data/` |

Kontrollimata: hüpikaknad `/detailid/` ja lugude lehtedel, kaardi (PR #20) sisuline kontroll, ühikud/UTC/päritolusildid.

## 2026-12-18 10:12 EET (main 2ff9511, 24 lehte, ET/EN 12+12)

Puhas: konsoolivead 0, 4xx 0, katkised lingid 0, ülevool 0 (1280 ja 375 px), axe-rikkumisi 0 kõigil lehtedel. Hüpikaken loetav (valge tekst #17211b taustal).

Parandatud PR #24-ga: Q2 (fokuseeritavad kerimisalad), Q5 (`/en/` valiku ülevool), Q6 (`/mida-kogutakse/` ülevool), Q7 (unikaalsed regioonide nimed). Avatud: Q4 (eestikeelsed terminid `/en/data/`, tahtlikkus kinnitamata).

Kontrollimata: hüpikaknad `/detailid/` ja lugude lehtedel (automaatne hover ei leia märki), kaardi sisuline kontroll, ühikud/UTC/päritolusildid.
