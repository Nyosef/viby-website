import { expect, test, type Page } from "@playwright/test";
import { privacyRelease, termsRelease } from "../src/lib/legal-release";

async function storeChoice(page: Page, value: "granted" | "denied" = "denied") {
  await page.addInitScript((value) => localStorage.setItem("viby-analytics-consent", JSON.stringify({ version: 1, value, savedAt: Date.now() })), value);
}

async function analyticsEvents(page: Page) {
  return page.evaluate(() => (window.dataLayer ?? []).map((entry) => Array.from(entry as ArrayLike<unknown>)).filter((args) => args[0] === "event"));
}

test.beforeEach(async ({ page }) => {
  await page.route(/googletagmanager\.com|google-analytics\.com/, (route) => route.fulfill({ contentType: "application/javascript", body: "/* external measurement isolated */" }));
});

test("company profiles and readable logo are consistent in the visible site and Organization schema", async ({ page, request }) => {
  await storeChoice(page);
  const instagram = "https://www.instagram.com/viby.il/";
  const linkedin = "https://www.linkedin.com/company/vibyil/";
  for (const path of ["/", "/digital-wallet", "/viby-up"]) {
    await page.goto(path);
    const footer = page.locator("footer");
    await expect(footer.locator(`a[href="${instagram}"]`)).toContainText("Instagram");
    await expect(footer.locator(`a[href="${linkedin}"]`)).toContainText("LinkedIn");
    await expect(footer.locator(`a[href="${instagram}"]`)).toBeVisible();
    await expect(footer.locator(`a[href="${linkedin}"]`)).toBeVisible();
    const graph = await page.locator('script[type="application/ld+json"]').allTextContents();
    const nodes = graph.flatMap((json) => {
      const document = JSON.parse(json);
      return document["@graph"] ?? [document];
    });
    const organization = nodes.filter((node) => node["@type"] === "Organization");
    const website = nodes.filter((node) => node["@type"] === "WebSite");
    expect(organization).toHaveLength(1);
    expect(website).toHaveLength(1);
    expect(organization[0]).toMatchObject({
      "@id": "https://joinviby.co.il/#organization",
      sameAs: [instagram, linkedin],
      logo: { "@type": "ImageObject", url: "https://joinviby.co.il/icon.png" },
    });
    expect(website[0]["@id"]).toBe("https://joinviby.co.il/#website");
  }
  await page.goto("/about");
  const contact = page.getByRole("navigation", { name: "קישורי קשר ומידע" });
  await expect(contact.getByRole("link", { name: "Instagram" })).toHaveAttribute("href", instagram);
  await expect(contact.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", linkedin);
  await expect(contact.getByRole("link", { name: "LinkedIn" })).toBeVisible();
  const logo = await request.get("/icon.png");
  expect(logo.status()).toBe(200);
  expect(logo.headers()["content-type"]).toContain("image/png");
});

test("secondary-page headers keep their logo, navigation and action in one desktop row", async ({ page }) => {
  await storeChoice(page);
  for (const path of ["/terms", "/privacy", "/support", "/how-it-works"]) {
    await page.goto(path);
    const header = page.locator(".site-header");
    const headerBox = await header.boundingBox();
    const brandBox = await header.locator(".brand").boundingBox();
    const navBox = await header.locator(".desktop-nav").boundingBox();
    const actionBox = await header.locator(".header-cta").boundingBox();
    expect(headerBox?.height).toBeLessThan(100);
    expect(brandBox && navBox && actionBox).toBeTruthy();
    expect(Math.abs(brandBox!.y - actionBox!.y)).toBeLessThan(25);
    expect(Math.abs(navBox!.y - actionBox!.y)).toBeLessThan(25);
  }
});

for (const [path, total] of [["/", "237"], ["/smart-wheel", "237"], ["/digital-wallet", "237"], ["/viby-rate", "237"], ["/viby-tap", "237"], ["/viby-up", null]] as const) {
  test(`${path}: minimum, total price, sign and delivery agree`, async ({ page }) => {
    await storeChoice(page);
    await page.goto(path);
    const disclosure = page.locator(path === "/viby-up" ? ".up-hero .commercial-disclosure" : ".v2-price-strip .commercial-disclosure");
    await expect(disclosure).toContainText("3 חודשים");
    await expect(disclosure).toContainText("מחירי המנוי המוצגים הם מחירים סופיים למנוי");
    await expect(disclosure).not.toContainText("עוסק פטור");
    await expect(disclosure).not.toContainText("לא נגבה מע״מ");
    await expect(disclosure).toContainText("משלוח בתשלום נפרד");
    if (total) await expect(disclosure).toContainText(`${total} ₪`);
    else await expect(disclosure).toContainText("הצעת מחיר אישית");
    const gift = page.locator(".setup-gift");
    await expect(gift).toContainText("לאחר אימות התשלום");
    await expect(gift).toContainText("שלט ממותג אחד");
    await expect(gift).toContainText("ייצור השלט והמשלוח מתואמים בנפרד");
    await expect(page.getByText("עד יום העסקים הבא", { exact: false })).toHaveCount(0);
    await expect(page.getByText(/העלות הפיזית נסגרים|והעלות נסגרים לפני הייצור/)).toHaveCount(0);
    await page.setViewportSize({ width: 375, height: 800 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    if (path === "/") {
      await disclosure.scrollIntoViewIfNeeded();
      await expect.poll(() => page.locator(".v2-price-strip-inner").evaluate((el) => getComputedStyle(el).opacity)).toBe("1");
      await disclosure.locator("..").screenshot({ path: "/tmp/viby-price-mobile.png" });
      await gift.screenshot({ path: "/tmp/viby-gift-mobile.png" });
    }
  });
}

test("lead submission requests a callback without accepting a subscription or sending real notifications", async ({ page }) => {
  await storeChoice(page);
  let payload: Record<string, unknown> | undefined;
  await page.route("**/api/punch-card-lead", async (route) => {
    payload = route.request().postDataJSON();
    await route.fulfill({ json: { ok: true } });
  });
  await page.goto("/");
  const section = page.locator(".v2-punch-lead");
  await expect(section).toContainText("שליחת הטופס אינה הזמנת מנוי ואינה יוצרת חיוב");
  await expect(section.locator("input[type=checkbox]")).toHaveCount(0);
  await expect(section.locator('img[src*="wikimedia"]')).toHaveCount(0);
  await section.getByRole("textbox", { name: "שם", exact: true }).fill("בדיקת אתר");
  await section.getByRole("textbox", { name: "טלפון", exact: true }).fill("0500000000");
  await section.getByRole("button", { name: "אני רוצה קישור לתשלום מאובטח" }).click();
  await expect(section.getByRole("status")).toContainText("פנייתכם התקבלה");
  expect(payload).toMatchObject({ name: "בדיקת אתר", phone: "0500000000" });
  expect(payload).not.toHaveProperty("termsAccepted");
  expect(payload).not.toHaveProperty("orderId");
});

for (const path of ["/", "/how-it-works"]) {
  test(`${path}: Vimeo waits for a separate click even with analytics approved`, async ({ page }) => {
    await storeChoice(page, "granted");
    const requests: string[] = [];
    page.on("request", (request) => { if (/vimeo|vimeocdn|wikimedia/.test(request.url())) requests.push(request.url()); });
    await page.route("https://player.vimeo.com/**", (route) => route.fulfill({ contentType: "text/html", body: "<html><body>Video test</body></html>" }));
    await page.goto(path);
    await expect(page.locator('iframe[src*="vimeo"]')).toHaveCount(0);
    expect(requests).toHaveLength(0);
    await page.locator(".video-consent-preview button").click();
    const player = page.locator('iframe[src*="vimeo"]');
    await expect(player).toHaveAttribute("src", /dnt=1/);
    await expect.poll(() => requests.length).toBe(1);
  });
}

test("analytics refusal, approval and withdrawal persist and suppress events", async ({ page, context }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "המשך ללא מדידה", exact: true }).click();
  await expect(page.locator(".privacy-preferences-toggle")).toHaveCount(0);
  await expect(page.locator("footer .privacy-preferences-link")).toHaveCount(1);
  await expect(page.locator("footer .privacy-preferences-link")).not.toBeInViewport();
  expect(await analyticsEvents(page)).toHaveLength(0);
  await expect(page.locator("#viby-ga4-loader")).toHaveCount(0);
  await page.getByRole("button", { name: "העדפות פרטיות", exact: true }).click();
  const panel = page.getByRole("dialog", { name: "העדפות פרטיות", exact: true });
  await panel.getByRole("button", { name: "אישור מדידה", exact: true }).click();
  await expect.poll(async () => (await analyticsEvents(page)).length).toBeGreaterThan(0);
  await context.addCookies([{ name: "_ga", value: "test", url: "http://localhost:3100" }]);
  await page.getByRole("button", { name: "העדפות פרטיות", exact: true }).click();
  await panel.getByRole("button", { name: "הפסקת מדידה", exact: true }).click();
  const eventCount = (await analyticsEvents(page)).length;
  await page.getByRole("button", { name: "העדפות פרטיות", exact: true }).click();
  await expect(panel).toContainText("כבויה");
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem("viby-analytics-consent")!))).toMatchObject({ version: 1, value: "denied" });
  expect((await context.cookies()).some((cookie) => cookie.name === "_ga")).toBe(false);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "העדפות פרטיות", exact: true })).toBeFocused();
  expect((await analyticsEvents(page)).length).toBe(eventCount);
  await page.reload();
  await expect(page.locator(".analytics-consent")).toHaveCount(0);
  await expect(page.locator("#viby-ga4-loader")).toHaveCount(0);
  expect(await analyticsEvents(page)).toHaveLength(0);
});

for (const legacy of ["denied", "granted"]) {
  test(`legacy ${legacy}: preserve refusal and re-request outdated permission`, async ({ page }) => {
    await page.addInitScript((value) => localStorage.setItem("viby-analytics-consent", value), legacy);
    await page.goto("/");
    if (legacy === "denied") {
      await expect(page.locator(".analytics-consent")).toHaveCount(0);
      await expect.poll(() => page.evaluate(() => localStorage.getItem("viby-analytics-consent"))).toContain('"value":"denied"');
    } else await expect(page.locator(".analytics-consent")).toBeVisible();
    await expect(page.locator("#viby-ga4-loader")).toHaveCount(0);
  });
}

for (const [label, offset] of [["expired", -181 * 86400000], ["future", 86400000]] as const) {
  test(`${label} choice never authorizes measurement`, async ({ page }) => {
    await page.addInitScript((offset) => localStorage.setItem("viby-analytics-consent", JSON.stringify({ version: 1, value: "granted", savedAt: Date.now() + offset })), offset);
    await page.goto("/");
    await expect(page.locator(".analytics-consent")).toBeVisible();
    await expect(page.locator("#viby-ga4-loader")).toHaveCount(0);
  });
}

test("consent remains usable when browser storage is blocked", async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(window, "localStorage", { get() { throw new Error("Storage blocked"); } }));
  await page.goto("/");
  await page.getByRole("button", { name: "המשך ללא מדידה", exact: true }).click();
  await expect(page.locator(".analytics-consent")).toHaveCount(0);
  await page.getByRole("button", { name: "העדפות פרטיות", exact: true }).click();
  await page.getByRole("dialog", { name: "העדפות פרטיות", exact: true }).getByRole("button", { name: "אישור מדידה", exact: true }).click();
  await expect.poll(async () => (await analyticsEvents(page)).length).toBeGreaterThan(0);
});

for (const [key, version, oldDate] of [["terms", "2026-07-02", "02.07.2026"], ["privacy", "2026-08-10", "10.08.2026"]] as const) {
  test(`${key}: stable sections, printable text and excluded immutable archive`, async ({ page, request }) => {
    await storeChoice(page);
    await page.goto(`/${key}`);
    await expect(page.locator(".legal-version")).toContainText(key === "terms" ? termsRelease.version : privacyRelease.version);
    await expect(page.locator(".legal-document")).toContainText("055-263-9957");
    await expect(page.locator(".legal-document")).not.toContainText("עוסק פטור");
    await expect(page.locator(".legal-document")).not.toContainText("לא נגבה מע״מ");
    await expect(page.locator('.legal-document a[href="tel:+972552639957"]').first()).toBeVisible();
    await page.locator(`.legal-toc a[href="#${key}-8"]`).click();
    await expect(page).toHaveURL(new RegExp(`#${key}-8$`));
    await expect(page.locator(`#${key}-8`)).toBeVisible();
    await page.setViewportSize({ width: 375, height: 800 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    if (key === "terms") await page.locator("#terms-8").screenshot({ path: "/tmp/viby-terms-mobile.png" });
    await page.evaluate(() => { window.print = () => { document.body.dataset.printRequested = "true"; }; });
    await page.getByRole("button", { name: "הדפסה / שמירה כ־PDF" }).click();
    await expect(page.locator("body")).toHaveAttribute("data-print-requested", "true");
    await page.emulateMedia({ media: "print" });
    await expect(page.locator(".site-header")).toBeHidden();
    await expect(page.locator(".legal-toc")).toBeHidden();
    await expect(page.locator(".privacy-preferences-link")).toBeHidden();
    await expect(page.locator(".legal-document")).toBeVisible();
    await page.emulateMedia({ media: "screen" });
    const response = await page.goto(`/${key}/versions/${version}`);
    expect(response?.status()).toBe(200);
    expect(response?.headers()["x-robots-tag"]).toContain("noindex");
    await expect(page.locator(".legal-hero")).toContainText(oldDate);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect(sitemap).not.toContain("/versions/");
    expect((await request.get(`/${key}/versions/unknown`)).status()).toBe(404);
  });
}

test("emergency relief is prominent, linked from billing and printable on mobile", async ({ page }) => {
  await storeChoice(page);
  await page.goto("/terms");
  await expect(page.getByRole("link", { name: "למדיניות הסיוע לעסקים בחירום" })).toHaveAttribute("href", "#terms-8a");
  const reliefLink = page.locator('.legal-toc a[href="#terms-8a"]');
  await expect(reliefLink).toHaveText("8א. Viby – ממשיכים ביחד גם בחירום");
  await reliefLink.click();
  await expect(page).toHaveURL(/#terms-8a$/);
  const relief = page.locator("#terms-8a");
  await expect(relief).toContainText("50%");
  await expect(relief).toContainText("70%");
  await expect(relief).toContainText("שני מרחבי הנחיות נפרדים");
  await expect(relief).toContainText("30% לפחות");
  await expect(relief).toContainText("שלושה חודשים");
  await expect(relief).toContainText("ייצוא שימושי");
  await expect(page.locator('#terms-8 a[href="#terms-8a"]')).toBeVisible();
  await expect(page.locator('#terms-12 a[href="#terms-8a"]')).toBeVisible();
  await page.setViewportSize({ width: 375, height: 800 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await relief.screenshot({ path: "/tmp/viby-emergency-relief-mobile.png" });
  await page.emulateMedia({ media: "print" });
  await expect(relief).toBeVisible();
});

for (const key of ["terms", "privacy"] as const) {
  test(`${key}: corrected October archives remain available`, async ({ page, request }) => {
    await storeChoice(page);
    await page.goto(`/${key}`);
    const sitemap = await (await request.get("/sitemap.xml")).text();
    await expect(page.getByRole("link", { name: "לגרסה הקודמת" })).toHaveAttribute("href", `/${key}/versions/${key === "terms" ? "2026-10-21" : "2026-10-19"}`);
    for (const [version, date] of [["2026-10-19", "19.10.2026"], ["2026-10-08", "08.10.2026"]] as const) {
      const response = await page.goto(`/${key}/versions/${version}`);
      expect(response?.status()).toBe(200);
      expect(response?.headers()["x-robots-tag"]).toContain("noindex");
      await expect(page.locator(".legal-version")).toContainText(version);
      await expect(page.locator(".legal-hero")).toContainText(date);
      await expect(page.locator(".legal-hero")).toContainText("פרטי הקשר בגרסה זו תוקנו");
      await expect(page.locator(".legal-document")).toContainText("055-263-9957");
      await expect(page.locator(".legal-document")).not.toContainText("עוסק פטור");
      await expect(page.locator(".legal-document")).not.toContainText("לא נגבה מע״מ");
      await expect(page.locator(".legal-hero")).toContainText("עותק המקור נשמר");
      await expect(page.locator('.legal-document a[href="tel:+972552639957"]').first()).toBeVisible();
      if (key === "terms" && version === "2026-10-08") await expect(page.locator("#terms-8a")).toHaveCount(0);
      expect(sitemap).not.toContain(`/${key}/versions/${version}`);
    }
  });
}

test("single-price Terms are a new version; 2026-10-21 Terms and current Privacy stay unchanged", async ({ page, request }) => {
  await storeChoice(page);
  expect(termsRelease.version).not.toBe("2026-10-21");
  expect(privacyRelease.version).toBe("2026-10-21");

  await page.goto("/terms");
  const pricing = page.locator("#terms-8");
  await expect(pricing).toContainText("לכל כלי בעל מחיר קבוע: החל מ־79 ₪ לחודש לכלי; החל מ־237 ₪ עבור המנוי לתקופה הראשונית.");
  await expect(pricing).not.toContainText("מחיר הכרטיסייה הוא");
  await expect(pricing).not.toContainText("49 ₪");

  const archive = await page.goto("/terms/versions/2026-10-21");
  expect(archive?.status()).toBe(200);
  expect(archive?.headers()["x-robots-tag"]).toContain("noindex");
  await expect(page.locator(".legal-version")).toContainText("2026-10-21");
  await expect(page.locator("#terms-8")).toContainText("לכלי אחר בעל מחיר קבוע: החל מ־49 ₪ לחודש לכלי; החל מ־147 ₪ עבור המנוי לתקופה הראשונית.");
  await expect(page.getByRole("link", { name: "למסמך העדכני" })).toHaveAttribute("href", "/terms");

  await page.goto("/privacy");
  await expect(page.locator(".legal-version")).toContainText("2026-10-21");
  expect((await request.get("/privacy/versions/2026-10-21")).status()).toBe(200);

  const current = await (await request.get("/api/legal/current")).json();
  expect(current.terms.version).toBe(termsRelease.version);
  expect(current.privacy.version).toBe("2026-10-21");
  expect((await request.get(`/api/legal/embedded/terms/2026-10-21`)).status()).toBe(200);
  expect((await request.get(`/api/legal/embedded/terms/${termsRelease.version}`)).status()).toBe(200);
});

test("UP demo keeps the original opening and happy path, with the revised attention reply and ticket cue", async ({ page }) => {
  await storeChoice(page);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/viby-up");
  await expect(page.locator(".up-review-link")).toBeVisible();
  await expect(page.locator(".up-ticket-opened")).toHaveCount(0);
  await page.getByRole("button", { name: "צריך תשומת לב" }).click();
  await expect(page.locator(".up-review-link")).toHaveCount(0);
  await expect(page.locator(".up-attention-reply")).toContainText("ממש מצטערים על ההמתנה הארוכה. חשוב לנו לכבד את הזמן שלך ולתת לך חוויה טובה יותר.");
  await expect(page.locator(".up-attention-reply")).toContainText("תודה ששיתפת אותנו — המשוב שלך חשוב לנו. נבדוק מה הוביל להמתנה ואיך נוכל להשתפר.");
  await expect(page.locator(".up-ticket-opened")).toBeVisible();
  await expect(page.locator(".up-ticket-opened")).toHaveText("פנייה נפתחה");
  const transcript = page.locator(".up-demo details");
  await transcript.locator("summary").click();
  await expect(transcript.locator("p").filter({ hasText: "היי דנה ☀️ איזה כיף שקפצת לקפה. איך היה אצלנו היום?" })).toHaveCount(2);
  await expect(transcript).toContainText("אם מתאים לך, נשמח שתשתפי את החוויה שלך גם ב־Google. כמה מילים ממך עוזרות לאנשים להכיר אותנו ולעסק שלנו לצמוח 🌱");
  await expect(transcript).toContainText("דנה נהנתה מהקפה, אך ציינה המתנה ארוכה. כדאי לחזור אליה באופן אישי.");
  await expect(transcript).not.toContainText("העוזרת האוטומטית");
  await expect(transcript).not.toContainText("הזמנה ניטרלית");
  await expect(transcript).toContainText("פנייה נפתחה לבעל העסק");
  await page.getByRole("button", { name: "היה מעולה" }).click();
  await expect(page.locator(".up-ticket-opened")).toHaveCount(0);
});

test("an open page stops measurement at the stored expiry", async ({ page }) => {
  await page.clock.install({ time: new Date("2026-10-08T12:00:00Z") });
  await page.addInitScript(() => localStorage.setItem("viby-analytics-consent", JSON.stringify({ version: 1, value: "granted", savedAt: Date.now() - 180 * 86400000 + 10_000 })));
  await page.goto("/");
  await expect.poll(async () => (await analyticsEvents(page)).length).toBeGreaterThan(0);
  await page.clock.fastForward(11_000);
  await expect(page.locator(".analytics-consent")).toBeVisible();
  expect(await page.evaluate(() => (window as unknown as Record<string, unknown>)["ga-disable-G-YLFYE45LK7"])).toBe(true);
});

test("malformed storage and cross-tab withdrawal cannot retain an old grant", async ({ page }) => {
  await storeChoice(page, "granted");
  await page.goto("/");
  await expect.poll(async () => (await analyticsEvents(page)).length).toBeGreaterThan(0);
  await page.evaluate(() => {
    localStorage.setItem("viby-analytics-consent", "malformed");
    window.dispatchEvent(new StorageEvent("storage", { key: "viby-analytics-consent", newValue: "malformed" }));
  });
  await expect(page.locator(".analytics-consent")).toBeVisible();
  await page.getByRole("button", { name: "אישור מדידה", exact: true }).click();
  await page.evaluate(() => {
    const value = JSON.stringify({ version: 1, value: "denied", savedAt: Date.now() });
    localStorage.setItem("viby-analytics-consent", value);
    window.dispatchEvent(new StorageEvent("storage", { key: "viby-analytics-consent", newValue: value }));
  });
  await page.getByRole("button", { name: "העדפות פרטיות", exact: true }).click();
  await expect(page.getByRole("dialog", { name: "העדפות פרטיות", exact: true })).toContainText("כבויה");
});

test("watching a video does not grant refused analytics permission", async ({ page }) => {
  await storeChoice(page);
  await page.route("https://player.vimeo.com/**", (route) => route.fulfill({ contentType: "text/html", body: "<html><body>Video test</body></html>" }));
  await page.goto("/how-it-works");
  await page.locator(".video-consent-preview button").click();
  await expect(page.locator('iframe[src*="vimeo"]')).toBeVisible();
  await expect(page.locator("#viby-ga4-loader")).toHaveCount(0);
  expect(await analyticsEvents(page)).toHaveLength(0);
});
