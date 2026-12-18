// @ts-check
import { defineConfig } from "astro/config";

// GitHub Pages project site: https://tpiparkaur.github.io/SMI-2025/
export default defineConfig({
  site: "https://tpiparkaur.github.io",
  base: "/SMI-2025",
  trailingSlash: "ignore",
  build: { format: "directory" },
  // Estonian is the default locale and lives at the site root; English lives under /en/.
  // Route slugs differ per language: see src/i18n/routes.ts.
  i18n: {
    defaultLocale: "et",
    locales: ["et", "en"],
    routing: { prefixDefaultLocale: false },
  },
});
