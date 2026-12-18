/**
 * Per-chart export: CSV of the displayed data, SVG and PNG of the figure, and a share link.
 * Every file carries title, source, provenance and the data-licence status, because a chart
 * that leaves the page loses the caption that explains it.
 */
import { seriesOf, shareUrl, visibleData, type ViewState } from "./chart-controls";
import type { Point, Spec } from "./charts";

const TEXT = {
  et: {
    group: "Laadi alla",
    csv: "CSV",
    svg: "SVG",
    png: "PNG",
    link: "Kopeeri link",
    copied: "Link on kopeeritud.",
    copyFail: "Kopeerimine ei õnnestunud, link: ",
    done: "Fail on allalaadimiseks valmis: ",
    pngFail: "PNG loomine ebaõnnestus, proovi SVG-d.",
    year: "Aasta",
    category: "Kategooria",
    series: "Seeria",
    value: "Väärtus",
    err: "Veapiir ±",
    errNote: "Veapiir on joonisel kasutatud veariba poollaius väärtusega samas ühikus.",
    licence: "Andmete litsents: Keskkonnaagentuur ei ole litsentsi kinnitanud (seisuga 2026-12-17). Kasuta allikale viidates.",
    cite: "Viide: Keskkonnaagentuur. Statistiline metsainventuur (SMI) 2025. Keskkonnaportaal, 2026.",
    source: "Allikas",
    provenance: "Andmete olemus",
    selection: "Näidatud valik",
    hidden: "peidetud seeriad",
    years: "aastad",
    exported: "Eksporditud (UTC)",
    page: "Leht",
    fallbackSource: "Keskkonnaagentuur, SMI 2025 tulemused",
  },
  en: {
    group: "Download",
    csv: "CSV",
    svg: "SVG",
    png: "PNG",
    link: "Copy link",
    copied: "Link copied.",
    copyFail: "Could not copy, link: ",
    done: "File ready: ",
    pngFail: "Could not create the PNG; try the SVG.",
    year: "Year",
    category: "Category",
    series: "Series",
    value: "Value",
    err: "Error margin ±",
    errNote: "The error margin is the half-width of the error bar drawn in the chart, in the same unit as the value.",
    licence: "Data licence: not confirmed by the Estonian Environment Agency (as of 2026-12-17). Cite the source when reusing.",
    cite: "Citation: Keskkonnaagentuur. Statistiline metsainventuur (SMI) 2025. Keskkonnaportaal, 2026.",
    source: "Source",
    provenance: "Data nature",
    selection: "Selection shown",
    hidden: "hidden series",
    years: "years",
    exported: "Exported (UTC)",
    page: "Page",
    fallbackSource: "Keskkonnaagentuur, SMI 2025 results",
  },
} as const;

const lang = () => (document.documentElement.lang === "en" ? "en" : "et");

interface Meta {
  id: string;
  title: string;
  source: string;
  provenance: string;
}

/** Caption facts are read from the figure that wraps the chart, so they never drift from what is shown. */
function metaOf(host: HTMLElement): Meta {
  const t = TEXT[lang()];
  const id = host.dataset.chart ?? host.id ?? "chart";
  const fig = host.closest("figure");
  const title = fig?.querySelector("h3")?.textContent?.replace(/\s*#\s*$/, "").trim() ?? document.querySelector("h1")?.textContent?.trim() ?? document.title;
  const badge = fig?.querySelector(".badge")?.textContent?.trim() ?? "";
  const src = fig?.querySelector("figcaption .muted")?.textContent?.trim().replace(/^[^:]+:\s*/, "") ?? t.fallbackSource;
  return { id, title, source: src, provenance: badge };
}

const isYears = (spec: Spec) => spec.data.every((d) => /^\d{4}$/.test(String(d.x)));

function unitOf(spec: Spec): string {
  return (spec.kind === "hbar-error" ? spec.xLabel : spec.yLabel) ?? "";
}

function metaLines(host: HTMLElement, state: ViewState): string[] {
  const t = TEXT[lang()];
  const m = metaOf(host);
  const sel: string[] = [];
  if (state.hidden.size) sel.push(`${t.hidden}: ${[...state.hidden].map((s) => state.spec.labels?.[s] ?? s).join(", ")}`);
  if (state.from !== undefined || state.to !== undefined) sel.push(`${t.years}: ${state.from ?? "…"}–${state.to ?? "…"}`);
  const lines = [m.title, `${t.source}: ${m.source}`];
  if (m.provenance) lines.push(`${t.provenance}: ${m.provenance}`);
  if (sel.length) lines.push(`${t.selection}: ${sel.join("; ")}`);
  lines.push(t.licence, t.cite);
  return lines;
}

const csvCell = (v: string | number): string => {
  const s = String(v);
  return /[",\n\r]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s;
};

/** CSV of the data currently displayed. Comment lines start with `#` (pandas: comment="#"). */
export function buildCsv(host: HTMLElement, state: ViewState): string {
  const t = TEXT[lang()];
  const { spec } = state;
  const data: Point[] = visibleData(state);
  const unit = unitOf(spec);
  const hasSeries = data.some((d) => d.series && d.series !== "all");
  const hasErr = data.some((d) => d.err !== undefined);
  const head = [isYears(spec) ? t.year : spec.kind === "hbar-error" ? t.category : (spec.xLabel ?? t.category)];
  if (hasSeries) head.push(t.series);
  head.push(unit ? `${t.value} (${unit})` : t.value);
  if (hasErr) head.push(unit ? `${t.err} (${unit})` : t.err);
  const rows = data.map((d) => {
    const row: (string | number)[] = [d.x];
    if (hasSeries) row.push(d.series ? (spec.labels?.[d.series] ?? d.series) : "");
    row.push(d.y);
    if (hasErr) row.push(d.err ?? "");
    return row;
  });
  const comments = [...metaLines(host, state), ...(hasErr ? [t.errNote] : []), `${t.page}: ${location.origin}${location.pathname}`, `${t.exported}: ${new Date().toISOString()}`];
  return `\uFEFF${comments.map((c) => `# ${c}`).join("\n")}\n${[head, ...rows].map((r) => r.map(csvCell).join(",")).join("\n")}\n`;
}

const NS = "http://www.w3.org/2000/svg";

function wrapText(text: string, maxChars: number): string[] {
  const out: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    if (line && `${line} ${word}`.length > maxChars) {
      out.push(line);
      line = word;
    } else line = line ? `${line} ${word}` : word;
  }
  if (line) out.push(line);
  return out;
}

/** Self-contained SVG: title, the chart with resolved colours, a series legend and the source/licence footer. */
export function buildSvg(host: HTMLElement, state: ViewState, chart: SVGSVGElement): { svg: SVGSVGElement; width: number; height: number } {
  const css = getComputedStyle(host);
  const ink = css.color;
  const bg = getComputedStyle(document.body).backgroundColor || "#fff";
  const font = css.fontFamily;
  const w = Number(chart.getAttribute("width")) || chart.clientWidth || 640;
  const h = Number(chart.getAttribute("height")) || chart.clientHeight || 320;
  const pad = 16;
  const inner = chart.cloneNode(true) as SVGSVGElement;
  inner.removeAttribute("aria-hidden");
  inner.querySelectorAll('.chart-marker, [aria-label="tip"]').forEach((n) => n.remove());
  inner.querySelectorAll(".is-dim").forEach((n) => n.classList.remove("is-dim"));
  inner.removeAttribute("data-hl");
  inner.style.color = ink;
  inner.style.fontFamily = font;
  inner.setAttribute("x", String(pad));

  const W = w + pad * 2;
  const maxChars = Math.floor((W - pad * 2) / 6.4);
  const t = TEXT[lang()];
  const [title, ...rest] = metaLines(host, state);
  const titleLines = wrapText(title!, Math.floor((W - pad * 2) / 8));
  const footer = rest.flatMap((l) => wrapText(l, maxChars));
  let y = pad;
  const out = document.createElementNS(NS, "svg");
  const text = (s: string, size: number, weight: string, yy: number, x = pad) => {
    const n = document.createElementNS(NS, "text");
    n.setAttribute("x", String(x));
    n.setAttribute("y", String(yy));
    n.setAttribute("font-size", String(size));
    n.setAttribute("font-weight", weight);
    n.setAttribute("fill", ink);
    n.textContent = s;
    return n;
  };
  const items: SVGElement[] = [];
  for (const l of titleLines) {
    y += 20;
    items.push(text(l, 15, "700", y));
  }
  y += 8;
  inner.setAttribute("y", String(y));
  y += h + 6;

  const series = seriesOf(state.spec).filter((s) => !state.hidden.has(s));
  const direct = state.spec.kind === "facets" || (state.spec.kind === "line" && series.length <= 4);
  if (series.length > 1 && !direct) {
    let x = pad;
    y += 14;
    for (const s of series) {
      const label = state.spec.labels?.[s] ?? s;
      const need = 20 + label.length * 6.8 + 14;
      if (x + need > W - pad && x > pad) {
        x = pad;
        y += 18;
      }
      const r = document.createElementNS(NS, "rect");
      for (const [k, v] of Object.entries({ x, y: y - 10, width: 12, height: 12, rx: 2, fill: state.spec.colors?.[s] ?? "#0B6E4F" })) r.setAttribute(k, String(v));
      items.push(r, text(label, 12, "400", y, x + 18));
      x += need;
    }
    y += 10;
  }
  y += 8;
  const rule = document.createElementNS(NS, "line");
  for (const [k, v] of Object.entries({ x1: pad, x2: W - pad, y1: y, y2: y, stroke: ink, "stroke-opacity": 0.25 })) rule.setAttribute(k, String(v));
  items.push(rule);
  for (const l of footer) {
    y += 16;
    items.push(text(l, 11.5, "400", y));
  }
  y += pad;

  const H = y;
  for (const [k, v] of Object.entries({ xmlns: NS, width: W, height: H, viewBox: `0 0 ${W} ${H}`, role: "img" })) out.setAttribute(k, String(v));
  out.setAttribute("font-family", font);
  const ti = document.createElementNS(NS, "title");
  ti.textContent = title!;
  const de = document.createElementNS(NS, "desc");
  de.textContent = `${footer.join(" ")} (${t.exported}: ${new Date().toISOString()})`;
  const back = document.createElementNS(NS, "rect");
  for (const [k, v] of Object.entries({ width: W, height: H, fill: bg })) back.setAttribute(k, String(v));
  out.append(ti, de, back, inner, ...items);
  return { svg: out, width: W, height: H };
}

function download(name: string, blob: Blob): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

async function svgToPng(svg: SVGSVGElement, width: number, height: number): Promise<Blob> {
  const scale = Math.min(2, 4096 / Math.max(width, height));
  const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], { type: "image/svg+xml;charset=utf-8" }));
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    const ctx = canvas.getContext("2d")!;
    ctx.scale(scale, scale);
    ctx.drawImage(img, 0, 0, width, height);
    return await new Promise((res, rej) => canvas.toBlob((b) => (b ? res(b) : rej(new Error("toBlob"))), "image/png"));
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Download buttons and share link. `getChart` returns the currently rendered Plot svg. */
export function buildExport(host: HTMLElement, state: ViewState, getChart: () => SVGSVGElement | null): HTMLElement {
  const t = TEXT[lang()];
  const id = metaOf(host).id;
  const bar = document.createElement("div");
  bar.className = "chart-export";
  bar.setAttribute("role", "group");
  bar.setAttribute("aria-label", t.group);
  const status = document.createElement("span");
  status.className = "chart-export-status muted";
  status.setAttribute("role", "status");
  const btn = (label: string, aria: string, run: () => void | Promise<void>) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    b.setAttribute("aria-label", aria);
    b.addEventListener("click", () => {
      status.textContent = "";
      void Promise.resolve(run()).catch(() => (status.textContent = t.pngFail));
    });
    return b;
  };
  const title = metaOf(host).title;
  const file = (ext: string) => `${id}.${ext}`;
  const label = document.createElement("span");
  label.textContent = `${t.group}:`;
  bar.append(
    label,
    btn(t.csv, `${t.group} ${t.csv}: ${title}`, () => {
      download(file("csv"), new Blob([buildCsv(host, state)], { type: "text/csv;charset=utf-8" }));
      status.textContent = t.done + file("csv");
    }),
    btn(t.svg, `${t.group} ${t.svg}: ${title}`, () => {
      const c = getChart();
      if (!c) return;
      const { svg } = buildSvg(host, state, c);
      download(file("svg"), new Blob([new XMLSerializer().serializeToString(svg)], { type: "image/svg+xml;charset=utf-8" }));
      status.textContent = t.done + file("svg");
    }),
    btn(t.png, `${t.group} ${t.png}: ${title}`, async () => {
      const c = getChart();
      if (!c) return;
      const { svg, width, height } = buildSvg(host, state, c);
      download(file("png"), await svgToPng(svg, width, height));
      status.textContent = t.done + file("png");
    }),
    btn(t.link, `${t.link}: ${title}`, async () => {
      const url = shareUrl(id);
      try {
        await navigator.clipboard.writeText(url);
        status.textContent = t.copied;
      } catch {
        status.textContent = t.copyFail + url;
      }
    }),
    status,
  );
  return bar;
}
