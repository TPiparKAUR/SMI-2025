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
export function buildToolbar(
  state: ViewState,
  onChange: () => void,
  onHighlight: (series: string | null) => void = () => {},
): HTMLElement | null {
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
      if (!off) {
        btn.addEventListener("pointerenter", () => onHighlight(s));
        btn.addEventListener("pointerleave", () => onHighlight(null));
        btn.addEventListener("focus", () => onHighlight(s));
        btn.addEventListener("blur", () => onHighlight(null));
      }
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
      marker.setAttribute("class", "chart-marker");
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

/* ---------- series highlight ---------- */

const norm = (c: string | null): string => (c ?? "").trim().toLowerCase();

/**
 * Tag every non-text mark with the series it belongs to (matched on its fill or stroke colour,
 * which is unique per series in the palette) so that a series can be highlighted and the rest dimmed.
 * Returns a function that highlights one series, or clears the highlight when given null.
 */
export function enableHighlight(svg: SVGSVGElement | null, spec: Spec, visible: string[]): (series: string | null) => void {
  if (!svg || visible.length < 2 || spec.kind === "hbar-error") return () => {};
  const byColor = new Map<string, string>();
  for (const s of visible) byColor.set(norm(spec.colors?.[s] ?? "#0B6E4F"), s);
  const marks: SVGElement[] = [];
  svg.querySelectorAll<SVGElement>("[fill], [stroke]").forEach((node) => {
    if (node.closest('[aria-label="tip"]') || node.tagName.toLowerCase() === "text") return;
    const series = byColor.get(norm(node.getAttribute("stroke"))) ?? byColor.get(norm(node.getAttribute("fill")));
    if (!series) return;
    node.setAttribute("data-ser", series);
    marks.push(node);
  });
  const set = (series: string | null) => {
    svg.toggleAttribute("data-hl", series !== null);
    for (const m of marks) m.classList.toggle("is-dim", series !== null && m.getAttribute("data-ser") !== series);
  };
  svg.addEventListener("pointerover", (e) => {
    const hit = (e.target as Element | null)?.closest("[data-ser]");
    if (hit) set(hit.getAttribute("data-ser"));
  });
  svg.addEventListener("pointerleave", () => set(null));
  return set;
}

/* ---------- state in the URL ---------- */

const key = (id: string, name: string) => `${id}.${name}`;

/** Read `<id>.hide`, `<id>.from`, `<id>.to` from the query string into the view state. */
export function loadUrlState(id: string, state: ViewState): void {
  const q = new URLSearchParams(location.search);
  const known = new Set(seriesOf(state.spec));
  const hide = (q.get(key(id, "hide")) ?? "").split(",").filter((s) => known.has(s));
  if (hide.length && hide.length < known.size) for (const s of hide) state.hidden.add(s);
  if (hasRange(state.spec)) {
    const years = numericYears(state.spec);
    const num = (n: string) => {
      const v = Number(q.get(key(id, n)));
      return q.has(key(id, n)) && years.includes(v) ? v : undefined;
    };
    state.from = num("from");
    state.to = num("to");
    if (state.from !== undefined && state.to !== undefined && state.from > state.to) {
      state.from = undefined;
      state.to = undefined;
    }
  }
}

/** Write the non-default selection back with replaceState (no history entries). */
export function saveUrlState(id: string, state: ViewState): void {
  const q = new URLSearchParams(location.search);
  for (const n of ["hide", "from", "to"]) q.delete(key(id, n));
  if (state.hidden.size) q.set(key(id, "hide"), [...state.hidden].join(","));
  if (state.from !== undefined) q.set(key(id, "from"), String(state.from));
  if (state.to !== undefined) q.set(key(id, "to"), String(state.to));
  const qs = q.toString();
  history.replaceState(history.state, "", `${location.pathname}${qs ? `?${qs}` : ""}${location.hash}`);
  syncLangLink();
}

/** Keep the ET/EN switch on the same chart selection. */
export function syncLangLink(): void {
  const a = document.querySelector<HTMLAnchorElement>("li.lang a");
  if (!a) return;
  a.dataset.base ??= a.getAttribute("href") ?? "";
  a.setAttribute("href", `${a.dataset.base}${location.search}`);
}

/** Absolute link to this chart with its current selection. */
export function shareUrl(id: string): string {
  return `${location.origin}${location.pathname}${location.search}#${id}-title`;
}
