# Ülevaatuse leiud: PR #2, #3, #4 (kood) ja sait (UI)

Seis: 2026-12-18. Meetod: plaan `docs/review-plan.md`. Mida tegin tegelikult:
- PR-ide harud kloonitud, `ruff format --check`, `ruff check`, `mypy src`, `pytest`, `smi-pipeline build` (+ `git status` pärast), `astro check`, `astro build`.
- Sõltumatu andmekatvuse kontroll: iga numbriline lahter xlsx lehtedel 3, 5–23 otsiti väljundist (`tolerants 1e-6`).
- Playwright (Chromium): PR #3 kõik 8 lehte (ET+EN), PR #4 `/tabelid/`, PR #2 mõlemad lood; hele/tume; laiused 360/390, 768 (ainult #3), 1280. Skript: `docs/review-tools/audit.mjs` (ühekordne, mitte tootmiskood). Kontrollib kontrasti (WCAG 4,5:1 / 3:1), <12 px teksti, SVG teksti väljumist, SVG siltide kattumist, horisontaalset kerimist, konsoolivigu ja ebaõnnestunud päringuid. Ekraanipilte vaadatud käsitsi ainult avalehe, `/tabelid/` ja ühe loo kohta; ülejäänud lehed on ainult skripti põhjal.
- **Ei teinud:** ekraanilugeja test, klaviatuuriga läbikäimine, axe-core, PR-ide tegelik merge-konflikti proov, PR #2 andmefailide (stories.py) sisuline ülevaatus, kirjanduse DOI-de kontroll, usability-test. Need on plaanis alles.

## Positiivne (kontrollitud)
- PR #4: 57 testi rohelised, ruff/mypy puhtad; `build` kaks korda → `git status` tühi (idempotentne).
- PR #2: 29 testi, ruff/mypy rohelised; build idempotentne. PR #3: `astro check` 0 viga, build 8 lehte.
- Kõigil auditeeritud lehtedel 0 konsoolivigu, 0 ebaõnnestunud päringut, lehel puudub horisontaalne kerimine 360–1280 px. Heleda režiimi kontrast on kõigil lehtedel korras (skripti poolt leitud rikkumisi 0).
- PR #4 andmekatvus: lehtedel 3, 5–12, 16, 17, 20–23 ja 18 (vt allpool) ei puudu ühtegi xlsx numbrit väljundist.

## Leiud

Seveerus: **B** blokeeriv (vale/puuduv info või ligipääsetavuse takistus), **O** oluline, **N** nit.

### Kood
| ID | PR | Sev. | Leid | Soovitus |
|---|---|---|---|---|
| C-01 | #4 | O | Lehtede 13 ja 15 rida „Kokku" (vanuseklass kokku, rida 21) ei satu väljundisse: lehel 13 puudub 143 ja lehel 15 96 numbrit (sh 100%-lised osakaalud ja suhtelised vead; näit. B21=651,444 ja M21 jt). Kokku-rida on olemas ka lehel 6, aga viga ja osakaal kaovad. | Parsi „Kokku" `age_class=total` või dokumenteeri teadlik väljajätt ja lisa test, mis nõuab, et iga arvuline lahter on kaardistatud või valgeloendis. |
| C-02 | #4 | O | Leht 19: surnud puidu (kuivanud, murdunud, kokku) suhtelised vead (lahtrid D/F/H rea 28, 30, 32) ei jõua väljundisse: `_tree_species_stock` jätab osakaalu/vea veeru loetud, kui `share` on tühi. Lehe tekst väidab, et vead on olemas, UI ei saa neid kuvada. | Lisa surnud puidu ridadele `rel_error_pct` (veeru 3+2i väärtus). Kontrolli sama muster leht 20 jaoks. |
| C-03 | #4 | N | Skeem laienes 18 → 25 harva täidetud veeruni: iga olemasoleva CSV/Parquet/JSON-i päis muutus ja diff on 44 430 + / 28 445 −, mis teeb PR-i ülevaatuse praktiliselt võimatuks ja katkestab allalaadijate skeemi vaikselt. | Lisa muutus CHANGELOG-i ja `datapackage.json` versiooni; kaalu pikka vormi (`dimension`, `code`) või andmestikupõhist skeemi; tulevikus eralda skeemimuutus eraldi PR-iks. |
| C-04 | #4 | N | `_emit` (`parsers_cross.py`): viga seotakse viimase mitte-`share*` väärtusega; kui lehel on järjestus väärtus, osakaal, viga, seostub viga väärtusega, mitte osakaaluga. See sobib praegu tõenäoliselt, aga eeldus on kommenteerimata ja testimata. | Üksustest, mis fikseerib järjestuse; kommentaar. |
| C-05 | #4 | N | `tests/test_cross_section.py` sisaldab 3 testifunktsiooni (üks parametriseeritud kontrollarvudega). Parsimise rikked uue xlsx-versiooni korral jäävad vahele, kui kontrollarv ei kata lehte. | Lisa katvustest (nagu minu `/tmp` skript: kõik xlsx numbrid leiduvad väljundis) ja 1 kontrollarv iga lehe kohta. |
| C-06 | #3, #4, #2 | O | Lehti, mida PR #3 ei tunne (`tabelid`, `lood/*`), pole `ROUTES`-is: neil puudub keelelüliti ja `hreflang`, EN-versiooni pole (`routeOf` → `undefined`). Merge-järjekord #3 → #4/#2 nõuab uuesti tegemist. | Merge #3 esimesena; #4 ja #2 viia `ROUTES`/`views` struktuuri (`docs/i18n.md`). |
| C-07 | #3 | N | `Base.astro` ei määra `<link rel="canonical">`; `x-default` viitab ET-le (õige), aga kopeeritavate URL-ide jaoks lisa canonical. | Lisa canonical. |
| C-08 | #2 | O | Avalikul loolehel on sisemine sõnastus: „kui KAUR kinnitab", „Hinnangu vea saab täpsemalt anda, kui KAUR kinnitab, kuidas…" (`/lood/surnud-puit/`, jaotis „Mida see leht veel ei näita"). Avaliku saidi lugeja jaoks on see tööseis, mitte sisu. | Sõnasta lugejale („viga selgub, kui…") või peida lahtised küsimused; lahtised küsimused viia issue'desse. |
| C-09 | #4 | N | `/tabelid/` selgitus lubab „jooned näitavad suhtelist viga", aga tabeli 3 diagrammil neid pole (tabelis 3 pole viga). | Näita joont ainult kui vead olemas; teksti täpsusta. |

### UI/UX
| ID | Kus | Sev. | Leid | Soovitus |
|---|---|---|---|---|
| U-01 | Tume režiim: `/uurija/`, `/en/explorer/`, `/tabelid/` allalaadimisnupp; `/metoodika/` + `/en/methodology/` sammunumbrid 1–6 | B | Valge tekst (`#fff`) taustal `--accent` (`#5cc79d` tumedas): kontrast **2,08:1** (nõue 4,5:1). Kasutaja teatas, et osa teksti ei ole nähtav; see on kindel juhtum. | `color: var(--bg)` või tume tekst; tume aktsent eraldi märgisega `--on-accent`. Kontrolli aktiivseid/hover olekuid. |
| U-02 | Avaleht ET/EN: vanuseklasside tulpdiagramm (tabel 31/age_classes) | B | 20+ x-telje silti on pööratud ja kattuvad; „Selguseta ala" / „Area without clear age class" / „Open area (no trees yet)" lõigatakse SVG alt maha (skript: 6/6 kombinatsioonis lõigatud, 14–22 kattuvat silti). | Horisontaalne tulpdiagramm (kategooriasildid vasakul) või sildid 10 aasta klassidena ilma pikkade erijuhtudeta; erijuhud eraldi märkusena. Wilke 2019: pikad kategooriasildid → horisontaalsed tulbad. |
| U-03 | `/tabelid/` | O | x-telje sildid pööratud ja klipitud („…ratluse järgi", „Ala" kattub); mobiilil 2 kattuvat silti. | Samasugune lahendus nagu U-02; `marginBottom` arvutada siltide pikkusest. |
| U-04 | Avaleht: puuliikide „facets" (7 paneeli) | O | Paneeli pealkiri (Mänd, Kask) kattub andmejoonega; paneelide x-telg ainult alumises reas, 7. paneel jääb üksi (4+3 paigutus); y-telg ainult 1. veerus ilma märketa, et skaala on jagatud. | Pealkiri paneeli kohale (`marginTop`), ühine y-skaala märkus või väiksemad ühiskasutatavad teljed; 7 paneeli asemel 2 rida × 4 (või 8. paneeli „Kokku"). |
| U-05 | Kõik Plot-diagrammid | O | Legendi tekst on 10 px (skript: 7 sildit/leht <12 px). Mobiilil pole suurendatav ilma suumita. | Lisa `style: { fontSize: "13px" }` ka legendile või tee oma HTML-legend (aitab ka ligipääsetavusele ja interaktiivsusele U-07). |
| U-06 | Kõik lehed | O | „Skip to content" link kasutab `.sr-only` ja ei muutu fookuses nähtavaks (puudub `:focus` reegel). WCAG 2.4.1 (täidetud tehniliselt), 2.4.7/2.4.11 vajab nähtavat fookust. | `.sr-only:focus` → positsioon ja taust nähtavaks. |
| U-07 | Diagrammid | O | Tooltip on ainult hiirega (`Plot.pointer`); klaviatuuril ja puuteekraanil ei saa väärtusi, mis ei ole tabelis; puuduvad seeria esiletõstmine, vahemiku valik, olek URL-is. Täpsemalt: kasutaja soov „interaktiivsemad diagrammid". | Vt `docs/review-plan.md` C1 (priorideeri: klaviatuuritooltip → legend kui filter → aastavahemik). |
| U-08 | `/lood/*` 390 px | N | Lood: 4 sildi <12 px, 1–3 SVG sildi klipp (nt „Murdunud, lamapuud", „Mittemajandatav mets"), 5–6 kattuvat silti. 1280 px: 0 probleemi `/lood/surnud-puit/`; 2 kattumist `/lood/elurikkus/`. | Sama lahendus nagu U-02/U-05. |
| U-09 | Avaleht | N | Virnpindala diagrammil on y-teljel 12 tika (0–2200 sammuga 200); liiga tihe. | `ticks: 5`. |
| U-10 | Kaart | – | Puudub (ei ole viga). Plaani K1 (maakonna koroplett, suhtelised näitajad + ebakindlus) vajab piiriallikat ja litsentsi, mis on kontrollimata. | Vt plaan C2. |

## Soovitatud järjekord
1. Merge #3. 2. Paranda U-01, U-06 (väikesed, ühes PR-is, sõltumatud muust). 3. #4: C-01, C-02 ja C-05, siis merge. 4. #2: C-08, siis merge. 5. Diagrammipaketi paranduse PR: U-02–U-05, U-08, U-09. 6. Interaktiivsus (U-07) ja kaart.

Kõik parandused vajavad enne saidikoodi muutmist kasutaja luba; parandused tuleks teha pärast persoonavajaduste sünteesilõimega kooskõlastamist, et `charts.ts` ja `global.css` ei läheks konflikti.
