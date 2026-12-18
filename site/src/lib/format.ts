/**
 * Number formatting. Estonian: space as thousands separator, comma as decimal mark.
 * English: comma thousands, point decimal (en-GB, so EU/EEA style reports match).
 *
 * On the server pass `lang` explicitly. In the browser it defaults to the page's
 * `<html lang>`, so chart code needs no extra plumbing.
 */
export type Lang = "et" | "en";
const INTL_LOCALE: Record<Lang, string> = { et: "et-EE", en: "en-GB" };
const cache = new Map<string, Intl.NumberFormat>();

function currentLang(): Lang {
  if (typeof document !== "undefined" && document.documentElement.lang === "en") return "en";
  return "et";
}

export function fmt(value: number, digits = 1, lang: Lang = currentLang()): string {
  const key = `${lang}:${digits}`;
  let f = cache.get(key);
  if (!f) {
    f = new Intl.NumberFormat(INTL_LOCALE[lang], {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });
    cache.set(key, f);
  }
  return f.format(value);
}

/** Absolute half-width of the error band for a value with a relative error in percent. */
export function errorHalfWidth(value: number, relErrorPct: number | undefined): number | undefined {
  return relErrorPct === undefined ? undefined : (value * relErrorPct) / 100;
}
