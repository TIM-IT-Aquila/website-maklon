// @ts-check
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import icon from "astro-icon";
import { siteConfig } from "./src/data/site.ts";

export default defineConfig({
  site: siteConfig.siteUrl,
  output: "static",
  vite: {
    plugins: [tailwindcss()],
    // CSP restricts executable scripts to same-origin files.
    build: { assetsInlineLimit: 0 },
  },
  integrations: [sitemap(), icon()],
});
