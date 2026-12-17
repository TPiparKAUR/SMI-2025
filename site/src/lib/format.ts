/** Number formatting for Estonian text: space as thousands separator, comma as decimal mark. */
const cache = new Map<number, Intl.NumberFormat>();

export function fmt(value: number, digits = 1): string {
  let f = cache.get(digits);
  if (!f) {
    f = new Intl.NumberFormat("et-EE", {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });
    cache.set(digits, f);
  }
  return f.format(value);
}

/** Absolute half-width of the error band for a value with a relative error in percent. */
export function errorHalfWidth(value: number, relErrorPct: number | undefined): number | undefined {
  return relErrorPct === undefined ? undefined : (value * relErrorPct) / 100;
}
