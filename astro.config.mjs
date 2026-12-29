// @ts-check
import { production, isPublicPage } from "./src/data/publication.ts";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import icon from "astro-icon";
import { siteConfig } from "./src/data/site.ts";

export default defineConfig({
  site: siteConfig.siteUrl,
  output: "static",
  trailingSlash: "always",
  vite: {
    plugins: [tailwindcss()],
    // CSP restricts executable scripts to same-origin files.
    build: { assetsInlineLimit: 0 },
  },
  integrations: [
    icon(),
    ...(production ? [sitemap({ filter: (url) => isPublicPage(new URL(url).pathname) })] : []),
  ],
});
