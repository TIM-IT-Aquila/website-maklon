import { strict as assert } from "node:assert";
import { readFileSync, readdirSync } from "node:fs";
import { chromium } from "playwright-core";

const base = new URL(process.argv[2]).origin;
assert.equal(new URL(base).hostname, "127.0.0.1");
const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN });
try {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  // No external request or real message should leave this test.
  const external = new Set();
  const localOnly = (route) => {
    const origin = new URL(route.request().url()).origin;
    if (origin === base) return route.continue();
    external.add(origin);
    return route.abort();
  };
  await context.route("**/*", localOnly);
  await context.addInitScript(() => {
    window.drafts = [];
    window.open = (url) => {
      window.drafts.push(url);
      return null;
    };
  });
  const page = await context.newPage();
  page.setDefaultTimeout(6000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (
      message.type() === "error" &&
      /Content Security|invalid regular expression/i.test(message.text())
    )
      errors.push(message.text());
  });
  page.on("response", (response) => {
    if (response.status() >= 400 && response.url() !== base + "/not-found/")
      errors.push(response.url());
  });
  const go = async (path) => {
    assert.equal((await page.goto(base + path)).status(), 200, path);
  };
  const axe = readFileSync(new URL(import.meta.resolve("axe-core/axe.min.js")), "utf8");
  const paths = readdirSync("dist", { recursive: true })
    .filter((f) => f.endsWith("index.html"))
    .map((f) => "/" + f.slice(0, -10));
  assert.ok(paths.length >= 23);
  for (const path of [...paths, "/not-found/"]) {
    if (path === "/not-found/") assert.equal((await page.goto(base + path)).status(), 404);
    else await go(path);
    const issues = await page.evaluate(() => {
      const problems = [];
      const ids = [...document.querySelectorAll("[id]")].map((el) => el.id);
      if (new Set(ids).size !== ids.length) problems.push("duplicate id");
      const all = (selector) => Array.from(document.querySelectorAll(selector));
      if (all("main h1").length !== 1 || !document.querySelector("main h1")?.textContent.trim())
        problems.push("h1");
      let level = 0;
      for (const el of all("h1,h2,h3,h4,h5,h6")) {
        const next = Number(el.tagName[1]);
        if (next > level + 1) problems.push(el.textContent);
        level = next;
      }
      for (const el of all(
        "[aria-controls],[aria-labelledby],label[for],a[href^='#'],[aria-describedby]",
      )) {
        for (const attr of [
          "aria-controls",
          "aria-labelledby",
          "for",
          "href",
          "aria-describedby",
        ]) {
          const value = el.getAttribute(attr);
          if (value)
            for (const id of value.replace(/^#/, "").split(" "))
              if (!ids.includes(id)) problems.push(id);
        }
      }
      for (const field of all("input,select,textarea"))
        if (field.labels.length !== 1) problems.push(field.id);
      for (const el of all("button,summary"))
        if (!el.getAttribute("aria-label") && !el.textContent.trim()) problems.push(el.outerHTML);
      if (all("dialog:not([aria-labelledby]):not([aria-label]),[onclick],iframe").length)
        problems.push("dialog, handler or frame");
      return problems;
    });
    assert.deepEqual(issues, [], path);
    await page.evaluate(axe);
    for (const width of [375, 1366]) {
      await page.setViewportSize({ width, height: 820 });
      const violations = await page.evaluate(async () => {
        const result = await axe.run({
          preload: false,
          runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] },
        });
        return result.violations.map((v) => [v.id, v.nodes.map((n) => n.target)]);
      });
      if (violations.length) errors.push([path, width, violations]);
      assert.ok(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        path,
      );
    }
  }
  // Re-evaluate entry modules to catch duplicate event handlers.
  const repeatInit = () =>
    page.evaluate(async () => {
      for (const script of document.querySelectorAll('script[type="module"][src]')) {
        await import(script.src + "?repeat=1");
      }
    });
  await go("/");
  await repeatInit();
  const group = page.locator("[data-navbar] details").first();
  await group.locator("summary").press("Enter");
  await page.keyboard.press("Tab");
  assert.equal(await page.locator(":focus").getAttribute("href"), "/company/");
  await page.keyboard.press("Escape");
  assert.equal(await group.getAttribute("open"), null);
  assert.equal(await page.evaluate(() => document.activeElement.tagName), "SUMMARY");
  await page.locator("[data-slide-control]").nth(2).click();
  assert.ok(await page.locator("[data-slide]").nth(2).isVisible());
  const mobile = { width: 375, height: 812 };
  await page.setViewportSize(mobile);
  const toggle = page.locator("#mobile-menu-btn");
  await toggle.click();
  assert.equal(await toggle.getAttribute("aria-expanded"), "true");
  await group.locator("summary").click();
  await page.keyboard.press("Escape");
  await page.keyboard.press("Escape");
  assert.equal(await toggle.getAttribute("aria-expanded"), "false");
  await toggle.click();
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.waitForSelector("#mobile-menu-btn[aria-expanded=false]", { state: "attached" });
  await page.setViewportSize(mobile);

  for (const path of ["/halal/", "/research-development/"]) {
    await go(path);
    await repeatInit();
    const buttons = await page.locator("[data-detail]").all();
    assert.ok(buttons.length);
    for (const button of buttons) {
      await button.click();
      const dialog = page.locator("dialog[open]");
      assert.equal(await dialog.locator("h2").innerText(), await button.getAttribute("data-title"));
      assert.equal(
        await dialog.locator("a").getAttribute("href"),
        await button.getAttribute("data-link"),
      );
      await page.keyboard.press("Escape");
      assert.ok(await button.evaluate((el) => el === document.activeElement));
    }
  }

  await go("/products?category=Body%20Care");
  await repeatInit();
  assert.equal(
    await page.locator("[aria-pressed=true]").getAttribute("data-product-category-button"),
    "body-care",
  );
  const categories = await page.locator("[data-product-category-button]").allTextContents();
  const active = async () =>
    page
      .locator("[data-product-category-button][aria-pressed=true]")
      .getAttribute("data-product-category-button");
  await page.locator('[data-product-category-button="makeup"]').click();
  assert.equal(new URL(page.url()).searchParams.get("category"), "makeup");
  await page.reload();
  assert.equal(await active(), "makeup");
  assert.ok(
    await page
      .locator("[data-product-category-button][aria-pressed=true]")
      .evaluate((el) => el.getBoundingClientRect().right <= innerWidth),
  );
  await page.goBack();
  assert.equal(await active(), "body-care");
  await page.goForward();
  assert.equal(await active(), "makeup");
  await go("/products/?category=invalid&ref=test");
  assert.equal(await active(), "skincare");
  for (const button of await page.locator("[data-product-category-button]").all()) {
    await button.click();
    assert.equal(new URL(page.url()).searchParams.get("ref"), "test");
    const panel = page.locator("[data-product-category-panel]:visible");
    assert.equal(await panel.getAttribute("id"), await button.getAttribute("aria-controls"));
    for (const card of await panel.locator("[data-product-group]").all()) {
      await card.click();
      const dialog = page.locator("dialog[open]");
      assert.equal(await dialog.locator("h3").innerText(), (await card.innerText()).trim());
      assert.ok(await dialog.locator("li").count());
      await page.keyboard.press("Escape");
    }
  }
  await go("/faq/");
  const question = page.locator("main details").nth(1);
  await question.locator("summary").press("Enter");
  assert.ok(await question.evaluate((el) => el.open));
  assert.match(await question.innerText(), /1\.000 pcs/);
  await go("/contact/");
  await repeatInit();
  assert.deepEqual(
    (await page.locator("#produk option").allTextContents()).slice(1, -1).map((s) => s.trim()),
    categories.map((s) => s.trim()),
  );
  const submit = page.locator("#consultForm button[type=submit]");
  await submit.click();
  assert.equal(await page.locator(":focus").getAttribute("id"), "nama");
  await page.fill("#nama", "Tést & Team");
  await page.fill("#wa", "bad");
  await page.selectOption("#produk", "Skincare");
  await page.selectOption("#statusMerek", { index: 1 });
  await submit.click();
  assert.equal(await page.locator(":focus").getAttribute("id"), "wa");
  await page.fill("#wa", "+62 812-0000-0000");
  await page.fill("#email", "bad");
  await submit.click();
  assert.equal(await page.locator(":focus").getAttribute("id"), "email");
  await page.fill("#email", "test@example.org");
  await page.fill("#estimasi", "999");
  await submit.click();
  assert.equal(await page.locator(":focus").getAttribute("id"), "estimasi");
  await page.fill("#estimasi", "1000");
  await page.fill("#pesan", "A&?\nB");
  await submit.click();
  const drafts = await page.evaluate(() => window.drafts);
  assert.equal(drafts.length, 1);
  const url = new URL(drafts[0]);
  assert.equal(url.hostname, "wa.me");
  assert.match(url.searchParams.get("text"), /Tést & Team/);
  assert.match(url.searchParams.get("text"), /A&\?\nB/);
  assert.ok(await page.locator("[data-draft]").isVisible());
  assert.equal(await page.locator("[data-retry]").getAttribute("href"), url.href);
  assert.equal(await page.locator("#draft").inputValue(), url.searchParams.get("text"));
  assert.match(url.searchParams.get("text"), /1000 pcs/);
  await page.fill("#nama", "Revisi");
  assert.ok(await page.locator("[data-draft]").isHidden());
  assert.equal(await page.locator("#draft").inputValue(), "");
  await page.evaluate(() => {
    window.open = () => {
      throw new Error("Popup blocked");
    };
  });
  await submit.click();
  assert.equal(await page.locator(":focus").getAttribute("id"), "draft");
  assert.match(await page.locator("#draft").inputValue(), /Revisi/);
  for (const javaScriptEnabled of [false, true]) {
    const fallback = await browser.newPage({ javaScriptEnabled, viewport: mobile });
    await fallback.route("**/*", (route) =>
      route.request().resourceType() === "script" ? route.abort() : localOnly(route),
    );
    await fallback.goto(base + "/contact/");
    assert.ok(await fallback.locator("#consultForm").isHidden());
    assert.ok(await fallback.locator("[data-contact-fallback]").isVisible());
    assert.ok(await fallback.locator('main a[href^="https://wa.me/"]').first().isVisible());
    await fallback.locator('a[href="#site-footer"]').click({ timeout: 5000 });
    assert.ok(fallback.url().endsWith("#site-footer"));
    await fallback.locator('footer a[href="/products/"]').first().click({ timeout: 5000 });
    assert.ok(await fallback.locator("[data-product-category-panel]").last().isVisible());
    assert.ok(await fallback.locator("[data-product-preview] li").last().isVisible());
    await fallback.close();
  }
  assert.deepEqual([...external], []);
  assert.deepEqual(errors, []);
  console.log(`Chromium OK, axe on ${paths.length} pages plus mobile and keyboard interactions`);
} finally {
  await browser.close();
}
