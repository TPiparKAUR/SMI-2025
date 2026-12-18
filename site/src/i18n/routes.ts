/**
 * Locale routing. Estonian (default) is served at the site root, English under /en/.
 * Slugs are translated, so every page is registered here once with a slug per language.
 *
 * To add a page: add a key below, create `pages/<et-slug>.astro` and
 * `pages/en/<en-slug>.astro` (both thin wrappers around one view), and add its strings
 * under `src/i18n/pages/`. See docs/i18n.md.
 */
export const LOCALES = ["et", "en"] as const;
export type Lang = (typeof LOCALES)[number];
export const DEFAULT_LANG: Lang = "et";

export const ROUTES = {
  home: { et: "", en: "" },
  stories: { et: "lood", en: "stories" },
  storyDeadwood: { et: "lood/surnud-puit", en: "stories/deadwood" },
  storyBiodiversity: { et: "lood/elurikkus", en: "stories/biodiversity" },
  details: { et: "detailid", en: "details" },
  explorer: { et: "uurija", en: "explorer" },
  methodology: { et: "metoodika", en: "methodology" },
  resources: { et: "allikad", en: "resources" },
  glossary: { et: "sonastik", en: "glossary" },
  collected: { et: "mida-kogutakse", en: "what-is-collected" },
  data: { et: "andmed", en: "data" },
  tables: { et: "tabelid", en: "tables" },
} as const satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof ROUTES;

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

/** URL path of a route in a language, e.g. path("methodology", "en", "#error"). */
export function path(route: RouteKey, lang: Lang, hash = ""): string {
  const slug = ROUTES[route][lang];
  const prefix = lang === DEFAULT_LANG ? "" : `/${lang}`;
  const tail = slug ? `/${slug}/` : "/";
  return `${BASE}${prefix}${tail}`.replace(/\/{2,}/g, "/") + hash;
}

/** Which route a pathname belongs to (for the language switcher and the nav), or undefined. */
export function routeOf(pathname: string): RouteKey | undefined {
  const rel = pathname.slice(BASE.length).replace(/^\/en(?=\/|$)/, "").replace(/^\/|\/$/g, "");
  return (Object.keys(ROUTES) as RouteKey[]).find(
    (k) => ROUTES[k].et === rel || ROUTES[k].en === rel,
  );
}

export function langOf(pathname: string): Lang {
  const rel = pathname.slice(BASE.length);
  return rel === "/en" || rel.startsWith("/en/") ? "en" : DEFAULT_LANG;
}
