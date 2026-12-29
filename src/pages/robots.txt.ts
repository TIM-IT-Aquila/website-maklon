import { production } from "../data/publication";
import { absoluteUrl } from "../lib/seo";

export function GET() {
  const sitemap = production ? `Sitemap: ${absoluteUrl("/sitemap-index.xml")}\n` : "";
  return new Response(`User-agent: *\nAllow: /\n${sitemap}`);
}
