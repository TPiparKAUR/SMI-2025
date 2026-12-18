# QA-logi (tunniaudit)

Meetod: `astro build` + preview, Playwright (Chromium, 1280 ja 375 px) + axe-core (wcag2a/aa, wcag21aa, best-practice) kõigil 17 lehel; konsoolivead, 4xx vastused, sisemiste linkide kontroll dist vastu, ET/EN pariteet. Saidi koodi see käivitus ei paranda.

## 2026-12-18 02:12 EET (main 32c2a1c)

Puhas: konsoolivead 0, 4xx 0, katkised sisemised lingid 0, horisontaalne ülevool 0 (1280 ja 375 px). Graafiku hüpikaken avalehel: tekst #17211b valgel taustal (loetav).

| # | Raskus | Leid | Koht |
|---|--------|------|------|
| Q1 | kriitiline (axe select-name) | `#tbl-indicator` select'il puudub ligipääsetav nimi (label puudub; `#tbl-select` on labeliga) | `site/src/pages/tabelid.astro:38` |
| Q2 | tõsine (scrollable-region-focusable) | Kerimise konteinerid (`.table-scroll` details'i sees, `#v-stock > .canvas[role=img]` jt) ei ole klaviatuuriga fokuseeritavad; 375 px laiusel kuni 7 sssõlme lehe kohta | lood/*, metoodika, detailid (ET+EN) |
| Q3 | keskmine | `/tabelid/`'il puudub ingliskeelne vaste ja keelevahetuse hreflang (8 EN lehte vs 9 ET) | `site/src/pages/tabelid.astro` |
| Q4 | madal | `/en/data/` sisaldab eestikeelseid termineid (kõdupuit, täius, Võrtsjärv); kontrollida, kas on tahtlik (originaalterminid) | `/en/data/` |

Kontrollimata / piirangud: hüpikaken `/detailid/` ja lugude lehtedel (automaatne hover ei leidnud märki), kaart puudub, EN teksti sisuline ülevaatus, ühikute/UTC/päritolusiltide sisuline kontroll (järgmistel käivitustel).
