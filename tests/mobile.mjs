import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const base = new URL(process.argv[2]);
assert.equal(base.hostname, "127.0.0.1");
const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN });
try {
  console.log("Chromium", browser.version());
  for (const path of ["/", "/products/", "/contact/"]) {
    const samples = [];
    for (let trial = 0; trial < 3; trial++) {
      const page = await browser.newPage({
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 2,
        isMobile: true,
        hasTouch: true,
      });
      await page.route("**/*", (route) =>
        new URL(route.request().url()).origin === base.origin ? route.continue() : route.abort(),
      );
      const client = await page.context().newCDPSession(page);
      await client.send("Network.enable");
      await client.send("Network.emulateNetworkConditions", {
        offline: false,
        latency: 150,
        downloadThroughput: 200000,
        uploadThroughput: 93750,
      });
      await client.send("Emulation.setCPUThrottlingRate", { rate: 4 });
      await page.addInitScript(() => {
        window.metrics = { cls: 0, lcp: 0 };
        new PerformanceObserver((list) => {
          for (const e of list.getEntries()) if (!e.hadRecentInput) window.metrics.cls += e.value;
        }).observe({ type: "layout-shift", buffered: true });
        new PerformanceObserver((list) => {
          window.metrics.lcp = list.getEntries().at(-1).startTime;
        }).observe({ type: "largest-contentful-paint", buffered: true });
      });
      const response = await page.goto(new URL(path, base).href, { waitUntil: "networkidle" });
      assert.equal(response.status(), 200);
      await page.evaluate(() => document.fonts.ready);
      const sample = await page.evaluate(() => {
        const entries = [
          ...performance.getEntriesByType("navigation"),
          ...performance.getEntriesByType("resource"),
        ];
        const local = entries.filter((e) => new URL(e.name).origin === location.origin);
        return {
          bytes: local.reduce((n, e) => n + e.transferSize, 0),
          requests: local.length,
          external: entries.length - local.length,
          ...window.metrics,
        };
      });
      assert.ok(sample.lcp > 0);
      samples.push(sample);
      await page.close();
    }
    console.log(
      path,
      Object.fromEntries(
        Object.keys(samples[0]).map((key) => [
          key,
          samples.map((s) => s[key]).sort((a, b) => a - b)[1],
        ]),
      ),
    );
  }
} finally {
  await browser.close();
}
