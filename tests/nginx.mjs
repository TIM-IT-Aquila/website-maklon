import { readFileSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";

const mode = process.argv[3];
assert.ok(["production", "staging"].includes(mode), "Specify the expected image mode");
const production = mode === "production";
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
  assert.ok(!headers.get("content-security-policy").includes("unsafe-inline"));
  if (status === 200) {
    const cache = headers.get("cache-control");
    if (path.startsWith("/_astro/")) assert.match(cache, /immutable/);
    else if (path.startsWith("/fonts/")) assert.equal(cache, "public, max-age=604800");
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
const legacy = readdirSync("dist/assets", { recursive: true }).filter((path) =>
  /\.(jpg|png)$/i.test(path),
);
assert.ok(legacy.length >= 47);
for (const asset of legacy) {
  const response = await request("/assets/" + encodeURI(asset));
  assert.match(response.headers.get("content-type"), /^image\//);
  await response.body.cancel();
}

for (const path of new Set(assets)) await request(path);
for (const font of readdirSync("dist/fonts").filter((f) => f.endsWith(".woff2"))) {
  const response = await request("/fonts/" + font);
  assert.equal(response.headers.get("content-type"), "font/woff2");
  await response.body.cancel();
}
const redirect = await request("/products?category=Body%20Care", 301);
assert.equal(redirect.headers.get("location"), "/products/?category=Body%20Care");
assert.equal(html.includes("noindex"), !production);
const robots = await (await request("/robots.txt")).text();
assert.equal(robots.includes("Sitemap:"), production);
if (production) {
  assert.match(robots, /Sitemap: https:\/\/tollmanufacturing\.id\/sitemap-index\.xml/);
  await request("/sitemap-index.xml");
  const xml = await (await request("/sitemap-0.xml")).text();
  const pages = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)];
  assert.equal(xml, readFileSync("dist/sitemap-0.xml", "utf8"));
  for (const [, url] of pages)
    assert.doesNotMatch(await (await request(new URL(url).pathname)).text(), /noindex/);
} else {
  await request("/sitemap-index.xml", 404);
  await request("/sitemap-0.xml", 404);
}
for (const path of ["/csr/", "/portofolio/", "/blog/", "/blog/tren-skincare-2026/"]) {
  const notice = await (await request(path)).text();
  assert.match(notice, /noindex/);
  assert.doesNotMatch(notice, /rel="canonical"|og:title|BlogPosting/);
}
for (const path of [
  "/404.html",
  "/missing-route/",
  "/missing.css",
  "/_astro/missing.js",
  "/.env",
  "/assets/sertifikat/BPOM.png",
  "/assets/portofolio/portofolio1.png",
  "/assets/sertifikat/CKPB-NEW.png",
  "/assets/sertifikat/HALALL.png",
  "/assets/sertifikat/HAKI.png",
]) {
  const error = await (await request(path, 404)).text();
  assert.match(error, /Halaman tidak ditemukan/);
  assert.match(error, /noindex/);
}
console.log(
  `Nginx OK, ${mode}, ${new Set(assets).size} home assets, sitemap, robots, redirects and 404s`,
);
