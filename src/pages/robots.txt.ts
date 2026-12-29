import { siteConfig } from "../data/site";

export function GET() {
  const sitemap = new URL("/sitemap-index.xml", siteConfig.siteUrl);
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`);
}
