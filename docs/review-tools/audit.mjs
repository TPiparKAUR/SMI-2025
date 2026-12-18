// Throwaway review script (not production code): visible-text, contrast, overflow audit.
// Usage: node audit.mjs <baseUrl> <outDir> <path>...  (playwright resolved from /opt/node-tools)
import { createRequire } from "node:module";
const { chromium } = createRequire("/opt/node-tools/")("playwright");
import fs from "node:fs";

const [base, outDir, ...paths] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch();
const results = [];

const probe = () => {
  const parse = (c) => {
    const m = c.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const [r, g, b, a = 1] = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
    return { r, g, b, a };
  };
  const over = (top, bot) => {
    const a = top.a + bot.a * (1 - top.a);
    if (a === 0) return { r: 0, g: 0, b: 0, a: 0 };
    const f = (t, b2) => (t * top.a + b2 * bot.a * (1 - top.a)) / a;
    return { r: f(top.r, bot.r), g: f(top.g, bot.g), b: f(top.b, bot.b), a };
  };
  const lum = ({ r, g, b }) => {
    const f = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const ratio = (a, b) => {
    const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
    return (x + 0.05) / (y + 0.05);
  };
  const bgOf = (el) => {
    const chain = [];
    for (let e = el; e; e = e.parentElement) chain.push(e);
    let bg = { r: 255, g: 255, b: 255, a: 0 };
    const canvas = parse(getComputedStyle(document.documentElement).backgroundColor);
    for (const e of chain) {
      const c = parse(getComputedStyle(e).backgroundColor);
      if (c && c.a > 0) bg = over(bg, c);
      if (bg.a >= 1) break;
    }
    return bg.a >= 1 ? bg : over(bg, canvas && canvas.a ? canvas : { r: 255, g: 255, b: 255, a: 1 });
  };
  const issues = [];
  const vw = document.documentElement.clientWidth;
  if (document.documentElement.scrollWidth > vw + 1)
    issues.push({ type: "page-h-scroll", detail: `${document.documentElement.scrollWidth}>${vw}` });
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  for (let n; (n = walker.nextNode()); ) {
    const t = n.textContent.trim();
    const el = n.parentElement;
    if (!t || !el || seen.has(el)) continue;
    if (["SCRIPT", "STYLE"].includes(el.tagName)) continue;
    seen.add(el);
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    if (el.closest(".sr-only") || el.closest("details:not([open]) > :not(summary)")) continue;
    const fg0 = parse(el instanceof SVGElement ? cs.fill : cs.color);
    if (!fg0) continue;
    const bg = bgOf(el);
    const fg = over({ ...fg0, a: fg0.a * Number(cs.opacity) }, bg);
    const size = parseFloat(cs.fontSize);
    const bold = Number(cs.fontWeight) >= 700;
    const large = size >= 24 || (size >= 18.66 && bold);
    const cr = ratio(fg, bg);
    if (cr < (large ? 3 : 4.5))
      issues.push({ type: "contrast", ratio: +cr.toFixed(2), text: t.slice(0, 40), tag: el.tagName, cls: el.className?.baseVal ?? el.className });
    if (size < 12) issues.push({ type: "small-font", size, text: t.slice(0, 40) });
    if (el instanceof SVGElement) {
      const svg = el.ownerSVGElement;
      const sr = svg?.getBoundingClientRect();
      if (sr && (r.left < sr.left - 1 || r.right > sr.right + 1 || r.top < sr.top - 1 || r.bottom > sr.bottom + 1))
        issues.push({ type: "svg-text-clipped", text: t.slice(0, 40), by: Math.round(Math.max(sr.left - r.left, r.right - sr.right)) });
    } else if (el.scrollWidth > el.clientWidth + 2 && cs.overflowX !== "visible" && !el.closest(".table-scroll"))
      issues.push({ type: "text-overflow-clipped", text: t.slice(0, 40) });
    if (r.right > vw + 1 && !el.closest(".table-scroll") && !(el instanceof SVGElement))
      issues.push({ type: "offscreen-right", text: t.slice(0, 40), right: Math.round(r.right) });
  }
  // overlapping SVG labels inside each chart
  document.querySelectorAll("svg").forEach((svg, i) => {
    const boxes = [...svg.querySelectorAll("text")].map((t) => ({ t: t.textContent.trim(), r: t.getBoundingClientRect() })).filter((b) => b.t && b.r.width);
    for (let a = 0; a < boxes.length; a++)
      for (let b = a + 1; b < boxes.length; b++) {
        const A = boxes[a].r, B = boxes[b].r;
        if (A.left < B.right - 1 && B.left < A.right - 1 && A.top < B.bottom - 1 && B.top < A.bottom - 1)
          issues.push({ type: "svg-labels-overlap", svg: i, a: boxes[a].t.slice(0, 25), b: boxes[b].t.slice(0, 25) });
      }
  });
  return issues;
};

for (const p of paths) {
  for (const scheme of ["light", "dark"]) {
    for (const width of (process.env.WIDTHS ?? "360,768,1280").split(",").map(Number)) {
      const ctx = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: scheme });
      const page = await ctx.newPage();
      const errors = [];
      page.on("pageerror", (e) => errors.push(String(e)));
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
      page.on("requestfailed", (r) => errors.push("requestfailed " + r.url()));
      await page.goto(base + p, { waitUntil: "load" });
      await page.waitForTimeout(400);
      const issues = await page.evaluate(probe);
      const slug = `${p.replace(/\W+/g, "_")}-${scheme}-${width}`;
      if (width !== 768) await page.screenshot({ path: `${outDir}/${slug}.png`, fullPage: true });
      const charts = await page.evaluate(() => ({ containers: document.querySelectorAll("[data-chart]").length, rendered: document.querySelectorAll("[data-chart] svg").length }));
      results.push({ path: p, scheme, width, charts, errors, issues });
      await ctx.close();
    }
  }
}
fs.writeFileSync(`${outDir}/results.json`, JSON.stringify(results, null, 1));
for (const r of results) {
  const by = {};
  for (const i of r.issues) by[i.type] = (by[i.type] ?? 0) + 1;
  console.log(r.path, r.scheme, r.width, JSON.stringify(r.charts), "errors:", r.errors.length, JSON.stringify(by));
}
