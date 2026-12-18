# Ülevaatuse ja testimise plaan (PR #2–#4 kood + sait UI/UX)

Staatus: **plaan**, koodi pole muudetud. Täitmine algab koordinaatori loal, pärast persoonalõimede (PR #5) tulemusi.
Allikad on viidatud nime ja aasta järgi; täpsed URL-id ja DOI-d tuleb täitmisel üle kontrollida (siia ei ole neid kokku mõeldud).

## 0. Ulatus ja töökorraldus

| Osa | Objekt | Väljund |
|---|---|---|
| A | Koodiülevaatus: PR #2 (lood), #3 (EN i18n), #4 (tabelid 3, 5–23) | Leiud seveerususe järgi (blokeeriv / oluline / nit), kommentaarid PR-idesse |
| B | UI/UX + diagrammide ülevaatus kogu saidil (ET ja EN) | Leiud + ekraanipildid + parandusnimekiri |
| C | Interaktiivsus ja kaart | Kriteeriumid, valik, prototüüp |

Järjekord: merge-järjekord ja konfliktid (A0) → A → B → C. Parandused tehakse eraldi harudes, väikeste PR-idena; iga etapi vahetulemus salvestatakse kohe (repo + mälu).

## A. Koodiülevaatus

### A0. Merge-järjekord ja konfliktid
- PR #3 muudab lehtede struktuuri (`ROUTES`, `i18n/pages`, `views/`); PR #4 lisab `tabelid.astro` vana struktuuriga, PR #2 lisab `lood/*` ja muudab `charts.ts`. Soovitus: #3 esimesena, siis #4 ja #2 selle peale. Kontrolli, et pärast iga merge'i `npm run check && npm run build` ja CI on rohelised.
- Kontrolli, et PR #2 ja #3 `charts.ts` muudatused ei lähe vastuollu (ka EN-sildid, `fmt` lokaat).

### A1. Andmetoru (PR #4, osaliselt #2)
- **Päritolu ja sildid:** iga andmestiku `provenance` (smi_estimate / smi_model_increment / recomputed) on õige ja jõuab UI-sse; mudelipõhiseid ja valimihinnanguid ei segata ühes reas märgistamata.
- **Ühikud:** ühik veerus ja `datapackage.json`-is; tuhat ha vs ha, m³ vs mln m³; ei mingit kaudset teisendust.
- **Summade kontroll:** osade summa = kogusumma (tolerants + põhjus), protsendid ≤100; `validate.py` katab kõik 20 uut andmestikku, mitte ainult olemasolevad.
- **Suhteline viga:** `rel_error_pct` on olemas kus allikas annab; pole tühjade väärtuste vaikimisi nullimist; `NaN` ≠ 0. Kontrolli, et UI ei näita viga, mida allikas ei anna.
- **Parseri vastupidavus:** xlsx lehe/veeru nihked (ühendatud lahtrid, märkused, „…“ / „-“ tähendus), tabel 23 viieaastane periood (lahtine küsimus).
- **Idempotentsus:** `smi-pipeline build` kaks korda → `git diff` tühi (CI teeb seda); deterministlik sorteerimine; parquet metaandmed.
- **Testid:** mitte ainult „käivitub", vaid käsitsi arvutatud kontrollväärtused vähemalt 3 tabelist; negatiivsed testid (viga sisendis → selge erind). Ruff + mypy strict.
- **Isikuandmed/asukohad:** repos ei ole proovitükkide koordinaate ega ID-sid (avalik repo); `grep` koordinaadilaadsetele mustritele ja `plot`/`proovitükk` veergudele.
- **Litsents:** andmete litsents (LICENSE-DATA.md) on kooskõlas allikaga; lahtine KAURi kinnitus.

### A2. Sait, TypeScript, Astro (PR #2, #3, #4)
- `astro check` ilma `any`/`@ts-ignore` lisandusteta; `lib/types.ts` vastab JSON-skeemile (kasuta runtime-valideerimist või genereeri tüübid pipeline'ist).
- **Failide laadimine:** JSON-i suurus lehe kohta (eesmärk: <200 kB gzip ilma põhjenduseta); ei laeta kogu andmepaketti ühe lehe jaoks.
- **base path** (`/SMI-2025`): kõik lingid, ressursid ja `hreflang` toimivad nii juures kui `/en/` all; ei ole kõvakodeeritud `/`-algseid linke.
- **i18n (PR #3):** puuduvad tõlkevõtmed kukuvad ehitusel (ei vaikne tagasivõtt ET-le); kuupäeva/arvuvorming (ET koma, EN punkt; `Intl` lokaat); `lang` atribuut; `hreflang` + keelelüliti hoiab kasutaja samal lehel; Eesti terminoloogia ühtne (nt „kasvav metsa tagavara", „raiemaht").
- **Lood (PR #2):** `Scrolly` komponent toimib ilma JS-ita (sisu on loetav järjestikku), `IntersectionObserver` puhastab end; `prefers-reduced-motion` austatud; kirjandusviited (`lib/refs.ts`) vastavad kontrollitud allikatele; väited on sõnastatud SMI definitsioonide piires (surnud puidu alampiir ei ole võrreldav kirjanduse lävenditega) ja põhjuslikku järeldust ei tehta.
- **Tabelid (PR #4):** lehe suurus, sorteeritavus, mobiilne horisontaalne kerimine, `<caption>`, `scope`, arvude joondus (`tabular-nums`), allalaadimislink CSV/Parquet.
- **Turvalisus:** ei `innerHTML` andmetest/URL-ist; ei kolmandate osapoolte skripte/fonte (GDPR: ei IP-lekkeid); sõltuvuste lisamine põhjendatud (`npm audit`, license check).
- **CI/CD:** Pages workflow `permissions` minimaalsed; actions fikseeritud versioonidele; `npm ci` lukufailiga.

### A3. Ülevaatuse kontrollnimekiri PR-i kohta
Eesmärk ja ulatus vastavad kirjeldusele · testid kaetud · CI roheline · ei salajasi/koordinaate · dokumentatsioon (README, `docs/data-notes.md`, CHANGELOG) uuendatud · tagasiühilduvus (URL-id ei katke).

## B. UI/UX ja visuaalne ülevaatus

Raamistik: Nielseni 10 heuristikat; WCAG 2.2 AA; Tufte (andme-tindi suhe), Cleveland & McGill 1985 (visuaalse kodeerimise täpsus), Munzner 2014 (*Visualization Analysis and Design*), Wilke 2019 (*Fundamentals of Data Visualization*), Cairo 2016 (*The Truthful Art*), Shneiderman 1996 (overview first, zoom and filter, details on demand), Okabe–Ito / ColorBrewer / Viridis (värvipuudulikkusele sobivad paletid), Observable Plot dokumentatsioon (marks, pointer, tip).

### B1. Nähtamatu / katkine tekst (kasutaja teatas probleemist)
Tuvasta süstemaatiliselt, mitte pilguga:
1. **Mõõdistus brauseris** (Playwright, Chromium): iga lehe (ET+EN) kohta 6 vaateava laiust (320, 375, 768, 1024, 1280, 1920) × hele/tume (`colorScheme`) × `forced-colors`; ekraanipilt täislehena (`deviceScaleFactor` 1 kontrolliks).
2. **Automaatsed tuvastused** (skript, mis käib läbi kõik tekstisõlmed):
   - arvutatud kontrastsus tekst vs tegelik taust (`getComputedStyle`, arvestades läbipaistvust); lävi 4,5:1 (suur tekst 3:1), SVG-teksti sama;
   - elementide `overflow`/`clip` — tekst, mille `scrollWidth > clientWidth` või mis on nähtava ala väljas;
   - SVG `<text>` mis läheb `viewBox`-ist välja (diagrammi paremad otsasildid, `marginRight` 110 px kitsal ekraanil, pikad EN-sildid);
   - kattuvad sildid (bounding-box lõikumine);
   - `currentColor` pärimine: Plot `style.color = currentColor` + tume režiim → kontrolli, et teljed ja ruudustik on nähtavad;
   - fondi suurus <12 px või `rem` skaleerimine 200% suumil (WCAG 1.4.4) ja tekstivahede ülekirjutus (1.4.12), reflow 320 px (1.4.10).
3. **Kahtlusalused tuvastamisel:** hele tekst heledal taustal `.badge`/`.note`/`--warn-soft` tumedas režiimis; Scrolly kleepuv paneel katab teksti; tabeli päised; EN pikemad sildid.

### B2. Üldine ligipääsetavus (WCAG 2.2 AA)
- axe-core (Playwright) kõigil lehtedel; käsitsi: ainult klaviatuur (fookusjärjekord, nähtav fookus, 2.4.11), ekraanilugeja (NVDA/VoiceOver) lühitest ühel diagrammil ja ühel loolehel, „skip to content", pealkirjahierarhia, maamärgid, `lang`.
- **Diagrammid:** iga SVG-l `role="img"` + `aria-label`/kokkuvõte ja samal lehel ligipääsetav tabel (sama andmestik, nagu praegu Figure kavandab); teave ei sõltu ainult värvist (joonestiil/otsasildid/mustrid); värvipimedussimulatsioon (deuteranoopia/protanoopia/tritanoopia).
- Puuteala ≥24×24 CSS px (2.5.8), hiireta toimiv kõik tooltip-teave (praegu `Plot.tip` pointeriga → klaviatuuri ja puutekäitumise alternatiiv).

### B3. Diagrammi-disaini kriteeriumid (hindamisskaala 0–2 iga punkti kohta)
1. Diagrammitüüp sobib küsimusega (aegrida = joon; osad = virn ainult kui ≤5–6 kategooriat; võrdlus = tulp nulltasemelt).
2. Telg nullist kus kodeering on pikkus (tulbad); katkestatud telg märgitud.
3. Tindi/andmesuhe, minimaalne kaunistus, otsene märgistus legendi asemel (≤4 seeriat).
4. Värv: ≤7 kategoorilist toont, järjestatud skaala järjestatud andmetele, tume režiim eraldi valideeritud.
5. **Ebakindlus on nähtav:** SMI on valimiuuring; suhteline viga (`rel_error_pct`) peab joonistuma veapaaridena/usaldusribana või vähemalt tooltipis; aegridade muutuste puhul hoiatus, kui muutus jääb vea piiresse (ära väida trendi, mida andmed ei toeta).
6. Päritolu: iga diagrammi all allikas + andmestiku nimi/versioon + märge „ümberarvutatud 2025 meetodiga" / „mudelipõhine" (badge).
7. Mobiilil loetav ilma horisontaalse kerimiseta; pealkiri väidab järelduse, alapealkiri ühikud.
8. Arvuvorming: ühikud alati, tuhandete eraldaja, komakohtade arv järjekindel, `fmt` ET/EN lokaadiga.

### B4. Lehtede kaupa
Avaleht (KPI-d, esimene ekraan), Uurija (filtrid, vaikeseis, URL-olek), Metoodika (valemid, definitsioonid, loetavus), Andmed (allalaadimine, metaandmed), Tabelid, Lood ×2, EN-vasted. Iga lehe kohta: 5-sekundi test („mis see leht on, mida peaksin tegema?"), esimese ekraani sisu, tühjad/laadimis-/veaseisundid.

### B5. Kasutatavuse test (kerge)
5 ülesannet (nt „leia metsamaa pindala Hiiumaal 2025 ja selle viga"; „võrdle raiemahtu ja juurdekasvu 2010–2024"), 3–5 inimest KAURist (mõõdik: õnnestumine, aeg, vead, SEQ); fikseeri tulemused ilma isikuandmeteta.

## C. Interaktiivsus ja kaart

### C1. Interaktiivsuse kriteeriumid (Shneiderman, Munzner)
Praegu: tip-hover, mõned filtrid Uurijas. Hinnatav ja lisatav, prioriteedi järjekorras:
1. **Tooltip** klaviatuuri- ja puutetoega (fookus diagrammil, nooleklahvid liiguvad punktide vahel, Esc sulgeb). Sisaldab väärtust, ühikut, viga, päritolu.
2. **Seeriate esiletõstmine** (hover/fookus legendil → ülejäänud hallid) ja seeriate sisse/välja lülitamine.
3. **Aastavahemiku valik** (brush või kaks liugurit) + „lähtesta"; muutuse väljund valitud vahemikule (abs. ja %, koos vea hinnanguga).
4. **Vaate vahetus:** absoluutne ↔ indekseeritud (baasaasta = 100) ↔ osakaal; joon ↔ tabel.
5. **Olek URL-is** (jagatavad lingid), allalaadimine (CSV/PNG/SVG) praeguse filtriga.
6. **Detailid nõudmisel:** klõps → paneel koos metaandmetega (definitsioon, allikas, tabeli nr).
Mittekriteeriumid: animatsioon pelgalt efektina; 3D; keerulised rattaliikumise/kerimise haaramised, mis segavad lehe kerimist.
Tehniline valik: jääda Observable Plot'i juurde (pointer/tip + väike vanilla JS), kuni vaja on brush-i või linkimist; D3 alles siis kui Plot ei jõua (sõltuvus põhjendada). Mõõdik: Interaction to Next Paint < 200 ms, esialgne JS lisakoormus ≤ ~30 kB gzip.

### C2. Kaardi valikud ja andmete teostatavus
**Piirang:** avalik repo, alaliste proovitükkide koordinaate ei avaldata; ainult agregeeritud tase. Olemasolev: `counties_2025` (24. tabel, 15 maakonda, pindala, metsamaa, metsasus, tagavara, tagavara/ha, hooldamata/piiratud metsa osakaal, `rel_error_pct`).

| Variant | Kirjeldus | Plussid | Miinused |
|---|---|---|---|
| K1 | **Koroplettkaart maakondade kaupa** (SVG, staatiline GeoJSON/TopoJSON → Plot `geo` mark või d3-geo) | Andmed olemas, väike sõltuvus, ligipääsetav (tabel kõrval), kiire, ei vaja välis-tile'e | Maakonnapiirid vajavad allikat ja litsentsi kontrolli; maakonna pindalad väga erinevad |
| K2 | Sümbolkaart (ringid maakonna keskpunktis, suurus = tagavara/ha, värv = osakaal) | Väldib suure ala visuaalset ülekaalu | Keerulisem lugeda; vajab keskpunkte (tuletatavad piirist) |
| K3 | Vektortile'idega interaktiivne kaart (MapLibre) | Suum/panoraam | Raske sõltuvus, tile-allikas (võrk, GDPR/IP, litsents), liigne selle detailitaseme jaoks; **ei soovita** |
| K4 | Väiksemad üksused (kihelkond/MAK, ruudustik) | Detailsem | SMI valim ei toeta: viga kasvab, plot-tasemele lähenemine → privaatsusrisk; **ei tehta** |

**Soovitus: K1** (+ K2 hiljem valikuliselt). Nõuded:
- Kuva **suhtelised** näitajad (metsasus %, tagavara m³/ha, mittemajandatud osakaal %), mitte kogusummad (need järgivad maakonna suurust). Kogusummad ainult tabelis/tulpdiagrammina.
- Jadaskaala (Viridis/ColorBrewer), 5 klassi, selge klassipiiride meetod (kvantiil vs võrdsed vahemikud — kirjuta põhjendus); legend ühikutega; tume režiim.
- **Ebakindlus kaardil:** `rel_error_pct` kas kattemustri, läbipaistvuse (bivariate/value-suppressing, Correll jt 2018 „Value-Suppressing Uncertainty Palettes") või kõrvaldiagrammi (tulbad veapaaridega) kaudu; vähemalt tooltip + tabel. Hiiumaa vea ~7,7% näitab, et naaberklasse ei tohi eristada, kui vead kattuvad.
- Ligipääsetavus: kaart ei ole ainus kanal; sorteeritav tabel + tulpdiagramm samade andmetega; klaviatuuriga valitavad maakonnad; `role="img"` + kokkuvõte.
- Päritolu: SMI 2025 maakonnatabel (nimi/versioon), piiriandmete allikas ja litsents (kandidaat: Maa- ja Ruumiamet halduspiirid; Natural Earth ei kata maakondi — **kontrolli** allikat ja litsentsi enne kasutamist, ära kopeeri tundmatu päritoluga faili); lihtsusta piire (mapshaper/topojson) ja säilita CRS-ülekanne: lähte EPSG:3301 → ekspordil 4326 (GeoJSON lon/lat), joonistus projektsioon L-EST97-ga sarnane (Plot/d3 `conicConformal` parameetritega — kontrolli) või 3857 vaikimisi; pane projektsiooni valik dokumenti.
- Saar-maakonnad (Hiiu, Saare), laiad veekogud (Peipsi, Võrtsjärv) – kontrolli, et pinna arvutus „v.a veekogud" ühtib sellega, mida kaart näitab; märgi.
- EN versioon: maakondade nimed mõlemas keeles.
**Valideerimine:** kaardi väärtused = `counties_2025` (automaattest: joonistatud klass ↔ väärtus), kõik 15 maakonda olemas, ükski maakond ilma andmeta, piirifaili kontrollsumma + allika viide `data/source/sources.yaml`-is.

## D. Testimise automatiseerimine (mida repos lisada)
- `site/tests/` Playwright: ekraanipildid (visuaalne regressioon ainult valitud vaadetel, tolerantsiga), axe-core, tekstinähtavuse skript (B1), lingikontroll (base path, EN), diagrammiandmete ↔ tabeli võrdlus (sama numbrid).
- Lighthouse CI (võimalusel; kasutab `/opt/pw-browsers/chromium`): Performance/Accessibility/Best-practices läved lehe kohta, ei asenda käsitsi ülevaatust.
- Pipeline: lisatesti käsitsi arvutatud kontrollväärtustest; mutatsioonikontroll valitud valideerijatel.
- Kõik uued dev-sõltuvused (Playwright, axe-core) põhjendatud ja ainult `devDependencies`.

## E. Tulemuste vorm
`docs/review-findings.md`: tabel (ID, PR/leht, seveerus, kirjeldus, tõend: rida/ekraanipilt, soovitus, staatus). Seveerus: **Blokeeriv** (vale arv, katkine leht, ligipääsetavuse takistus) · **Oluline** · **Nit**. Parandused PR-i kaupa; iga parandus viitab leiu ID-le.

## F. Lahtised küsimused KAURile
1. Kas viieaastase perioodi tähendus tabelis 23 on kinnitatud? 2. Kas tabeli 20 mahuvead ja tabeli 21 „kahjustatud" definitsioon on selgunud? 3. Kas maakonnakaart on soovitud kujul K1 (suhtelised näitajad + ebakindlus)? 4. Millise piiriallika ja litsentsiga maakonnad? 5. Kas kasutajatest 3–5 inimest saab usability-testiks?

## G. Hinnang
A ~ 1 sessioon PR-i kohta (väiksemad kiiremini); B1–B2 automaatskriptid ~ 1 sessioon; C1 ~ 1–2 sessiooni; C2 (K1) ~ 1 sessioon + piiriallika selgitamine. Alusta B1-st (kasutaja teatatud viga), kuna see on kõige odavam ja nähtavam.

## Teostus: interaktiivsuse API (PR "chart interactivity", 2026-12-18)

Jagatud diagrammikomponent (`site/src/scripts/charts.ts` + `chart-controls.ts`) annab igale `renderSpec(el, spec)` diagrammile automaatselt:

- **Legend filtrina**: mitme seeriaga diagrammidel (`line`, `area-stack`, `bar-stack`, `grouped-bar`) on legendi nupud (`aria-pressed`); vähemalt üks seeria jääb nähtavale. Plot'i enda legend asendatakse.
- **Aastavahemik**: kui x on ≥8 aastat (`line`, `area-stack`, `bar-stack`, `facets`), kuvatakse „Algus/Lõpp" valikud ja „Lähtesta".
- **Klaviatuur ja ekraanilugeja**: diagrammi ala on fokuseeritav (`tabindex=0`, `role=group`), nooleklahvid/Home/End liigutavad kursorit, Esc tühistab; kursoriasukoht kuvatakse elavas lugemis-reas (`aria-live=polite`) ja joonisel on punktiirjoon (`line`, `area-stack`, `bar-stack`).
- Olek (peidetud seeriad, vahemik, kursor) elab `WeakMap<HTMLElement, ViewState>`-is; uus `spec`-objekt lähtestab oleku, suuruse muutmine mitte.
- Uue diagrammi tegijale: ära lisa omaenda legendi (`color.legend`) ega `role="img"`-i konteinerile; anna `spec.order`, `spec.labels`, `spec.colors` ja `spec.digits`. Vead (`err`) on absoluutsed poolilatused. Tooltip-värvid tulevad CSS-ist (`--tooltip-*`).
- Veel tegemata: seeria esiletõstmine hoverile, brush-valik hiirega, olek URL-is, PNG/SVG eksport.
