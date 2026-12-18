#!/usr/bin/env node
/**
 * WCAG 2.2 contrast check of the design tokens (no dependencies).
 * Parses src/styles/tokens.css (light = first :root block, dark = block inside the
 * prefers-color-scheme: dark media query) and tests the pairs below.
 * Exit code 1 on any failure, so it can run in CI.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const css = readFileSync(fileURLToPath(new URL("../src/styles/tokens.css", import.meta.url)), "utf8");
const manualStart = css.indexOf(':root[data-theme="dark"]');
const mediaStart = css.indexOf("prefers-color-scheme: dark");
const darkStart = manualStart;
const norm = (t) => JSON.stringify(Object.entries(parse(t)));
if (manualStart < 0 || mediaStart < manualStart) throw new Error("tokens.css: expected manual dark block before the prefers-color-scheme block");
const parse = (block) => Object.fromEntries([...block.matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6})\b/g)].map((m) => [m[1], m[2]]));
const light = parse(css.slice(0, darkStart));
const dark = { ...light, ...parse(css.slice(manualStart, mediaStart)) };
if (norm(css.slice(manualStart, mediaStart)) !== norm(css.slice(mediaStart))) {
  console.error('FAIL: the [data-theme="dark"] block and the prefers-color-scheme: dark block differ');
  process.exit(1);
}

const lum = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

// [foreground, background, minimum ratio, use]. 4.5 = body text, 3 = large text / UI components.
const PAIRS = [
  ["ink", "bg", 4.5, "body text"],
  ["ink", "bg-soft", 4.5, "text on soft panels"],
  ["ink", "surface", 4.5, "text in cards"],
  ["ink-soft", "bg", 4.5, "secondary text"],
  ["ink-soft", "bg-soft", 4.5, "secondary text on panels"],
  ["ink-soft", "surface", 4.5, "secondary text in cards"],
  ["accent", "bg", 4.5, "links"],
  ["accent", "bg-soft", 4.5, "links on panels"],
  ["accent", "surface", 4.5, "links in cards"],
  ["accent-hover", "bg", 4.5, "link hover"],
  ["on-accent", "accent", 4.5, "primary button label"],
  ["ink", "accent-soft", 4.5, "badge / current nav"],
  ["ink", "warn-soft", 4.5, "warning badge"],
  ["warn", "bg", 4.5, "warning text"],
  ["ink", "danger-soft", 4.5, "error panel"],
  ["danger", "bg", 4.5, "error text"],
  ["ink", "info-soft", 4.5, "info panel"],
  ["info", "bg", 4.5, "info text"],
  ["tooltip-ink", "tooltip-bg", 7, "chart tooltip text"],
  ["rule-strong", "bg", 3, "control borders"],
  ["focus", "bg", 3, "focus ring"],
  ["focus", "bg-soft", 3, "focus ring on panels"],
  ["accent", "bg", 3, "accent graphics"],
];

let failed = 0;
for (const [mode, t] of [["light", light], ["dark", dark]]) {
  for (const [fg, bg, min, use] of PAIRS) {
    if (!t[fg] || !t[bg]) { console.error(`MISSING token ${fg} or ${bg} (${mode})`); failed++; continue; }
    const r = ratio(t[fg], t[bg]);
    const ok = r >= min;
    if (!ok) failed++;
    console.log(`${ok ? "ok  " : "FAIL"} ${mode.padEnd(5)} ${fg} on ${bg}: ${r.toFixed(2)} (min ${min}) ${use}`);
  }
}
console.log(failed ? `\n${failed} failing pair(s)` : "\nAll pairs pass");
process.exit(failed ? 1 : 0);
