import { expect, test } from "bun:test";
import { readFileSync, existsSync } from "node:fs";
import sharp from "sharp";
import { isPublicPage, production, publishedSlugs } from "../src/data/publication.ts";
import { siteConfig } from "../src/data/site.ts";
import { createConsultationMessage, createWhatsappLink } from "../src/lib/whatsapp.ts";
import { absoluteUrl, jsonLd } from "../src/lib/seo.ts";

const read = (path) => readFileSync("dist/" + path, "utf8");
const pages = [...new Bun.Glob("**/index.html").scanSync("dist")].sort();
const urls = pages.map((file) => absoluteUrl("/" + file.slice(0, -"index.html".length)));

test("sitemap, robots and public routes", () => {
  expect(readFileSync("bun.lock", "utf8")).not.toContain("npmmirror");
  expect(siteConfig.siteUrl).toBe("https://tollmanufacturing.id");
  expect(existsSync("dist/sitemap-index.xml")).toBe(production);
  expect(existsSync("dist/sitemap-0.xml")).toBe(production);
  expect(read("robots.txt").includes("Sitemap:")).toBe(production);
  if (production) {
    const sitemap = [...read("sitemap-0.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    expect(sitemap.sort()).toEqual(
      urls.filter((url) => isPublicPage(new URL(url).pathname)).sort(),
    );
    expect(read("robots.txt")).toContain(absoluteUrl("/sitemap-index.xml"));
    expect(read("sitemap-index.xml")).toContain(absoluteUrl("/sitemap-0.xml"));
  }
  for (const slug of publishedSlugs) expect(pages).toContain("blog/" + slug + "/index.html");
  expect(read("404.html")).toContain("noindex");
  expect([...new Bun.Glob("assets/sertifikat/**/*").scanSync("dist")]).toHaveLength(0);
  expect([...new Bun.Glob("assets/portofolio/**/*").scanSync("dist")]).toHaveLength(0);
  for (const slug of [
    "",
    "company",
    "services",
    "products",
    "outsourcing-flow",
    "oem-odm",
    "research-development",
    "paten-brand",
    "halal",
    "certification",
    "portofolio",
    "contact",
    "csr",
    "faq",
    "blog",
    "blog/cara-urut-maklon-skincare",
    "blog/keunggulan-jasa-maklon",
    "blog/modal-memulai-brand-skincare",
    "blog/panduan-memulai-brand-skincare",
    "blog/pentingnya-sertifikasi-bpom",
    "blog/perbedaan-maklon-dan-brand-own",
    "blog/tips-memilih-jasa-maklon",
    "blog/tren-skincare-2026",
  ]) {
    expect(pages).toContain(slug ? slug + "/index.html" : "index.html");
  }
});

test("WhatsApp encodes user text once and rejects invalid destinations", () => {
  const pesan = "Kopi & teh? #1 + 20%\n🌱";
  const text = createConsultationMessage({
    nama: "Tes",
    wa: "0812345678",
    email: "",
    produk: "Toner",
    estimasi: "",
    statusMerek: "Belum",
    pesan,
  });
  const url = new URL(createWhatsappLink(siteConfig.whatsappNumber, text));
  expect(url.searchParams.get("text")).toBe(text);
  expect(text).toContain(pesan);
  expect(() => createWhatsappLink("../", text)).toThrow();
});

test("JSON-LD is safe inside a script element", () => {
  const data = { name: "</script><script>" };
  expect(jsonLd(data)).not.toContain("<");
  expect(JSON.parse(jsonLd(data))).toEqual(data);
});

const titles = new Set();
for (const [index, file] of pages.entries()) {
  test(file, async () => {
    const html = read(file);
    const canonical = urls[index];
    const path = new URL(canonical).pathname;
    const published = isPublicPage(path);
    const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
    expect(title).toEndWith(" | " + siteConfig.name);
    expect(titles.has(title)).toBe(false);
    titles.add(title);
    expect(html.includes("noindex")).toBe(!production || !published);
    const schemas = [
      ...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs),
    ].map((m) => JSON.parse(m[1]));
    expect(schemas[0]).toMatchObject({
      "@type": "Organization",
      name: siteConfig.name,
      legalName: siteConfig.legalName,
      email: siteConfig.email,
      location: { hasMap: siteConfig.mapsUrl },
      url: siteConfig.siteUrl,
      logo: absoluteUrl(siteConfig.logo),
    });
    const article = published && path.startsWith("/blog/") && path !== "/blog/";
    expect(schemas.length).toBe(article ? 2 : 1);
    if (article)
      expect(schemas[1]).toMatchObject({ "@type": "BlogPosting", mainEntityOfPage: canonical });
    expect(html).not.toMatch(/<style[ >]| style=| onclick=|https:\/\/fonts\.googleapis/);
    if (file === "contact/index.html") {
      expect(html).toContain(siteConfig.mapsUrl);
      expect(html).toContain(siteConfig.operationalHours);
      expect(html).toContain('data-consultation="' + siteConfig.whatsappNumber + '"');
      expect(html).toContain('min="' + siteConfig.moq + '"');
    }
    if (!published) expect(html).not.toMatch(/<article|Glow Labs|images\.unsplash/);
    const tags = [];
    new HTMLRewriter()
      .on("a,link,img,meta,script,[data-link]", {
        element(el) {
          tags.push({ tag: el.tagName, ...Object.fromEntries(el.attributes) });
        },
      })
      .transform(html);
    const meta = (key) => tags.find((a) => a.property === key || a.name === key)?.content;
    expect(tags.find((a) => a.rel === "canonical")?.href).toBe(canonical);
    expect(meta("description")).toBeTruthy();
    expect(meta("og:url")).toBe(canonical);
    expect(meta("og:type")).toBe(article ? "article" : "website");
    expect(meta("og:image")).toBe(meta("twitter:image"));
    const og = new URL(meta("og:image"));
    expect(og.origin).toBe(siteConfig.siteUrl);
    expect(await sharp("dist" + decodeURIComponent(og.pathname)).metadata()).toMatchObject({
      width: 1200,
      height: 630,
      format: "jpeg",
    });
    expect(meta("og:image:width")).toBe("1200");
    expect(meta("og:image:height")).toBe("630");
    let ctas = 0;
    for (const a of tags) {
      if (a.tag === "script" && !a.src) expect(a.type).toBe("application/ld+json");
      if (a.tag === "img") {
        expect(a.alt || a["aria-hidden"] === "true").toBeTruthy();
        expect(Number(a.width) * Number(a.height)).toBeGreaterThan(0);
      }
      if (a.tag === "a" || a["data-link"]) {
        if (a["data-retry"] !== undefined || a.href?.startsWith("#")) continue;
        const url = new URL(a.href ?? a["data-link"], canonical);
        if (url.origin === siteConfig.siteUrl) {
          expect(urls).toContain(absoluteUrl(url.pathname));
          expect(isPublicPage(url.pathname)).toBe(true);
        } else if (url.protocol === "mailto:") expect(url.pathname).toBe(siteConfig.email);
        else {
          expect(url.protocol).toBe("https:");
          if (a.href) {
            expect(a.target).toBe("_blank");
            expect(a.rel.split(" ")).toEqual(expect.arrayContaining(["noopener", "noreferrer"]));
          }
          if (url.hostname === "wa.me") {
            ctas++;
            expect(url.pathname).toBe("/" + siteConfig.whatsappNumber);
            expect(url.searchParams.get("text")?.trim()).toBeTruthy();
          } else expect([siteConfig.instagram, siteConfig.mapsUrl]).toContain(url.href);
        }
      }
      for (const src of [
        a.src,
        ...(a.srcset?.split(",").map((i) => i.trim().split(" ")[0]) ?? []),
        a.rel === "stylesheet" || a.rel === "icon" ? a.href : null,
      ].filter(Boolean)) {
        const url = new URL(src, canonical);
        expect(url.origin).toBe(siteConfig.siteUrl);
        expect(existsSync("dist" + decodeURIComponent(url.pathname)), src).toBe(true);
      }
    }
    expect(ctas).toBeGreaterThan(0);
  });
}
