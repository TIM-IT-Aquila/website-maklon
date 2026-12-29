import assert from "node:assert/strict";

const base = new URL(process.argv[2]);
assert.equal(base.hostname, "127.0.0.1");

async function request(path, status = 200) {
  const response = await fetch(new URL(path, base), { redirect: "manual" });
  assert.equal(response.status, status, path);
  const headers = response.headers;
  assert.equal(headers.get("x-content-type-options"), "nosniff");
  assert.equal(headers.get("x-frame-options"), "DENY");
  assert.equal(headers.get("referrer-policy"), "strict-origin-when-cross-origin");
  assert.ok(headers.has("permissions-policy"));
  assert.match(headers.get("content-security-policy"), /script-src 'self';/);
  if (status === 200) {
    const cache = headers.get("cache-control");
    if (path.startsWith("/_astro/")) assert.match(cache, /immutable/);
    else if (path.startsWith("/assets/")) assert.equal(cache, "public, max-age=3600");
    else assert.equal(cache, "no-cache");
  }
  return response;
}

const html = await (await request("/")).text();
const assets = [...html.matchAll(/(?:src|href)="(\/(?:assets|_astro)\/[^"]+)"/g)].map(
  (match) => match[1],
);
assert.ok(assets.some((path) => path.endsWith(".js")));
assert.ok(assets.some((path) => path.endsWith(".css")));
assert.ok(assets.some((path) => path.endsWith(".webp")));
assert.ok(assets.some((path) => path.startsWith("/assets/")));
for (const path of new Set(assets)) await request(path);
const redirect = await request("/products?category=Body%20Care", 301);
assert.equal(redirect.headers.get("location"), "/products/?category=Body%20Care");
await request("/robots.txt");
await request("/sitemap-index.xml");
const xml = await (await request("/sitemap-0.xml")).text();
const pages = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)];
assert.ok(pages.length >= 23);
for (const [, url] of pages) await request(new URL(url).pathname);
for (const path of [
  "/missing-route/",
  "/missing.css",
  "/_astro/missing.js",
  "/.env",
  "/assets/sertifikat/BPOM.png",
])
  await request(path, 404);
console.log(
  `Nginx OK, ${pages.length} pages, ${new Set(assets).size} home assets, sitemap, robots, redirects and 404s`,
);
