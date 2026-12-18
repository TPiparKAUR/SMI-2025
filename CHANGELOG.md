# Muudatuste logi / Changelog

## Avaldamata

- Detailide lehe joonised mobiilis: iga joonis joonistatakse lisaks kitsa vaatekasti (340) variandina, mille tekst on 390 px ekraanil ≥12 px (varem ~6 px); lülitus konteineripäringuga (≤560 px). Töölaua joonised muutumatud.

- Maakonnakaardi hall taustakaart (Maa- ja Ruumiameti WMS `hallkaart`, EPSG:3301). Laetakse otse
  külastaja brauserisse alles kaardi nähtavale tulekul ja on välja lülitatav; jaluse märkus täpsustatud
  (üks kolmanda osapoole päring).

- Sisuparandused (audit 2026-12): metoodika §3 ei nimeta enam mõõtmisakna aastaid (D10), skeem kasutab suhtelisi aastaid;
  meetodimuutuse mõjunumbrid seotud allika sõnastusega (uus vs praegune mudel, 12–15% aruande sõnastuses);
  avalehe tagavara märge ja pealkiri ilma allikata väideteta; maakonnakaardi vea märkus (suhteline viga → absoluutne);
  sisemine sõnastus („kui KAUR kinnitab“) lugejasõbralikuks; `CITATION.cff` litsents ainult koodile;
  `datapackage.json` litsents viitab `LICENSE-DATA.md`-le; Põldveer jt autorite loend täielik.

- Maakondade kaart avalehel (metsasus, hektaritagavara, mittemajandatava metsa osakaal; kvintiilid, tabel ja
  klaviatuuriga loetav). Piirid: Maa- ja Ruumiamet (EHAK), vt `docs/county-boundaries.md`.
- Diagrammid: legend seeriate filtrina, aastavahemiku valik, klaviatuuriga liigutatav kursor koos
  ekraanilugejale loetava väljundiga (`chart-controls.ts`).
- Parandus (ülevaatuse leiud C-01, C-02): tabelite 13 ja 15 „Kokku“ rida (`age_class = total`, koos
  suhtelise veaga) on nüüd andmestikes; tabeli 19 surnud puidu osakaalu veerg on uus näitaja
  `deadwood_share_of_stock` (surnud puidu osa elusa ja surnud puidu tagavarast; esialgne ülevaatuse
  hinnang, et see on suhteline viga, oli vale). Andmestikud `age_species_2025`,
  `stock_per_ha_age_2025`, `tree_species_stock_2025` said lisaridu.

- Leht „Detailid“ (`/detailid/`, `/en/details/`): tagavara ja 2025. a viga, muutus vs vea suurusjärk, raie/tagavara/juurdekasv (ajutine), meetodimuutuse kohatäitja, omand, viga näitajati, aruandluse maatriks; katvusmaatriks `docs/personas/coverage.md`.
- KKK ja aruandluse vastavustabel (metoodika §8–9), raie ja tagavara tabel avalehel, prindivaade ja pealkirjade püsilingid.

- Staatuse ja vastutuse lõik, versiooniriba, andmelitsentsi kohatäitja, avatud otsuste fail; ausamad pealkirjad ja vea selgitus.
- Lood (`/lood/`): „Surnud puit Eesti metsas“ (tabel 20) ja „Elurikkuse tingimused“
  (tabelid 4, 5, 21, 31) kerimisjutustusena; `smi-pipeline stories` loeb lehed 5, 20 ja 21.
  Surnud puidu hektarikohane maht on tuletatud näitaja (viga arvutamata). Kirjandusviited
  on avatud ja kontrollitud 2026-12-18.
- Brauserikontroll `npm run check:site` (Playwright + axe-core WCAG 2.2 AA, ET/EN lehepaarid, sisemised lingid, ankrud), CI-s;
  keelelüliti ligipääsetav nimi sisaldab nähtavat teksti („EN: English“); Allikate lehe video nupp kasutab `.btn` stiili
  (tumeda režiimi kontrast); Dependabot (kord kuus: Actions, npm, uv); `CHANGELOG.md merge=union`.

## 0.1.0 – 2026-12-17

- Andmetorustik: SMI 2025 tulemuste failist 15 korrastatud andmestikku (tabelid 1, 2, 4,
  24 ja aegread 25–35), päritolusildid, kooskõlakontrollid ja kontrollnumbrite testid.
- Veebilehe karkass (Astro + Observable Plot) ja GitHub Pagesi avaldamine.
