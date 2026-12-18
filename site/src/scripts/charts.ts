/**
 * Client-side chart rendering with Observable Plot. Each chart's data and options
 * are embedded next to its container as JSON by the Figure component, so pages work
 * without further network requests and the numbers match the accessible table.
 */
import * as Plot from "@observablehq/plot";
import { fmt } from "../lib/format";
import { addKeyboard, buildToolbar, enableHighlight, loadUrlState, saveUrlState, seriesOf, syncLangLink, visibleData, type ViewState } from "./chart-controls";
import { buildExport } from "./chart-export";

interface Point {
  x: number | string;
  y: number;
  series?: string;
  err?: number;
}

interface Spec {
  kind: "line" | "area-stack" | "bar-stack" | "facets" | "hbar-error" | "grouped-bar";
  data: Point[];
  yLabel?: string;
  xLabel?: string;
  order?: string[];
  colors?: Record<string, string>;
  labels?: Record<string, string>;
  digits?: number;
  yZero?: boolean;
  /** Category order on the x axis of grouped bars; defaults to order of appearance. */
  catOrder?: string[];
}

const INK = "currentColor";

/** Brand colour of the current theme (dark mode uses a lighter accent). */
export const accent = (): string =>
  getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#0B6E4F";

function color(spec: Spec) {
  const order = spec.order ?? [...new Set(spec.data.map((d) => d.series ?? ""))];
  return {
    domain: order,
    range: order.map((s) => spec.colors?.[s] ?? accent()),
    tickFormat: (s: string) => spec.labels?.[s] ?? s,
  };
}

const lab = (spec: Spec, s: string | undefined) => (s ? (spec.labels?.[s] ?? s) : "");
const yearAxis = { label: null, tickFormat: (d: number) => String(d) };

function base(width: number) {
  return {
    width,
    marginLeft: 56,
    marginRight: 20,
    style: { fontSize: "13px", fontFamily: "inherit", color: INK, background: "transparent" },
  };
}

function line(spec: Spec, width: number) {
  const digits = spec.digits ?? 0;
  const multi = spec.data.some((d) => d.series);
  const nSeries = new Set(spec.data.map((d) => d.series)).size;
  const directLabels = multi && nSeries <= 4;
  return Plot.plot({
    ...base(width),
    marginRight: directLabels ? 110 : 20,
    height: 300,
    x: yearAxis,
    y: {
      label: spec.yLabel ?? null,
      grid: true,
      zero: spec.yZero ?? false,
      tickFormat: (d: number) => fmt(d, 0),
    },
    color: multi ? { ...color(spec), legend: !directLabels } : undefined,
    marks: [
      Plot.lineY(spec.data, { x: "x", y: "y", stroke: multi ? "series" : accent(), strokeWidth: 2.5 }),
      directLabels
        ? Plot.text(
            spec.data,
            Plot.selectLast({
              x: "x",
              y: "y",
              z: "series",
              text: (d: Point) => lab(spec, d.series),
              dx: 8,
              textAnchor: "start",
              fill: "series",
            }),
          )
        : multi
          ? null
          : Plot.dot(spec.data, Plot.selectLast({ x: "x", y: "y", fill: accent(), r: 4 })),
      Plot.tip(
        spec.data,
        Plot.pointerX({
          x: "x",
          y: "y",
          stroke: multi ? "series" : undefined,
          title: (d: Point) => `${d.x}${d.series ? ` · ${lab(spec, d.series)}` : ""}\n${fmt(d.y, digits)} ${spec.yLabel ?? ""}`,
        }),
      ),
    ],
  });
}

function areaStack(spec: Spec, width: number) {
  const digits = spec.digits ?? 0;
  return Plot.plot({
    ...base(width),
    height: 320,
    x: yearAxis,
    y: { label: spec.yLabel ?? null, grid: true, tickFormat: (d: number) => fmt(d, 0), ticks: 6 },
    color: { ...color(spec), legend: true },
    marks: [
      Plot.areaY(spec.data, { x: "x", y: "y", fill: "series", order: spec.order, fillOpacity: 0.85 }),
      Plot.ruleY([0]),
      Plot.tip(
        spec.data,
        Plot.pointerX(
          Plot.stackY({
            x: "x",
            y: "y",
            fill: "series",
            order: spec.order,
            title: (d: Point) => `${d.x} · ${lab(spec, d.series)}\n${fmt(d.y, digits)} ${spec.yLabel ?? ""}`,
          }),
        ),
      ),
    ],
  });
}

function barStack(spec: Spec, width: number) {
  const digits = spec.digits ?? 0;
  const years = [...new Set(spec.data.map((d) => d.x))];
  return Plot.plot({
    ...base(width),
    height: 320,
    x: { label: null, tickFormat: (d: number) => (Number(d) % 5 === 0 ? String(d) : "") , domain: years },
    y: { label: spec.yLabel ?? null, grid: true, tickFormat: (d: number) => fmt(d, 0) },
    color: { ...color(spec), legend: true },
    marks: [
      Plot.barY(spec.data, {
        x: "x",
        y: "y",
        fill: "series",
        order: spec.order,
        inset: 0.5,
        tip: true,
        title: (d: Point) => `${d.x} · ${lab(spec, d.series)}\n${fmt(d.y, digits)} ${spec.yLabel ?? ""}`,
      }),
      Plot.ruleY([0]),
    ],
  });
}

function facets(spec: Spec, width: number) {
  const digits = spec.digits ?? 0;
  const cols = width < 640 ? 2 : 4;
  const order = spec.order ?? [];
  const idx = new Map(order.map((s, i) => [s, i]));
  const data = spec.data.map((d) => ({
    ...d,
    fx: (idx.get(d.series ?? "") ?? 0) % cols,
    fy: Math.floor((idx.get(d.series ?? "") ?? 0) / cols),
  }));
  return Plot.plot({
    ...base(width),
    height: Math.ceil(order.length / cols) * 170 + 30,
    marginTop: 24,
    x: { ...yearAxis, ticks: 3 },
    y: { label: spec.yLabel ?? null, grid: true, tickFormat: (d: number) => fmt(d, 0), ticks: 3, insetTop: 24 },
    fx: { axis: null },
    fy: { axis: null },
    color: color(spec),
    marks: [
      Plot.frame({ stroke: "currentColor", strokeOpacity: 0.12 }),
      Plot.areaY(data, { x: "x", y: "y", fx: "fx", fy: "fy", fill: "series", fillOpacity: 0.15 }),
      Plot.lineY(data, { x: "x", y: "y", fx: "fx", fy: "fy", stroke: "series", strokeWidth: 2 }),
      Plot.text(
        data,
        Plot.selectFirst({
          fx: "fx",
          fy: "fy",
          z: "series",
          frameAnchor: "top-left",
          dx: 6,
          dy: 6,
          text: (d: Point) => lab(spec, d.series),
          fontWeight: 600,
        }),
      ),
      Plot.tip(
        data,
        Plot.pointerX({
          x: "x",
          y: "y",
          fx: "fx",
          fy: "fy",
          title: (d: Point) => `${lab(spec, d.series)} ${d.x}\n${fmt(d.y, digits)} ${spec.yLabel ?? ""}`,
        }),
      ),
    ],
  });
}

function hbarError(spec: Spec, width: number) {
  const digits = spec.digits ?? 0;
  const sorted = [...spec.data].sort((a, b) => b.y - a.y);
  return Plot.plot({
    ...base(width),
    marginLeft: 170,
    height: sorted.length * 26 + 50,
    x: { label: spec.xLabel ?? null, grid: true, tickFormat: (d: number) => fmt(d, 0) },
    y: { label: null, domain: sorted.map((d) => String(d.x)) },
    marks: [
      Plot.barX(sorted, { y: "x", x: "y", fill: accent(), fillOpacity: 0.75 }),
      Plot.ruleY(
        sorted.filter((d) => d.err !== undefined),
        { y: "x", x1: (d: Point) => d.y - (d.err ?? 0), x2: (d: Point) => d.y + (d.err ?? 0), stroke: "currentColor", strokeWidth: 1.5 },
      ),
      Plot.ruleX([0]),
      Plot.tip(
        sorted,
        Plot.pointerY({
          y: "x",
          x: "y",
          title: (d: Point) =>
            `${d.x}\n${fmt(d.y, digits)} ${spec.xLabel ?? ""}${d.err !== undefined ? ` (± ${fmt(d.err, digits)})` : ""}`,
        }),
      ),
    ],
  });
}

/** Truncate a category label so it fits the left margin of a horizontal chart. */
function clip(text: string, maxChars: number): string {
  return text.length <= maxChars ? text : `${text.slice(0, Math.max(1, maxChars - 1))}…`;
}

function groupedBar(spec: Spec, width: number) {
  const digits = spec.digits ?? 0;
  const cats = spec.catOrder ?? [...new Set(spec.data.map((d) => String(d.x)))];
  const nSeries = spec.order?.length ?? new Set(spec.data.map((d) => d.series)).size;
  const longest = Math.max(...cats.map((c) => c.length));
  // Many or long category labels are unreadable when rotated; lay the bars out horizontally.
  const horizontal = cats.length > 6 || longest > 12;
  const showLegend = spec.order === undefined || spec.order.length > 1;
  const tip = (d: Point) =>
    `${d.x} · ${lab(spec, d.series)}\n${fmt(d.y, digits)} ${spec.yLabel ?? ""}${d.err !== undefined ? ` (± ${fmt(d.err, digits)}, suhteline viga)` : ""}`;
  const withErr = spec.data.filter((d) => d.err !== undefined);

  if (horizontal) {
    const marginLeft = Math.min(190, Math.max(96, Math.round(width * 0.36)));
    const maxChars = Math.floor((marginLeft - 12) / 7);
    return Plot.plot({
      ...base(width),
      marginLeft,
      marginBottom: 40,
      height: cats.length * (nSeries * 15 + 10) + 70,
      x: { label: spec.yLabel ?? null, grid: true, tickFormat: (d: number) => fmt(d, 0) },
      y: { axis: null, domain: spec.order },
      fy: { label: null, domain: cats, padding: 0.2, tickFormat: (c: string) => clip(c, maxChars) },
      color: { ...color(spec), legend: showLegend },
      marks: [
        Plot.barX(spec.data, { fy: "x", y: "series", x: "y", fill: "series", tip: true, title: tip }),
        Plot.ruleY(withErr, {
          fy: "x",
          y: "series",
          x1: (d: Point) => d.y - (d.err ?? 0),
          x2: (d: Point) => d.y + (d.err ?? 0),
          stroke: "currentColor",
          strokeWidth: 1.2,
        }),
        Plot.ruleX([0]),
      ],
    });
  }

  return Plot.plot({
    ...base(width),
    height: 340,
    marginBottom: 40,
    x: { axis: null, domain: spec.order },
    fx: { label: spec.xLabel ?? null, domain: cats, padding: 0.15 },
    y: { label: spec.yLabel ?? null, grid: true, tickFormat: (d: number) => fmt(d, 0) },
    color: { ...color(spec), legend: showLegend },
    marks: [
      Plot.barY(spec.data, { fx: "x", x: "series", y: "y", fill: "series", tip: true, title: tip }),
      Plot.ruleX(withErr, {
        fx: "x",
        x: "series",
        y1: (d: Point) => d.y - (d.err ?? 0),
        y2: (d: Point) => d.y + (d.err ?? 0),
        stroke: "currentColor",
        strokeWidth: 1.2,
      }),
      Plot.ruleY([0]),
    ],
  });
}

const RENDERERS = {
  line,
  "area-stack": areaStack,
  "bar-stack": barStack,
  facets,
  "hbar-error": hbarError,
  "grouped-bar": groupedBar,
} as const;

const states = new WeakMap<HTMLElement, ViewState>();

export function renderSpec(el: HTMLElement, spec: Spec): void {
  let state = states.get(el);
  if (!state || state.spec !== spec) {
    state = { spec, hidden: new Set() };
    if (el.dataset.chart) loadUrlState(el.dataset.chart, state);
    states.set(el, state);
  }
  // The container used to be a role="img" with the chart summary; the interactive wrapper
  // below takes over that name so that the readout and the legend buttons stay reachable.
  const label = el.dataset.label ?? el.getAttribute("aria-label") ?? "";
  if (label) el.dataset.label = label;
  el.removeAttribute("role");
  el.removeAttribute("aria-label");

  const focused = document.activeElement instanceof HTMLElement && el.contains(document.activeElement)
    ? document.activeElement.getAttribute("data-ctl")
    : null;
  const rerender = () => {
    if (el.dataset.chart) saveUrlState(el.dataset.chart, state);
    renderSpec(el, spec);
  };
  const view: Spec = { ...spec, data: visibleData(state) };
  const width = Math.max(280, Math.floor(el.clientWidth));
  const chart = RENDERERS[spec.kind](view, width);
  chart.setAttribute("aria-hidden", "true");
  chart.querySelectorAll('[class*="-swatches"]').forEach((n) => n.remove());

  const wrap = document.createElement("div");
  wrap.className = "chart-plot";
  if (label) wrap.dataset.label = label;
  wrap.append(chart);
  const readout = addKeyboard(wrap, chart, state, view.data);
  const svg = chart instanceof SVGSVGElement ? chart : chart.querySelector("svg");
  const highlight = enableHighlight(svg, spec, seriesOf(spec).filter((s) => !state.hidden.has(s)));
  const toolbar = buildToolbar(state, rerender, highlight);
  const actions = buildExport(el, { ...state, spec }, () => svg);
  el.replaceChildren(...(toolbar ? [toolbar] : []), wrap, readout, actions);
  if (focused) el.querySelector<HTMLElement>(`[data-ctl="${CSS.escape(focused)}"]`)?.focus();
}

const specs = new WeakMap<HTMLElement, Spec>();

function renderOne(el: HTMLElement): void {
  let spec = specs.get(el);
  if (!spec) {
    const id = el.dataset.chart;
    const script = document.querySelector<HTMLScriptElement>(`script[data-spec="${id}"]`);
    if (!script?.textContent) return;
    spec = JSON.parse(script.textContent) as Spec;
    specs.set(el, spec);
  }
  renderSpec(el, spec);
}

let started = false;

export function renderAll(): void {
  if (started) return;
  started = true;
  syncLangLink();
  const els = [...document.querySelectorAll<HTMLElement>("[data-chart]")];
  els.forEach(renderOne);
  let timer: number | undefined;
  let lastWidth = window.innerWidth;
  window.addEventListener("resize", () => {
    if (window.innerWidth === lastWidth) return;
    lastWidth = window.innerWidth;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => els.forEach(renderOne), 150);
  });
  // Theme switch (header toggle or OS change): redraw so accent-coloured marks follow.
  window.addEventListener("themechange", () => els.forEach(renderOne));
}

export type { Spec, Point };
