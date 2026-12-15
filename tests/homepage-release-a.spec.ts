import { expect, test } from "@playwright/test";

test("homepage targets digital punch cards while keeping the protected phrase first in the title", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("viby-analytics-consent", "denied"));
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await expect(page).toHaveTitle("כרטיסייה דיגיטלית לעסק | כרטיסיות ניקוב דיגיטליות | וייבי Viby");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator("h1")).toHaveText("כרטיסיות ניקוב דיגיטליות לעסק");
    await expect(page.locator(".v2-hero-slogan")).toHaveText(width < 761
      ? "הלקוחות כבר מגיעים. תנו להם סיבה לחזור."
      : "הלקוחות כבר מגיעים אליכם. תנו להם סיבה לחזור.", { useInnerText: true });
    await expect(page.getByRole("heading", { name: "מה זה כרטיסיית ניקוב דיגיטלית?" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "כרטיסיית הטבות או כרטיסייה ששולמה מראש?" })).toBeVisible();
    await expect(page.locator(".v2-home-card-figure img")).toHaveAttribute("alt", "כרטיס ניקוב דיגיטלי עם 7 מתוך 10 ניקובים");
    await expect(page.locator(".v2-home-answer a[href='/digital-wallet']")).toBeVisible();
    // The explainer sections sit below the real businesses and price, right above the buying guide.
    expect(await page.locator(".social-proof, .v2-price-strip, .v2-home-answers, .v2-buying-guide").evaluateAll((sections) =>
      sections.map((section) => section.classList[0] === "v2-section" ? section.classList[1] : section.classList[0]),
    )).toEqual(["social-proof", "v2-price-strip", "v2-home-answers", "v2-buying-guide"]);
    await expect(page.locator("#buying-faq-punch-card")).toHaveText("שאלות נפוצות על כרטיסייה דיגיטלית לעסק");
    if (width === 390) {
      await expect(page.locator(".v2-wallet-eyebrow-mobile")).toHaveText("הכרטיסייה שלכם ב־Wallet");
      await expect(page.locator(".v2-wallet-eyebrow-mobile")).toHaveCSS("direction", "rtl");
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test("homepage initial HTML has one Wallet heading and the approved links", async ({ request }) => {
  const response = await request.get("/");
  expect(response.status()).toBe(200);
  const html = await response.text();
  const walletHeadings = [...html.matchAll(/<h2 id="wallet-promo-title">([\s\S]*?)<\/h2>/g)];
  expect(walletHeadings).toHaveLength(1);
  expect(walletHeadings[0][1].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim())
    .toBe("הכרטיסייה הדיגיטלית שלכם ישר ל־Apple Wallet ול־Google Wallet");
  // Match each contextual link's own href and anchor text; the footer and product grid link to the same pages.
  for (const [path, label] of [
    ["/why-customers-dont-return", "למה לקוחות לא חוזרים לעסק"],
    ["/customer-retention", "מועדון לקוחות דיגיטלי לעסקים קטנים"],
    ["/pricing", "לכל מחירי הכלים"],
  ]) {
    expect(html).toMatch(new RegExp(`<a\\b[^>]*href="${path}"[^>]*>${label}</a>`));
  }
  expect(html).toMatch(/<a\b[^>]*class="v2-button v2-button-ghost"[^>]*href="\/viby-rate"[^>]*>כרטיס NFC לביקורות גוגל<\/a>/);
  const paperFaq = html.match(/<summary>מה ההבדל בין כרטיסיית ניקוב דיגיטלית לכרטיסיית נייר\?<\/summary>([\s\S]*?)<\/details>/)?.[1] ?? "";
  expect(paperFaq).toMatch(/<a\b[^>]*href="\/why-customers-dont-return"[^>]*>למה לקוחות לא חוזרים לעסק<\/a>/);
});
