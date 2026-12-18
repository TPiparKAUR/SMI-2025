#!/usr/bin/env node
/**
 * Browser smoke test of the built site (dist/): serves dist under the site base path and,
 * for every page, checks HTTP 200, console errors, failed requests, ET/EN page pairs
 * (hreflang), internal links and anchors, and runs axe-core (WCAG 2.0-2.2 A/AA tags) in
 * light and dark colour schemes at desktop and phone widths.
 *
 *   npm run build && npm run check:site            (CHROMIUM_PATH=/path/to/chrome to override)
 *   node scripts/check-site.mjs --shots=/tmp/shots  (also writes full-page screenshots)
 *
 * Exit code 1 on any violation. Needs devDependencies `playwright` and `axe-core`.
 */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, mkdirSync, readdirSync } from "node:fs";
import { join, extname } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { chromium } from "playwright";

const require = createRequire(import.meta.url);
const axeSource = readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
const DIST = fileURLToPath(new URL("../dist", import.meta.url));
const BASE = "/SMI-2025";
const shots = process.argv.find((a) => a.startsWith("--shots="))?.slice(8);
const MIME = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".svg": "image/svg+xml", ".csv": "text/csv", ".parquet": "application/octet-stream" };

if (!existsSync(DIST)) {
  console.error("dist/ not found: run `npm run build` first");
  process.exit(2);
}

/** Absolute paths (with BASE) of every HTML page in dist. */
function pagesOf(dir = DIST, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) pagesOf(p, out);
    else if (name === "index.html") out.push(`${BASE}${p.slice(DIST.length, -"index.html".length)}`);
  }
  return out.sort();
}

function resolveFile(urlPath) {
  if (!urlPath.startsWith(BASE)) return null;
  const rel = decodeURIComponent(urlPath.slice(BASE.length)) || "/";
  let file = join(DIST, rel);
  if (!file.startsWith(DIST)) return null;
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  return existsSync(file) ? file : null;
}

const server = createServer((req, res) => {
  const file = resolveFile(new URL(req.url, "http://x").pathname);
  if (!file) {
    res.writeHead(404).end("not found");
    return;
  }
  res.writeHead(200, { "content-type": MIME[extname(file)] ?? "application/octet-stream" }).end(readFileSync(file));
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const origin = `http://127.0.0.1:${server.address().port}`;

const failures = [];
const fail = (page, msg) => failures.push(`${page}: ${msg}`);
const pages = pagesOf();
const pageSet = new Set(pages);
console.log(`Checking ${pages.length} pages at ${origin}${BASE}/`);

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, args: ["--no-sandbox"] });
const VIEWS = [
  { name: "desktop", viewport: { width: 1280, height: 900 } },
  { name: "phone", viewport: { width: 390, height: 844 } },
];

for (const scheme of ["light", "dark"]) {
  for (const view of VIEWS) {
    const ctx = await browser.newContext({ viewport: view.viewport, colorScheme: scheme });
    const page = await ctx.newPage();
    const external = [];
    page.on("console", (m) => m.type() === "error" && fail(`${view.name}/${scheme}`, `console error: ${m.text()}`));
    page.on("pageerror", (e) => fail(`${view.name}/${scheme}`, `page error: ${e.message}`));
    page.on("requestfailed", (r) => fail(`${view.name}/${scheme}`, `request failed: ${r.url()}`));
    page.on("request", (r) => { if (!r.url().startsWith(origin) && !r.url().startsWith("data:")) external.push(r.url()); });
    for (const path of pages) {
      const tag = `${path} [${view.name}/${scheme}]`;
      const resp = await page.goto(origin + path, { waitUntil: "networkidle" });
      if (!resp || resp.status() !== 200) { fail(tag, `HTTP ${resp?.status()}`); continue; }
      if (!(await page.getAttribute("html", "lang"))) fail(tag, "missing <html lang>");
      if (!(await page.title())) fail(tag, "empty <title>");
      if ((await page.locator("h1").count()) !== 1) fail(tag, "page must have exactly one <h1>");
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (overflow > 1) fail(tag, `horizontal overflow ${overflow}px`);

      if (view.name === "desktop" && scheme === "light") {
        // ET/EN pairs and internal links are independent of view and scheme: check once.
        const alts = await page.$$eval("link[rel=alternate][hreflang]", (ls) => ls.map((l) => [l.hreflang, new URL(l.href).pathname]));
        for (const lang of ["et", "en"]) {
          const alt = alts.find(([l]) => l === lang);
          if (!alt) fail(tag, `no hreflang=${lang} alternate`);
          else if (!pageSet.has(alt[1].endsWith("/") ? alt[1] : `${alt[1]}/`)) fail(tag, `hreflang=${lang} target missing: ${alt[1]}`);
        }
        const links = await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href")));
        for (const href of new Set(links)) {
          if (/^(mailto:|tel:|javascript:)/.test(href)) continue;
          const u = new URL(href, origin + path);
          if (u.origin !== origin) continue;
          const file = resolveFile(u.pathname);
          if (!file) { fail(tag, `broken link ${href}`); continue; }
          if (u.hash.length > 1 && extname(file) === ".html") {
            const html = readFileSync(file, "utf8");
            const id = decodeURIComponent(u.hash.slice(1));
            if (!html.includes(`id="${id}"`)) fail(tag, `missing anchor ${href}`);
          }
        }
      }

      await page.evaluate(axeSource);
      const result = await page.evaluate(() =>
        // eslint-disable-next-line no-undef
        axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] } }),
      );
      for (const v of result.violations) {
        const where = v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ");
        fail(tag, `axe ${v.id} (${v.impact}): ${v.help} → ${where}${v.nodes.length > 3 ? ` (+${v.nodes.length - 3})` : ""}`);
      }
      if (shots) {
        mkdirSync(shots, { recursive: true });
        const slug = path.replace(BASE, "").replace(/\//g, "_") || "_";
        await page.screenshot({ path: join(shots, `${view.name}-${scheme}${slug}.png`), fullPage: true });
      }
    }
    if (external.length) console.log(`note (${view.name}/${scheme}): external requests: ${[...new Set(external)].join(", ")}`);
    await ctx.close();
  }
}
await browser.close();
server.close();

if (failures.length) {
  const unique = [...new Set(failures)];
  console.error(`\n${unique.length} problem(s):`);
  for (const f of unique) console.error(` - ${f}`);
  process.exit(1);
}
console.log("OK: no problems found.");
