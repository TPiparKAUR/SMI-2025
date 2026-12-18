/**
 * Interaction layer around a rendered Plot chart: legend as series filter, year range,
 * and a keyboard- and touch-reachable readout (the Plot tooltip only follows a pointer).
 * Kept separate from the renderers so that new chart kinds get it without changes.
 */
import { fmt } from "../lib/format";
import type { Point, Spec } from "./charts";

export interface ViewState {
  spec: Spec;
  hidden: Set<string>;
  from?: number;
  to?: number;
  cursor?: number;
}

const TEXT = {
  et: {
    series: "Seeriad",
    seriesHint: "Klõpsa seeria nime, et seda näidata või peita",
    from: "Algus",
    to: "Lõpp",
    reset: "Lähtesta",
    group: "Aastavahemik",
    hint: "Andmepunktide vahel liigud vasak- ja parempoolse nooleklahviga, Esc tühistab.",
    err: "suhteline viga",
    show: "Näita",
    hide: "Peida",
  },
  en: {
    series: "Series",
    seriesHint: "Select a series name to show or hide it",
    from: "From",
    to: "To",
    reset: "Reset",
    group: "Year range",
    hint: "Use the left and right arrow keys to move between data points; Escape clears.",
    err: "relative error",
    show: "Show",
    hide: "Hide",
  },
} as const;

const lang = () => (document.documentElement.lang === "en" ? "en" : "et");
export const text = () => TEXT[lang()];

export const seriesOf = (spec: Spec): string[] => {
  const all = spec.order ?? [...new Set(spec.data.map((d) => d.series ?? ""))];
  return all.filter((s) => s !== "");
};

const numericYears = (spec: Spec): number[] => {
  const xs = [...new Set(spec.data.map((d) => d.x))];
  return xs.every((x) => typeof x === "number" || /^\d{4}$/.test(String(x)))
    ? xs.map(Number).sort((a, b) => a - b)
    : [];
};

export const hasRange = (spec: Spec): boolean =>
  spec.kind !== "grouped-bar" && spec.kind !== "hbar-error" && numericYears(spec).length >= 8;

export const hasLegendFilter = (spec: Spec): boolean =>
  seriesOf(spec).length > 1 && spec.kind !== "facets" && spec.kind !== "hbar-error";

/** The part of the data that the current legend and range selection shows. */
export function visibleData(state: ViewState): Point[] {
  const { spec, hidden, from, to } = state;
  return spec.data.filter((d) => {
    if (d.series && hidden.has(d.series)) return false;
    const x = Number(d.x);
    if (hasRange(spec) && from !== undefined && x < from) return false;
    if (hasRange(spec) && to !== undefined && x > to) return false;
    return true;
  });
}

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props: Record<string, string> = {},
  ...children: (Node | string)[]
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) node.setAttribute(k, v);
  node.append(...children);
  return node;
}

/** Legend buttons and year selectors. `onChange` re-renders the chart. */
export function buildToolbar(state: ViewState, onChange: () => void): HTMLElement | null {
  const t = text();
  const { spec } = state;
  const bar = el("div", { class: "chart-controls" });

  if (hasLegendFilter(spec)) {
    const list = el("ul", { class: "chart-legend", "aria-label": `${t.series}. ${t.seriesHint}` });
    for (const s of seriesOf(spec)) {
      const off = state.hidden.has(s);
      const swatch = el("span", { class: "swatch", "aria-hidden": "true" });
      swatch.style.background = spec.colors?.[s] ?? "var(--accent)";
      const label = spec.labels?.[s] ?? s;
      const btn = el(
        "button",
        { type: "button", "aria-pressed": String(!off), "data-ctl": `s:${s}`, title: `${off ? t.show : t.hide}: ${label}` },
        swatch,
        label,
      );
      btn.addEventListener("click", () => {
        if (off) state.hidden.delete(s);
        else if (state.hidden.size < seriesOf(spec).length - 1) state.hidden.add(s);
        onChange();
      });
      list.append(el("li", {}, btn));
    }
    bar.append(list);
  }

  if (hasRange(spec)) {
    const years = numericYears(spec);
    const make = (key: "from" | "to") => {
      const id = `rng-${Math.random().toString(36).slice(2, 8)}`;
      const select = el("select", { id, "data-ctl": key });
      for (const y of years) select.append(el("option", { value: String(y) }, String(y)));
      select.value = String(state[key] ?? (key === "from" ? years[0] : years.at(-1)));
      select.addEventListener("change", () => {
        state[key] = Number(select.value);
        if ((state.from ?? years[0]!) > (state.to ?? years.at(-1)!)) {
          if (key === "from") state.to = state.from;
          else state.from = state.to;
        }
        onChange();
      });
      return el("label", { for: id }, `${key === "from" ? t.from : t.to} `, select);
    };
    const reset = el("button", { type: "button", class: "link", "data-ctl": "reset" }, t.reset);
    reset.addEventListener("click", () => {
      state.from = undefined;
      state.to = undefined;
      state.hidden.clear();
      state.cursor = undefined;
      onChange();
    });
    bar.append(el("div", { class: "chart-range", role: "group", "aria-label": t.group }, make("from"), make("to"), reset));
  }
  return bar.childElementCount ? bar : null;
}

/** Readout for one x value: every visible series with its value (and error). */
function readoutText(spec: Spec, data: Point[], x: string): string {
  const digits = spec.digits ?? 0;
  const t = text();
  const unit = spec.kind === "hbar-error" ? (spec.xLabel ?? "") : (spec.yLabel ?? "");
  const parts = data
    .filter((d) => String(d.x) === x)
    .map((d) => {
      const name = d.series && d.series !== "all" ? `${spec.labels?.[d.series] ?? d.series}: ` : "";
      const err = d.err !== undefined ? ` (± ${fmt(d.err, digits)}, ${t.err})` : "";
      return `${name}${fmt(d.y, digits)} ${unit}${err}`.trim();
    });
  return `${x} · ${parts.join("; ")}`;
}

interface Scaled {
  scale?: (name: string) => { apply: (v: unknown) => number; bandwidth?: number } | undefined;
}

/** Make the chart reachable by keyboard: arrow keys move a marker and fill the live readout. */
export function addKeyboard(wrap: HTMLElement, chart: Element, state: ViewState, data: Point[]): HTMLElement {
  const t = text();
  const xs = spec_xs(state.spec, data);
  const readout = el("p", { class: "chart-readout", "aria-live": "polite" });
  const hintId = `hint-${Math.random().toString(36).slice(2, 8)}`;
  const hint = el("span", { id: hintId, class: "sr-only" }, t.hint);
  wrap.setAttribute("tabindex", "0");
  wrap.setAttribute("role", "group");
  wrap.setAttribute("aria-describedby", hintId);
  const label = wrap.dataset.label;
  if (label) wrap.setAttribute("aria-label", label);

  const svg = chart instanceof SVGSVGElement ? chart : chart.querySelector("svg");
  const markable = ["line", "area-stack", "bar-stack"].includes(state.spec.kind);
  let marker: SVGLineElement | null = null;

  const show = () => {
    marker?.remove();
    marker = null;
    if (state.cursor === undefined || xs.length === 0) {
      readout.textContent = "";
      return;
    }
    const x = xs[Math.min(Math.max(state.cursor, 0), xs.length - 1)]!;
    readout.textContent = readoutText(state.spec, data, x);
    const scale = (chart as unknown as Scaled).scale?.("x");
    if (markable && scale && svg) {
      const pos = scale.apply(/^\d+$/.test(x) ? Number(x) : x) + (scale.bandwidth ? scale.bandwidth / 2 : 0);
      const h = Number(svg.getAttribute("height") ?? 300);
      marker = document.createElementNS("http://www.w3.org/2000/svg", "line");
      for (const [k, v] of Object.entries({ x1: pos, x2: pos, y1: 0, y2: h, stroke: "currentColor", "stroke-width": 1.5, "stroke-dasharray": "4 3", opacity: 0.7, "pointer-events": "none" }))
        marker.setAttribute(k, String(v));
      svg.append(marker);
    }
  };

  wrap.addEventListener("keydown", (e) => {
    if (xs.length === 0) return;
    const last = xs.length - 1;
    const cur = state.cursor;
    let next: number | undefined;
    if (e.key === "ArrowRight") next = cur === undefined ? 0 : Math.min(cur + 1, last);
    else if (e.key === "ArrowLeft") next = cur === undefined ? last : Math.max(cur - 1, 0);
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else if (e.key === "Escape") next = undefined;
    else return;
    e.preventDefault();
    state.cursor = next;
    show();
  });
  wrap.addEventListener("blur", () => {
    marker?.remove();
    marker = null;
  });
  wrap.addEventListener("focus", () => show());
  show();
  wrap.append(hint);
  return readout;
}

function spec_xs(spec: Spec, data: Point[]): string[] {
  const order = spec.kind === "grouped-bar" && spec.catOrder ? spec.catOrder : undefined;
  const seen = [...new Set(data.map((d) => String(d.x)))];
  if (order) return order.filter((c) => seen.includes(c));
  if (spec.kind === "hbar-error") return [...data].sort((a, b) => b.y - a.y).map((d) => String(d.x));
  return numericYears(spec).length ? seen.sort((a, b) => Number(a) - Number(b)) : seen;
}
