import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { chromium } from "playwright-core";

const base = new URL(process.argv[2]).origin;
assert.equal(new URL(base).hostname, "127.0.0.1");
const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN });
try {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  // No external request or real message should leave this test.
  const localOnly = (route) =>
    new URL(route.request().url()).origin === base
      ? route.continue()
      : route.fulfill({
          contentType: route.request().resourceType() === "stylesheet" ? "text/css" : "text/html",
          body: "",
        });
  await context.route("**/*", localOnly);
  await context.addInitScript(() => {
    window.drafts = [];
    window.open = (url) => window.drafts.push(url);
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
    if (response.status() >= 400) errors.push(response.url());
  });
  const go = async (path) => {
    assert.equal((await page.goto(base + path)).status(), 200, path);
  };
  const axe = readFileSync(new URL(import.meta.resolve("axe-core/axe.min.js")), "utf8");
  const paths = [...readFileSync("dist/sitemap-0.xml", "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)];
  for (const [, url] of paths) {
    const path = new URL(url).pathname;
    await go(path);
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
  await go("/");
  const group = page.locator("[data-navbar] details").first();
  await group.locator("summary").press("Enter");
  await page.keyboard.press("Tab");
  assert.equal(await page.locator(":focus").getAttribute("href"), "/company");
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
  assert.equal(
    await page.locator("[aria-pressed=true]").getAttribute("data-product-category-button"),
    "body-care",
  );
  for (const button of await page.locator("[data-product-category-button]").all()) {
    await button.click();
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
  for (const path of ["/portofolio/", "/faq/"]) {
    await go(path);
    const details = page.locator("main details").nth(path === "/faq/" ? 1 : 0);
    assert.equal(await details.evaluate((el) => el.open), false);
    await details.locator("summary").press("Enter");
    assert.equal(await details.evaluate((el) => el.open), true);
  }

  await go("/contact/");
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
  await page.fill("#pesan", "A&?\nB");
  await submit.click();
  const drafts = await page.evaluate(() => window.drafts);
  assert.equal(drafts.length, 1);
  const url = new URL(drafts[0]);
  assert.equal(url.hostname, "wa.me");
  assert.match(url.searchParams.get("text"), /Tést & Team/);
  assert.match(url.searchParams.get("text"), /A&\?\nB/);
  const noJs = await browser.newPage({ javaScriptEnabled: false, viewport: mobile });
  await noJs.route("**/*", localOnly);
  await noJs.goto(base + "/contact/");
  assert.ok(await noJs.locator("#consultForm").isHidden());
  assert.ok(await noJs.locator('main a[href^="https://wa.me/"]').first().isVisible());
  await noJs.locator('a[href="#site-footer"]').click({ timeout: 5000 });
  assert.ok(noJs.url().endsWith("#site-footer"));
  await noJs.goto(base + "/products/");
  assert.ok(await noJs.locator("[data-product-category-panel]").last().isVisible());
  assert.ok(await noJs.locator("[data-product-preview] li").last().isVisible());
  assert.deepEqual(errors, []);
  console.log(`Chromium OK, axe on ${paths.length} pages plus mobile and keyboard interactions`);
} finally {
  await browser.close();
}
