import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";

test("a search visitor keeps the recipe and can export the actual cut list", async ({ page }) => {
  await page.goto("/calculators/how-many-2x2-stickers-fit-on-an-a4-sheet/");
  await page.getByRole("button", { name: "Essential only" }).click();
  await expect(page.getByRole("img", { name: "Sticker layout preview" })).toBeVisible();
  await page.getByRole("link", { name: "Adjust this layout" }).click();
  await expect(page.getByRole("radio", { name: "Cricut A4", exact: true })).toBeChecked();
  await expect(page.locator(".item-card")).toHaveCount(1);
  const [download] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Cut list CSV" }).click()]);
  const path = await download.path();
  expect(path).toBeTruthy();
  const content = await readFile(path!, "utf8");
  expect(content).toContain("sheet,item,x_in,y_in,width_in,height_in,rotated");
  expect(content).toContain("2 x 2 in sticker");
});

test("consented funnel events omit calculator inputs and count checkout clicks separately", async ({ page }) => {
  const events: Record<string, unknown>[] = [];
  await page.route("**/api/events", async (route) => { events.push(route.request().postDataJSON()); await route.fulfill({ status: 204 }); });
  await page.route("https://creem.io/product/**", (route) => route.fulfill({ status: 200, body: "Checkout destination test stub" }));
  await page.goto("/sticker-pricing-calculator/?utm_source=pinterest");
  expect(events).toHaveLength(0);
  await page.getByRole("button", { name: "Allow usage analytics" }).click();
  await page.getByLabel("Order / bundle price").fill("17");
  await expect.poll(() => events.some((event) => event.name === "calculator_used")).toBe(true);
  await page.getByRole("link", { name: "Preview the workbook · $9.90" }).click();
  await expect.poll(() => events.some((event) => event.name === "product_view")).toBe(true);
  await page.getByRole("link", { name: "Buy now with Creem" }).first().click();
  await expect.poll(() => events.some((event) => event.name === "checkout_click")).toBe(true);
  expect(events.every((event) => event.source === "pinterest")).toBe(true);
  expect(events.some((event) => event.name === "purchase")).toBe(false);
  expect(events.every((event) => !JSON.stringify(event).includes("utm_source") && !("costs" in event) && !("items" in event))).toBe(true);
});

test("declining analytics leaves calculations usable without emitting events", async ({ page }) => {
  let requests = 0;
  await page.route("**/api/events", (route) => { requests++; return route.fulfill({ status: 204 }); });
  await page.goto("/sticker-pricing-calculator/");
  await page.getByRole("button", { name: "Essential only" }).click();
  await page.getByLabel("Order / bundle price").fill("20");
  await expect(page.locator(".metric").filter({ hasText: "Profit" })).toContainText("$");
  expect(requests).toBe(0);
});

test("pricing pages and the worked example are discoverable and carry their own canonical URLs", async ({ page }) => {
  for (const path of ["/sticker-pricing-calculator/", "/etsy-sticker-profit-calculator/", "/guides/sticker-batch-pricing-example/"]) {
    await page.goto(path);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://sticker-fit.com${path}`);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  }
  await expect(page.getByRole("table")).toContainText("$9.55");
  const sitemap = await page.request.get("/sitemap.xml");
  expect(await sitemap.text()).toContain("/sticker-pricing-calculator/");
});

test("workbook preview and top purchase action are available on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/products/sticker-shop-starter-pack/");
  await page.getByRole("button", { name: "Essential only" }).click();
  await expect(page.getByRole("link", { name: "Buy now with Creem" }).first()).toBeInViewport();
  for (const image of await page.locator(".workbook-preview img").all()) {
    await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0)).toBe(true);
  }
  await page.goto("/sticker-pricing-calculator/");
  const panel = page.locator(".insights-panel");
  const bounds = await panel.boundingBox();
  expect(bounds!.x).toBeGreaterThanOrEqual(0);
  expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(390);
  await page.getByLabel("Order / bundle price").fill("20");
  await expect(page.getByLabel("Order / bundle price")).toHaveValue("20");
});

for (const [device, viewport] of [
  ["desktop", { width: 1440, height: 900 }],
  ["phone", { width: 390, height: 844 }],
] as const) {
  test.describe(device, () => {
    test.use({ viewport, isMobile: device === "phone", hasTouch: device === "phone" });

    test("counts a visible workbook offer and its preview click separately, once per tab", async ({ page }) => {
      const events: { name: string; page: string; placement: string }[] = [];
      await page.route("**/api/events", (route) => {
        events.push(route.request().postDataJSON());
        return route.fulfill({ status: 204 });
      });
      const pricing = "/sticker-pricing-calculator/";
      const card = page.locator(".insights-panel .product-offer");
      const offers = () => events.filter((event) => event.name.startsWith("offer_")).map((event) => event.name);
      const showFraction = (fraction: number) => card.evaluate((element, target) => {
        const rect = element.getBoundingClientRect();
        window.scrollBy({ top: rect.top - innerHeight + rect.height * target, behavior: "instant" });
      }, fraction);
      await page.goto(pricing);
      await page.getByRole("button", { name: "Allow usage analytics" }).click();
      await expect.poll(() => events.some((event) => event.name === "page_view")).toBe(true);
      for (const fraction of [0.04, 0.29]) {
        await showFraction(fraction);
        await expect(card).toBeInViewport({ ratio: fraction - 0.01 });
        await expect(card).not.toBeInViewport({ ratio: 0.3 });
        expect(offers()).toEqual([]);
      }
      await showFraction(0.31);
      await expect(card).toBeInViewport({ ratio: 0.3 });
      await expect.poll(offers).toEqual(["offer_impression"]);

      // Recalculate, re-enter the viewport and revisit the page in the same tab.
      await page.getByLabel("Order / bundle price").fill("20");
      await expect.poll(() => events.some((event) => event.name === "calculator_used")).toBe(true);
      for (let visit = 0; visit < 2; visit++) {
        if (visit) {
          await page.goto(pricing);
          await expect(page.getByRole("button", { name: "Turn off usage analytics" })).toBeVisible();
        }
        await card.getByRole("link", { name: /Preview the workbook/ }).click();
        await expect(page).toHaveURL(/\/products\/sticker-shop-starter-pack\/$/);
        await expect(page.getByRole("heading", { level: 1, name: "Sticker Shop Starter Pack" })).toBeVisible();
        await expect.poll(() => events.some((event) => event.name === "product_view")).toBe(true);
        expect(offers()).toEqual(["offer_impression", "offer_click"]);
      }
      for (const event of events.filter((event) => event.name.startsWith("offer_"))) {
        expect(event).toMatchObject({ page: pricing, placement: "pricing_result" });
        expect(Object.keys(event).sort()).toEqual(["consent", "landing", "name", "page", "placement", "session", "source"]);
      }
    });

    for (const privacy of ["declined", "doNotTrack", "globalPrivacyControl"] as const) {
      test(`workbook navigation works without events when privacy is ${privacy}`, async ({ page }) => {
        let requests = 0;
        await page.route("**/api/events", (route) => { requests++; return route.fulfill({ status: 204 }); });
        if (privacy !== "declined") {
          await page.addInitScript((signal) => {
            localStorage.setItem("stickerfit-analytics-consent", "allowed");
            Object.defineProperty(navigator, signal, { value: signal === "doNotTrack" ? "1" : true });
          }, privacy);
        }
        await page.goto("/sticker-pricing-calculator/");
        if (privacy === "declined") await page.getByRole("button", { name: "Essential only" }).click();
        await expect(page.getByRole("button", { name: "Allow usage analytics" })).toHaveCount(0);
        await page.getByRole("link", { name: /Preview the workbook/ }).click();
        await expect(page).toHaveURL(/\/products\/sticker-shop-starter-pack\/$/);
        await expect(page.getByRole("heading", { level: 1, name: "Sticker Shop Starter Pack" })).toBeVisible();
        expect(requests).toBe(0);
      });
    }

    test("keeps prices above $99 including cents and recalculates profit", async ({ page }) => {
      await page.goto("/sticker-pricing-calculator/");
      await page.getByRole("button", { name: "Essential only" }).click();
      const price = page.getByLabel("Order / bundle price");
      const profit = page.locator(".metric").filter({ hasText: "Profit" });
      await expect(page.getByLabel("Qty")).toHaveValue("24");
      for (const [amount, expected] of [["120", "$103.11"], ["100", "$85.11"], ["99.99", "$85.10"]]) {
        await price.fill(amount);
        await price.blur();
        await expect(price).toHaveValue(amount);
        await expect(profit).toContainText(expected);
      }
      await price.selectText();
      await price.pressSequentially("120.79");
      await price.blur();
      await expect(price).toHaveValue("120.79");
      await expect(profit).toContainText("$103.82");
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width);
    });

    test("opens the worked quote with the same layout, costs and editable postage", async ({ page }) => {
      await page.goto("/guides/sticker-batch-pricing-example/");
      await page.getByRole("button", { name: "Essential only" }).click();
      await page.getByRole("link", { name: "Try this $20 order with the sample costs" }).click();
      await expect(page).toHaveURL(/\/\?example=batch-30#planner$/);
      await expect(page.getByLabel("Qty")).toHaveValue("30");
      await expect(page.getByLabel("Order / bundle price")).toHaveValue("20");
      await expect(page.getByLabel("Fixed fees / order")).toHaveValue("0.45");
      const profit = page.locator(".metric").filter({ hasText: "Profit" });
      await expect(profit).toContainText("$9.55");
      const url = page.url();
      await page.getByLabel("Postage / order").fill("3");
      await expect(profit).toContainText("$6.55");
      await page.getByLabel("Shipping charged").fill("3");
      await expect(profit).toContainText("$9.25");
      expect(page.url()).toBe(url);
      await page.reload();
      await expect(profit).toContainText("$9.55");
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width);
    });
  });
}
