// @ts-check
import { defineConfig } from "astro/config";

// GitHub Pages project site: https://tpiparkaur.github.io/SMI-2025/
export default defineConfig({
  site: "https://tpiparkaur.github.io",
  base: "/SMI-2025",
  trailingSlash: "ignore",
  build: { format: "directory" },
});
