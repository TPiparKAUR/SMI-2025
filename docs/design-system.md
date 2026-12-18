# Design system

Single source: `site/src/styles/tokens.css` (tokens) and `site/src/styles/global.css` (base + components).
Nothing on the site should hardcode a colour, font size or spacing that exists as a token.

## Principles

- Text contrast WCAG 2.2 AA (4.5:1; 3:1 for large text, control borders, focus ring), in light and dark mode.
  `npm run check:contrast` (also in CI) parses `tokens.css` and fails on any listed pair below the minimum.
- Meaning is never carried by colour alone (badges and callouts have text; chart series have direct labels or legend + table).
- Body text 17px, nothing below 13px (`--text-xs`, chart axes and badges only). Line length `--measure` (68ch).
- Touch targets at least 44px (`--tap`). Visible focus ring (`--focus`, 3px). Reduced motion respected.
- Dark mode: header toggle cycles system → light → dark (`data-theme` on `<html>`, saved in localStorage `smi-theme`, set by an inline head script before first paint). No attribute = follow `prefers-color-scheme`. Every colour token has a dark value; the `[data-theme="dark"]` and media-query dark blocks in `tokens.css` must stay identical (`check:contrast` fails otherwise). Charts redraw on the `themechange` window event; read colours via CSS variables, not hex.

## Tokens

| Group | Tokens |
| --- | --- |
| Surfaces | `--bg`, `--bg-soft`, `--surface`, `--surface-raised`, `--rule` (decorative), `--rule-strong` (controls) |
| Text | `--ink`, `--ink-soft`, `--on-accent` (text on `--accent` fills) |
| Brand / status | `--accent`, `--accent-hover`, `--accent-soft`; `--warn`, `--danger`, `--info` each with `-soft` background; `--focus` |
| Chart chrome | `--chart-grid`, `--tooltip-bg`, `--tooltip-ink`, `--tooltip-rule` |
| Type | `--font`, `--font-mono`, `--text-xs/sm/base/lg`, `--text-h1/h2/h3`, `--leading-*`, `--weight-*` |
| Space | `--s-1…--s-8` (4px grid); legacy `--space` = 8px |
| Shape / layer | `--radius`, `--radius-sm`, `--border`, `--shadow-pop`, `--measure`, `--wide`, `--tap`, `--z-header`, `--z-pop` |

Rules of thumb: use `--ink`/`--ink-soft` for text, never `opacity` on text; use `--on-accent` (not `#fff`) on accent fills,
because the dark-mode accent is light. In SVG use `style="fill:var(--ink-soft)"` or `currentColor`.

Categorical chart colours (species, owner, …) stay in `site/src/lib/palette.ts` (Okabe–Ito, colour-vision safe) and are
chart data colours, not text colours. They are used as fills/lines only and every series is labelled.

## Components

| Class | Use |
| --- | --- |
| `.btn`, `.btn.secondary` | Buttons (download, actions). Use real `<button>` / `<a>` |
| `select`, `input[type=text/search/number]` | Form controls, styled globally |
| `.card` | Bordered surface for grouped content |
| `.note`, `.note.info/.warn/.danger` | Callouts; start with a bold lead-in word |
| `.badge`, `.badge.recomputed` | Data provenance labels |
| `details.disclosure` | FAQ / expandable item |
| `dl.defs` | Glossary: `<dt>` term, `<dd>` meaning |
| `.media-frame` | 16:9 iframe (e.g. video embed) |
| `table.data` | Numeric tables, tabular figures, text left / numbers right |
| `.chart-export` | Per-chart download row (CSV/SVG/PNG, copy link); `.is-dim` dims non-highlighted series marks |
| `.chart-tip` | Tooltip surface: uses `--tooltip-*`, contrast ≥ 7:1 (charts.ts owns its use) |
| `.lead`, `.muted`, `.num`, `.prose`, `.wrap`, `.grid-2`, `.grid-kpi` | Typography and layout helpers |

## Changing a colour

1. Edit the value in the light and dark block of `tokens.css`.
2. `cd site && npm run check:contrast`. Add a new pair to `PAIRS` in `scripts/check-contrast.mjs` when you introduce a new text/background combination.
3. Look at the page in both colour schemes.

## Known limits

- Chart internals (`scripts/charts.ts`, `Figure.astro`) are not restyled here; they should read the `--tooltip-*` and `--chart-grid` tokens.
- Contrast of the categorical palette against backgrounds is not tested by the script (fills only).
