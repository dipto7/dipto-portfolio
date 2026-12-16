// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { site } from "./src/data/site.ts";

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Your live address. Used for the canonical URL, Open Graph tags and the sitemap.
  // Change it in src/data/site.ts.
  site: site.url,
  // GitHub Pages serves the site from a sub-folder (/dipto-portfolio); the workflow sets this.
  base: process.env.BASE_PATH || "/",
  output: "static",
  trailingSlash: "ignore",
  build: { inlineStylesheets: "always" },
  integrations: [sitemap({ filter: (page) => !page.includes("/404") })],
  vite: { plugins: [tailwindcss()] },
});
