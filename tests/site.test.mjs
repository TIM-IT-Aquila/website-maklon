import { expect, test } from "bun:test";
import { readFileSync, existsSync } from "node:fs";
import { load } from "cheerio";
import { siteConfig } from "../src/data/site.ts";
import { createConsultationMessage, createWhatsappLink } from "../src/lib/whatsapp.ts";
import { absoluteUrl, jsonLd } from "../src/lib/seo.ts";

const read = (path) => readFileSync("dist/" + path, "utf8");
const pages = [...new Bun.Glob("**/index.html").scanSync("dist")].sort();
const urls = pages.map((file) => absoluteUrl("/" + file.slice(0, -"index.html".length)));

test("sitemap, robots and public routes", () => {
  const sitemap = load(read("sitemap-0.xml"), { xml: true });
  expect(
    sitemap("loc")
      .toArray()
      .map((el) => sitemap(el).text())
      .sort(),
  ).toEqual(urls.toSorted());
  for (const script of new Bun.Glob("_astro/*.js").scanSync("dist")) {
    expect(read(script)).not.toContain(siteConfig.legalName);
  }
  expect(read("robots.txt")).toContain("Sitemap: " + absoluteUrl("/sitemap-index.xml"));
  expect(read("sitemap-index.xml")).toContain(absoluteUrl("/sitemap-0.xml"));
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
  test(file, () => {
    const html = read(file);
    expect(html).not.toContain(siteConfig.legalName);
    const $ = load(html);
    if (file === "contact/index.html") {
      expect($("#consultForm").attr("data-consultation")).toBe(siteConfig.whatsappNumber);
      expect($("#consultForm").attr("method")).toBe("dialog");
    }
    const canonical = urls[index];
    expect($("main h1")).toHaveLength(1);
    expect($("main h1").text().trim()).toBeTruthy();
    let last = 0;
    $("h1,h2,h3,h4,h5,h6").each((_, el) => {
      const level = Number(el.name[1]);
      expect(level).toBeLessThanOrEqual(last + 1);
      last = level;
    });
    const title = $("title").text();
    expect(title).toEndWith(" | " + siteConfig.name);
    expect(titles.has(title)).toBe(false);
    titles.add(title);
    expect($('meta[name="description"]').attr("content")).toBeTruthy();
    expect($('link[rel="canonical"]').attr("href")).toBe(canonical);
    expect($('[property="og:url"]').attr("content")).toBe(canonical);
    const schemas = $('script[type="application/ld+json"]')
      .toArray()
      .map((el) => JSON.parse($(el).text()));
    expect(schemas[0]).toMatchObject({
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.siteUrl,
      logo: absoluteUrl(siteConfig.logo),
    });
    if (file.startsWith("blog/") && file !== "blog/index.html") {
      expect($('[property="og:type"]').attr("content")).toBe("article");
      expect(schemas[1]).toMatchObject({ "@type": "BlogPosting", mainEntityOfPage: canonical });
    }
    expect($('script:not([src]):not([type="application/ld+json"]),[onclick]')).toHaveLength(0);
    const ids = $("[id]")
      .toArray()
      .map((el) => el.attribs.id);
    expect(new Set(ids).size).toBe(ids.length);
    $("[aria-controls],[aria-labelledby],label[for]").each((_, el) => {
      for (const attr of ["aria-controls", "aria-labelledby", "for"]) {
        if (el.attribs[attr]) expect(ids).toContain(el.attribs[attr]);
      }
    });
    $("input,select,textarea").each((_, el) => {
      expect($('label[for="' + el.attribs.id + '"]')).toHaveLength(1);
    });
    $("button,summary").each((_, el) => {
      expect(el.attribs["aria-label"] || $(el).text().trim()).toBeTruthy();
    });
    expect($("dialog:not([aria-labelledby]):not([aria-label])")).toHaveLength(0);
    function checkAsset(path) {
      const url = new URL(path, canonical);
      if (url.origin !== siteConfig.siteUrl) return;
      expect(existsSync("dist" + decodeURIComponent(url.pathname)), path).toBe(true);
    }
    checkAsset($('[property="og:image"]').attr("content"));
    $("img").each((_, el) => {
      const a = el.attribs;
      expect(a.alt || a["aria-hidden"] === "true").toBeTruthy();
      expect(Number(a.width) * Number(a.height)).toBeGreaterThan(0);
      for (const item of a.srcset?.split(",") ?? []) checkAsset(item.trim().split(" ")[0]);
    });
    $("img,script[src],link[rel=stylesheet],link[rel=icon]").each((_, el) =>
      checkAsset(el.attribs.src ?? el.attribs.href),
    );
    expect($('a[href^="https://wa.me/"]').length).toBeGreaterThan(0);
    $("a,[data-link]").each((_, el) => {
      const a = el.attribs;
      const url = new URL(a.href ?? a["data-link"], canonical);
      if (url.origin === siteConfig.siteUrl) {
        expect(urls).toContain(absoluteUrl(url.pathname.replace(/\/?$/, "/")));
        if (url.hash && url.pathname === new URL(canonical).pathname)
          expect(ids).toContain(url.hash.slice(1));
      } else {
        expect(url.protocol).toBe("https:");
        if (a.href) {
          expect(a.target).toBe("_blank");
          expect(a.rel.split(" ")).toEqual(expect.arrayContaining(["noopener", "noreferrer"]));
        }
        if (url.hostname === "wa.me") {
          expect(url.pathname).toBe("/" + siteConfig.whatsappNumber);
          expect(url.searchParams.get("text")?.trim()).toBeTruthy();
        }
      }
    });
  });
}
