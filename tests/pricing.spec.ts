import { expect, test } from "@playwright/test";
import { commercialTerms, monthlyPrice } from "../src/lib/commercial";
import { siteConfig } from "../src/lib/site";

const services = ["punch-card", "smart-wheel", "wallet", "viby-rate", "viby-tap"] as const;
const title = "כמה עולה כרטיסייה דיגיטלית לעסק? | וייבי Viby";
const description = "כמה עולה כרטיסייה דיגיטלית לעסק? הכירו את המחירים של וייבי (Viby) לכרטיסיות ניקוב דיגיטליות, מועדוני לקוחות וכלים לשימור לקוחות בעסקים קטנים ובינוניים.";
const whatsappCta = "לשיחת התאמה קצרה והצעת מחיר מלאה בוואטסאפ";
const whatsappMessage = "היי, הגעתי מעמוד המחירים של וייבי ואשמח להצעת מחיר לכלים שמתאימים לעסק שלי.";
const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

test("pricing renders approved metadata, live commercial values and crawlable links", async ({ page, request }) => {
  const response = await request.get("/pricing");
  expect(response.status()).toBe(200);
  const html = await response.text();
  expect(html).toContain(`<title>${title}</title>`);
  expect(html).toContain(`content="${description}"`);
  expect(html).toContain('rel="canonical" href="https://joinviby.co.il/pricing"');
  expect(html).toContain('lang="he-IL" dir="rtl"');
  expect(html).not.toMatch(/<meta name="robots" content="[^"]*noindex/);
  for (const path of ["/", "/customer-retention", "/terms#terms-8", "/smart-wheel", "/digital-wallet", "/viby-rate", "/viby-tap"]) {
    expect(html).toContain(`href="${path}"`);
  }
  await page.goto("/pricing");
  await expect(page).toHaveTitle(title);
  await expect(page.locator("h1")).toHaveText("כמה עולה כרטיסייה דיגיטלית לעסק?");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.getByRole("heading", { level: 2, name: "הכלים שלנו, המחירים שלכם" })).toBeVisible();
  for (const service of services) {
    const card = page.locator(`[data-pricing-card="${service}"]`);
    await expect(card).toContainText(`${monthlyPrice(service)} ₪`);
    await expect(card).toContainText("לחודש לכלי");
  }
  const upCard = page.locator('[data-pricing-card="viby-up"]');
  await expect(upCard.locator("p")).toHaveText("הפתרון המלא לנוכחות של העסק בגוגל");
  await expect(upCard).not.toContainText(/₪|לחודש|\d+\s*שקלים/);
  await expect(upCard.getByRole("link", { name: whatsappCta })).toHaveAttribute("href", whatsappUrl);
  for (const term of [commercialTerms.commitment, commercialTerms.priceNotice, commercialTerms.sign, commercialTerms.delivery, commercialTerms.setup]) {
    await expect(page.locator("main")).toContainText(term);
  }
  await expect(page.locator('a[data-analytics-location="final_cta"][href^="https://wa.me/"]')).toHaveText(whatsappCta);
  await expect(page.locator('a[data-analytics-location="final_cta"][href^="https://wa.me/"]')).toHaveAttribute("href", whatsappUrl);
  await expect(page.locator('a[data-analytics-location="final_cta"][href^="tel:"]')).toHaveAttribute("href", `tel:+${siteConfig.whatsappNumber}`);
  await expect(page.locator('footer a[href="/pricing"]')).toHaveText("מחירים");
});

test("pricing is readable and usable on mobile and desktop", async ({ page }, testInfo) => {
  await page.addInitScript(() => localStorage.setItem("viby-analytics-consent", JSON.stringify({
    version: 1, value: "denied", savedAt: Date.now(),
  })));
  for (const width of [320, 390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/pricing");
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.locator("main")).toHaveCSS("direction", "rtl");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${width}px overflow`).toBe(true);
    for (const card of await page.locator("[data-pricing-card]").all()) {
      expect(await card.evaluate((element) => {
        const rect = element.getBoundingClientRect();
        return rect.left >= -1 && rect.right <= innerWidth + 1 && rect.width > 0;
      })).toBe(true);
    }
    for (const action of await page.locator('a[data-analytics-location="final_cta"]').all()) {
      await action.scrollIntoViewIfNeeded();
      await expect(action).toBeVisible();
    }
    if (width === 390 || width === 1440) {
      await page.screenshot({ path: testInfo.outputPath(`pricing-${width}.png`), fullPage: true });
    }
  }
});

test("pricing contact actions keep sales analytics attribution", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("viby-analytics-consent", JSON.stringify({
    version: 1, value: "granted", savedAt: Date.now(),
  })));
  await page.route("**/googletagmanager.com/**", (route) =>
    route.fulfill({ contentType: "application/javascript", body: "/* isolated analytics loader */" }),
  );
  await page.route(/google-analytics\.com/, (route) => route.fulfill({ status: 204 }));
  await page.goto("/pricing");
  for (const [selector, name] of [
    ['a[data-analytics-location="final_cta"][href^="https://wa.me/"]', "click_whatsapp"],
    ['a[data-analytics-location="final_cta"][href^="tel:"]', "click_phone"],
  ] as const) {
    const action = page.locator(selector);
    await action.evaluate((link) => link.addEventListener("click", (event) => event.preventDefault()));
    await action.click();
    const events = await page.evaluate((eventName) => (window.dataLayer ?? [])
      .map((item) => Array.from(item as ArrayLike<unknown>))
      .filter((item) => item[0] === "event" && item[1] === eventName), name);
    expect(events).toHaveLength(1);
    expect(events[0][2]).toMatchObject({ cta_location: "final_cta", contact_type: "sales", product_id: "none", page_path: "/pricing" });
  }
});
