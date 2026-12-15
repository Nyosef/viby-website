import type { Metadata } from "next";
import { monthlyPrice } from "@/lib/commercial";
import { seoReleaseDate } from "@/lib/seo-release";
import type { ServiceId } from "@/lib/services";
import { siteConfig } from "@/lib/site";

export type ProductSeo = {
  serviceId: ServiceId;
  path: "/" | `/${string}`;
  title: string;
  // A complete rendered title; do not append the default brand suffix.
  metadataTitle?: string;
  internalLinkLabel: string;
  description: string;
  metadataDescription?: string;
  primaryIntent: string;
  supportingIntents: readonly string[];
  schemaId: string;
  schemaName?: string;
  schemaAlternateNames?: readonly string[];
  homeHeadings?: {
    hero: string;
    benefits: string;
    buyingGuide: string;
    facts: string;
    comparison: string;
  };
  lastModified: string;
};

export const productSeoByService = {
  "punch-card": {
    serviceId: "punch-card",
    path: "/",
    title: "כרטיסייה דיגיטלית לעסק",
    metadataTitle: "כרטיסייה דיגיטלית לעסק | כרטיסיות ניקוב דיגיטליות | וייבי Viby",
    internalLinkLabel: "כרטיסייה דיגיטלית לעסק",
    description:
      "כרטיסייה דיגיטלית לעסק שמחליפה כרטיס ניקוב מנייר, נשמרת ב־Apple Wallet או Google Wallet ועוזרת להחזיר לקוחות — בלי אפליקציה.",
    metadataDescription:
      `כרטיסיות ניקוב דיגיטליות לעסק החל מ־${monthlyPrice("punch-card")} ₪ לחודש: כרטיס ניקוב דיגיטלי שנשמר ב־Apple Wallet או Google Wallet, בלי אפליקציה ללקוחות. כרטיסייה דיגיטלית לעסק עם הקמה בליווי Viby.`,
    primaryIntent: "כרטיסייה דיגיטלית לעסק",
    supportingIntents: [
      "כרטיס ניקוב דיגיטלי",
      "כרטיסיית נאמנות דיגיטלית",
      "כרטיסיית נייר",
    ],
    schemaId: "digital-punch-card",
    schemaName: "כרטיסיות ניקוב דיגיטליות לעסקים",
    schemaAlternateNames: [
      "כרטיסיית ניקוב דיגיטלית",
      "כרטיס ניקוב דיגיטלי",
      "כרטיסייה דיגיטלית לעסק",
      "כרטיס ניקובים דיגיטלי",
    ],
    homeHeadings: {
      hero: "כרטיסיות ניקוב דיגיטליות לעסק",
      benefits: "למה כרטיסיות ניקוב דיגיטליות מחזירות לקוחות",
      buyingGuide: "כל מה שחשוב לדעת לפני שבוחרים כרטיסיית ניקוב דיגיטלית",
      facts: "כמה עולה כרטיס ניקוב דיגיטלי?",
      comparison: "כרטיס ניקובים דיגיטלי או כרטיסיית נייר?",
    },
    lastModified: seoReleaseDate,
  },
  "smart-wheel": {
    serviceId: "smart-wheel",
    path: "/smart-wheel",
    title: "גלגל מזל דיגיטלי לעסקים",
    internalLinkLabel: "גלגל מזל דיגיטלי לעסקים",
    description:
      "גלגל מזל דיגיטלי לעסקים שמופעל בסריקת QR, מעניק פרסים שהעסק מגדיר והופך כל קנייה לסיבה לחזור בביקור הבא.",
    primaryIntent: "גלגל מזל דיגיטלי לעסקים",
    supportingIntents: [
      "משחק פרסים לעסק",
      "משחק שיווקי לעסק",
      "גלגל חכם",
      "QR",
    ],
    schemaId: "smart-wheel",
    lastModified: seoReleaseDate,
  },
  wallet: {
    serviceId: "wallet",
    path: "/digital-wallet",
    title: "כרטיס מתנה דיגיטלי לעסק",
    metadataTitle: "כרטיס מתנה דיגיטלי וגיפט קארד לעסק | וייבי Viby",
    internalLinkLabel: "כרטיס מתנה דיגיטלי לעסק",
    description:
      "מערכת כרטיסי מתנה דיגיטליים וגיפט קארד לעסק: מוכרים מתנה או יתרה עם בונוס, ושומרים את הכרטיס ב־Apple Wallet או Google Wallet — בלי אפליקציה.",
    primaryIntent: "כרטיס מתנה דיגיטלי לעסק",
    supportingIntents: [
      "מערכת כרטיסי מתנה לעסק",
      "יתרה עם בונוס",
      "Apple Wallet",
      "Google Wallet",
    ],
    schemaId: "digital-wallet",
    lastModified: seoReleaseDate,
  },
  "viby-up": {
    serviceId: "viby-up",
    path: "/viby-up",
    title: "Viby UP — קשרי לקוחות ב־WhatsApp בעזרת AI",
    internalLinkLabel: "Viby UP — קשרי לקוחות בעזרת AI",
    description: "וייבי אפ ממשיכה את הקשר אחרי הביקור: שיחה אישית ב־WhatsApp, הבנת חוויית הלקוח באמצעות AI ועדכון לבעל העסק כשצריך תשומת לב אישית.",
    primaryIntent: "קשרי לקוחות ב־WhatsApp",
    supportingIntents: ["וייבי אפ", "Viby UP", "מעקב אחרי חוויית לקוח", "AI לעסקים"],
    schemaId: "viby-up",
    lastModified: "2026-10-08",
  },
  "viby-rate": {
    serviceId: "viby-rate",
    path: "/viby-rate",
    title: "כרטיס NFC לביקורות גוגל לעסק",
    metadataTitle: "כרטיס NFC לביקורות גוגל לעסק – טאפ או QR | וייבי Viby",
    internalLinkLabel: "כרטיס NFC לביקורות גוגל",
    description:
      "כרטיס NFC לביקורות גוגל שמוביל לקוחות ישירות לעמוד הדירוג של העסק ומקצר את הדרך לביקורת אמיתית — בלי חיפוש ובלי הקלדה.",
    metadataDescription:
      `כרטיס NFC לביקורות גוגל לעסק: הלקוח מצמיד את הטלפון או סורק QR ומגיע ישר לכתיבת ביקורת ב־Google. החל מ־${monthlyPrice("viby-rate")} ₪ לחודש.`,
    primaryIntent: "כרטיס NFC לביקורות גוגל",
    supportingIntents: [
      "שלט NFC לביקורות גוגל",
      "כרטיס ביקורות גוגל לעסק",
      "Google Reviews",
    ],
    schemaId: "viby-rate",
    lastModified: seoReleaseDate,
  },
  "viby-tap": {
    serviceId: "viby-tap",
    path: "/viby-tap",
    title: "שלט NFC ועמוד קישורים לעסק",
    internalLinkLabel: "שלט NFC ועמוד קישורים לעסק",
    description:
      "שלט NFC לעסק עם QR שפותח עמוד קישורים ממותג לביקורות גוגל, Instagram, WhatsApp, Waze ואתר העסק — בעמוד אחד שניתן לעדכן.",
    primaryIntent: "שלט NFC לעסק",
    supportingIntents: [
      "עמוד קישורים לעסק",
      "מדבקת NFC לעסק",
      "QR לעסק",
    ],
    schemaId: "viby-tap",
    lastModified: seoReleaseDate,
  },
} as const satisfies Record<ServiceId, ProductSeo>;

export const productSeoEntries = Object.values(productSeoByService);

export const productSeoByPath: ReadonlyMap<string, ProductSeo> = new Map(
  productSeoEntries.map((entry) => [entry.path, entry]),
);

export function getProductPath(serviceId: ServiceId) {
  return productSeoByService[serviceId].path;
}

export function createPageMetadata(
  seo: Pick<ProductSeo, "path" | "title" | "description" | "metadataTitle" | "metadataDescription">,
  image = siteConfig.ogImage,
): Metadata {
  const brandedTitle = seo.metadataTitle ?? `${seo.title} | ${siteConfig.titleBrand}`;
  const description = seo.metadataDescription ?? seo.description;

  return {
    title: { absolute: brandedTitle },
    description,
    alternates: {
      canonical: seo.path,
      languages: { "he-IL": seo.path },
    },
    openGraph: {
      type: "website",
      url: seo.path,
      siteName: siteConfig.name,
      title: brandedTitle,
      description,
      locale: siteConfig.locale,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${seo.title} — ${siteConfig.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: brandedTitle,
      description,
      images: [{ url: image, alt: `${seo.title} — ${siteConfig.name}` }],
    },
  };
}
