# Saidi automaatkontrollid

| Käsk (kataloogis `site/`) | Mida kontrollib | CI |
|---|---|---|
| `npm run check` | Astro/TypeScript tüübid | jah |
| `npm run check:contrast` | disainitokenite kontrastipaarid (WCAG 1.4.3 / 1.4.11) | jah |
| `npm run build && npm run check:site` | ehitatud lehed brauseris | jah |

`check:site` (`scripts/check-site.mjs`) serveerib `dist/` baasteel `/SMI-2025` ja käib läbi kõik lehed
heledas ja tumedas värviskeemis, 1280 px ja 390 px laiusel:

- HTTP 200, konsoolivead, ebaõnnestunud päringud, `<html lang>`, `<title>`, täpselt üks `<h1>`;
- horisontaalne kerimine (`scrollWidth` > vaateava);
- ET/EN lehepaar: `hreflang`-alternatiivid olemas ja sihtleht ehitatud;
- sisemised lingid ja ankrud (`#id`) on olemas;
- axe-core sildid `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`, `best-practice` (sh sihtmärgi suurus 24 px, nimes sisalduv nähtav silt).

Kohalikult: `CHROMIUM_PATH=/tee/chrome npm run check:site` (või `npx playwright install chromium`).
`node scripts/check-site.mjs --shots=/tmp/shots` salvestab ka täislehe ekraanipildid.

Piirid: axe leiab ligikaudu kolmandiku ligipääsetavuse probleemidest. See ei asenda ekraanilugeja ja klaviatuuriga läbikäimist,
värvipimeduse simulatsiooni ega kasutajatesti. Väliseid linke (YouTube, DOI-d) ei kontrollita.
