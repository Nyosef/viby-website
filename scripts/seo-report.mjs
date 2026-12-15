import { spawn } from "node:child_process";
import { access } from "node:fs/promises";

const port = 3417;
const canonicalOrigin = "https://joinviby.co.il";
const instagramUrl = "https://www.instagram.com/viby.il/";
const linkedinUrl = "https://www.linkedin.com/company/vibyil/";
const organizationLogoUrl = `${canonicalOrigin}/icon.png`;
const englishCafePath = "/en/industries/digital-punch-card-loyalty-cafe-israel-providers-pricing-2026";
const blackFridayPath = "/מבצעי-בלאק-פריידי-לכרטיסיות-ניקוב-דיגיטליות";
const blackFridayPhrase = "מבצעי בלאק פריידי לכרטיסיות ניקוב דיגיטליות";
const generalFaqQuestions = [
  "איזו תמיכה מקבלים וכמה זמן מתחייבים?",
  "האם Viby מתאימה גם לעסק קטן מחוץ למרכז?",
];
const punchCardTypesQuestion = "כמה סוגי כרטיסיות ניקוב אפשר ליצור?";
const punchCardSeoQuestions = [
  "כמה עולה כרטיס ניקוב דיגיטלי לעסק?",
  "איך עובדת כרטיסיית ניקוב דיגיטלית ביום־יום?",
  "מה ההבדל בין כרטיסיית ניקוב דיגיטלית לכרטיסיית נייר?",
];
const configuredOrigin = process.env.SEO_REPORT_ORIGIN;
const buildDirectory = process.env.NEXT_DIST_DIR || ".next";
const productionMode = Boolean(configuredOrigin);
const origin = productionMode
  ? validateProductionOrigin(configuredOrigin)
  : `http://127.0.0.1:${port}`;
const routes = [
  "/",
  "/smart-wheel",
  "/digital-wallet",
  "/viby-rate",
  "/viby-tap",
  "/viby-up",
  "/pricing",
  "/customer-retention",
  "/why-customers-dont-return",
  "/black-friday-small-business",
  blackFridayPath,
  "/business-faq",
  "/business-faq/free-digital-punch-card",
  "/business-faq/printable-vs-digital-punch-card",
  "/industries/cafes",
  englishCafePath,
  "/industries/car-washes",
  "/industries/bakeries",
  "/industries/hair-salons",
  "/about",
  "/how-it-works",
  "/support",
  "/terms",
  "/privacy",
];
if (routes.length !== 24) throw new Error(`Expected 24 public SEO routes, got ${routes.length}`);
const productExpectations = [
  {
    path: "/",
    label: "כרטיסייה דיגיטלית לעסק",
    title: "כרטיסייה דיגיטלית לעסק | כרטיסיות ניקוב דיגיטליות | וייבי Viby",
    schemaName: "כרטיסיות ניקוב דיגיטליות לעסקים",
    h1: "כרטיסיות ניקוב דיגיטליות לעסק",
    description:
      "כרטיסייה דיגיטלית לעסק שמחליפה כרטיס ניקוב מנייר, נשמרת ב־Apple Wallet או Google Wallet ועוזרת להחזיר לקוחות — בלי אפליקציה.",
    metadataDescription:
      "כרטיסיות ניקוב דיגיטליות לעסק החל מ־79 ₪ לחודש: כרטיס ניקוב דיגיטלי שנשמר ב־Apple Wallet או Google Wallet, בלי אפליקציה ללקוחות. כרטיסייה דיגיטלית לעסק עם הקמה בליווי Viby.",
    primaryIntent: "כרטיסייה דיגיטלית לעסק",
    requiredVisibleTerms: [
      "מועדון לקוחות חכם לעסקים",
      "כרטיסיית נאמנות דיגיטלית",
      "כרטיסיית נייר",
      "מה זה כרטיסיית ניקוב דיגיטלית?",
      "כרטיסיית הטבות או כרטיסייה ששולמה מראש?",
      "למה כרטיסיות ניקוב דיגיטליות מחזירות לקוחות",
      "כל מה שחשוב לדעת לפני שבוחרים כרטיסיית ניקוב דיגיטלית",
      "כמה עולה כרטיס ניקוב דיגיטלי?",
      "כרטיס ניקובים דיגיטלי או כרטיסיית נייר?",
    ],
    buyingGuide: {
      definitionHeading: "כרטיסייה דיגיטלית לעסקים עם ביקורים חוזרים",
      price: "החל מ־79 ₪ לחודש",
      operationalTerms: ["הלקוח מצטרף ושומר", "הצוות מנקב ומממש", "בעל העסק מנהל"],
      compatibilityTerms: ["Apple Wallet", "Google Wallet", "בלי להוריד אפליקציית Viby"],
      dataTerm: "נשמרים שם ומספר טלפון",
      comparisonTerm: "כרטיסיית נייר יכולה ללכת לאיבוד",
      faqs: [
        "מה העסק מקבל עם הכרטיסייה הדיגיטלית?",
        "האם הלקוח או הצוות צריכים להוריד אפליקציה?",
        "איך מוסיפים ניקוב ואיך מממשים את ההטבה?",
        "אילו פרטי לקוח נשמרים בכרטיסייה?",
        "מה קורה אם הלקוח מחליף או מאבד את הטלפון?",
        "כמה עולה הכרטיסייה וכמה זמן לוקח להתחיל?",
        ...punchCardSeoQuestions,
      ],
    },
    alternateName: ["כרטיסיית ניקוב דיגיטלית", "כרטיס ניקוב דיגיטלי", "כרטיסייה דיגיטלית לעסק", "כרטיס ניקובים דיגיטלי"],
  },
  {
    path: "/smart-wheel",
    label: "גלגל מזל דיגיטלי לעסקים",
    title: "גלגל מזל דיגיטלי לעסקים | וייבי Viby",
    h1: "גלגל מזל דיגיטלי שהופך כל קנייה לסיבה לחזור",
    description:
      "גלגל מזל דיגיטלי לעסקים שמופעל בסריקת QR, מעניק פרסים שהעסק מגדיר והופך כל קנייה לסיבה לחזור בביקור הבא.",
    primaryIntent: "גלגל מזל דיגיטלי לעסקים",
    requiredVisibleTerms: [
      "משחק פרסים לעסק",
      "משחק שיווקי לעסק",
      "גלגל חכם",
      "QR",
    ],
    buyingGuide: {
      definitionHeading: "משחק פרסים דיגיטלי שמחבר בין הקנייה לביקור הבא",
      price: "החל מ־79 ₪ לחודש",
      operationalTerms: ["הלקוח סורק ומשחק", "הצוות מאמת את הפרס", "בעל העסק שולט במשחק"],
      compatibilityTerms: ["נפתח בדפדפן", "אינו צריך להוריד אפליקציית Viby"],
      dataTerm: "הלקוח מזין שם ומספר טלפון",
      comparisonTerm: "הנחה כללית או הגרלה ידנית",
      faqs: [
        "מה מקבלים עם גלגל המזל הדיגיטלי?",
        "איך העסק בוחר פרסים והסתברויות?",
        "איך הצוות מאמת זכייה ומונע מימוש בטעות?",
        "האם הלקוח צריך אפליקציה ואילו פרטים הוא מזין?",
        "אפשר לשנות פרסים או להפעיל גלגל שונה בכל סניף?",
        "כמה עולה הגלגל וכמה זמן לוקח להפעיל אותו?",
      ],
    },
    alternateName: "גלגל חכם",
  },
  {
    path: "/digital-wallet",
    label: "כרטיס מתנה דיגיטלי לעסק",
    title: "כרטיס מתנה דיגיטלי וגיפט קארד לעסק | וייבי Viby",
    schemaName: "כרטיס מתנה דיגיטלי לעסק",
    h1: "כרטיס מתנה דיגיטלי לעסק שנשמר ישר בטלפון",
    description:
      "מערכת כרטיסי מתנה דיגיטליים וגיפט קארד לעסק: מוכרים מתנה או יתרה עם בונוס, ושומרים את הכרטיס ב־Apple Wallet או Google Wallet — בלי אפליקציה.",
    primaryIntent: "כרטיס מתנה דיגיטלי לעסק",
    requiredVisibleTerms: [
      "גיפט קארד לעסק: כרטיס מתנה נטען בארנק הדיגיטלי",
      "מערכת כרטיסי מתנה לעסק",
      "יתרה עם בונוס",
      "Apple Wallet",
      "Google Wallet",
    ],
    buyingGuide: {
      definitionHeading: "מערכת למכירת מתנות ויתרה דיגיטלית לעסק",
      price: "החל מ־79 ₪ לחודש",
      operationalTerms: ["הלקוח קונה ושומר", "הצוות בודק ומממש", "בעל העסק מגדיר"],
      compatibilityTerms: ["Apple Pay", "Google Pay", "Apple Wallet", "Google Wallet"],
      dataTerm: "נשמרים שם ומספר טלפון",
      comparisonTerm: "שובר מודפס או יתרה שנרשמת ידנית",
      faqs: [
        "אפשר לקנות את כרטיס המתנה למישהו אחר וגם לעצמי?",
        "מה העסק מקבל עם מערכת כרטיסי המתנה?",
        "איך משלמים ואיפה הכרטיס נשמר?",
        "איך הצוות בודק ומעדכן את היתרה במימוש?",
        "מה קורה במקרה של טלפון חדש או מימוש שגוי?",
        "כמה עולה המערכת וכמה זמן לוקח להתחיל?",
      ],
    },
    alternateName: "ארנק דיגיטלי",
  },
  {
    path: "/viby-rate",
    label: "כרטיס NFC לביקורות גוגל",
    title: "כרטיס NFC לביקורות גוגל לעסק – טאפ או QR | וייבי Viby",
    schemaName: "כרטיס NFC לביקורות גוגל לעסק",
    metadataDescription: "כרטיס NFC לביקורות גוגל לעסק: הלקוח מצמיד את הטלפון או סורק QR ומגיע ישר לכתיבת ביקורת ב־Google. החל מ־79 ₪ לחודש.",
    h1: "כרטיס NFC לביקורות גוגל — טאפ אחד והלקוח מדרג",
    description:
      "כרטיס NFC לביקורות גוגל שמוביל לקוחות ישירות לעמוד הדירוג של העסק ומקצר את הדרך לביקורת אמיתית — בלי חיפוש ובלי הקלדה.",
    primaryIntent: "כרטיס NFC לביקורות גוגל",
    requiredVisibleTerms: [
      "שלט NFC לביקורות גוגל",
      "כרטיס ביקורות גוגל לעסק",
      "Google Reviews",
    ],
    buyingGuide: {
      definitionHeading: "כרטיס או שלט NFC שמקצר את הדרך לביקורת אמיתית",
      price: "החל מ־79 ₪ לחודש",
      operationalTerms: ["הלקוח מצמיד או סורק", "הצוות מזמין לביקורת", "בעל העסק מאשר את היעד"],
      compatibilityTerms: ["NFC עובד בטלפון תואם", "QR משמש חלופה", "בסוללה או בטעינה"],
      dataTerm: "אינו נדרש להירשם ל־Viby",
      comparisonTerm: "לחפש את העסק ידנית",
      faqs: [
        "מה מקבלים בהזמנה של VibyRate?",
        "האם הכרטיס עובד גם ב־NFC וגם ב־QR?",
        "האם צריך אפליקציה, סוללה או טעינה?",
        "האם VibyRate מבטיח ביקורות או דירוג גבוה יותר?",
        "אפשר לשנות את קישור הביקורות או להזמין לכמה סניפים?",
        "כמה עולה VibyRate ומתי הוא מוכן לשימוש?",
      ],
    },
    alternateName: "VibyRate",
  },
  {
    path: "/viby-tap",
    label: "שלט NFC ועמוד קישורים לעסק",
    title: "שלט NFC ועמוד קישורים לעסק | וייבי Viby",
    h1: "שלט NFC לעסק שמרכז את כל הקישורים במקום אחד",
    description:
      "שלט NFC לעסק עם QR שפותח עמוד קישורים ממותג לביקורות גוגל, Instagram, WhatsApp, Waze ואתר העסק — בעמוד אחד שניתן לעדכן.",
    primaryIntent: "שלט NFC לעסק",
    requiredVisibleTerms: ["עמוד קישורים לעסק", "מדבקת NFC לעסק", "QR לעסק"],
    disallowedVisibleTerms: ["כרטיס ביקור דיגיטלי"],
    buyingGuide: {
      definitionHeading: "שלט NFC ועמוד קישורים שמחברים את העסק לטלפון",
      price: "החל מ־79 ₪ לחודש",
      operationalTerms: ["הלקוח מצמיד ובוחר", "הצוות רק מציג את השלט", "בעל העסק שולט בתוכן"],
      compatibilityTerms: ["NFC עובד בטלפון תואם", "QR נפתח באמצעות המצלמה", "אינו צריך להוריד אפליקציית Viby"],
      dataTerm: "אין צורך להירשם ל־Viby",
      comparisonTerm: "QR סטטי פותח בדרך כלל יעד קבוע אחד",
      faqs: [
        "מה העסק מקבל עם VibyTap?",
        "אילו קישורים אפשר להציג בעמוד?",
        "אפשר לשנות קישורים אחרי שהשלט כבר הודפס?",
        "איך VibyTap עובד בעסק עם כמה סניפים?",
        "האם צריך NFC או שאפשר להשתמש גם ב־QR?",
        "כמה עולה VibyTap וכמה זמן לוקח להקים ולקבל אותו?",
      ],
    },
    alternateName: "VibyTap",
  },
];
const productLinks = productExpectations.map(({ path, label }) => ({ path, label }));
productLinks.push({ path: "/viby-up", label: "Viby UP — קשרי לקוחות בעזרת AI" });
const productRoutes = new Set(productLinks.map((product) => product.path));
const productExpectationByPath = new Map(
  productExpectations.map((product) => [product.path, product]),
);
const guidedSetupPromise =
  "לאחר קבלת פרטי העסק, ההרשאות והאישורים הנדרשים, Viby מפעילה את השירות הדיגיטלי תוך עד 3 ימי עסקים. ימי עסקים: ראשון–חמישי, למעט חגים בישראל. ייצור השלט והמשלוח מתואמים בנפרד.";
const commercialLastModified = "2026-10-08";
const r1LastModified = "2026-11-01";
// Keep in sync with termsRelease and privacyRelease in src/lib/legal-release.ts.
const releaseLastModified = "2026-12-15";
const termsLastModified = releaseLastModified;
const privacyLastModified = "2026-10-21";
const aboutLastModified = "2026-10-20";
const customerRetentionLastModified = releaseLastModified;
const todayInIsrael = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Asia/Jerusalem",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
}).format(new Date());
const sitemapLastModifiedByRoute = new Map([
  ["/", releaseLastModified],
  ["/smart-wheel", releaseLastModified],
  ["/digital-wallet", releaseLastModified],
  ["/viby-rate", releaseLastModified],
  ["/viby-tap", releaseLastModified],
  ["/why-customers-dont-return", "2026-11-19"],
  ["/black-friday-small-business", "2026-11-19"],
  // Keep in sync with blackFridayContentUpdatedDate in src/lib/black-friday.ts.
  [blackFridayPath, todayInIsrael <= "2026-11-29" ? "2026-11-18" : "2026-11-30"],
  ["/business-faq", "2026-11-18"],
  ["/business-faq/free-digital-punch-card", releaseLastModified],
  ["/pricing", releaseLastModified],
  ["/business-faq/printable-vs-digital-punch-card", r1LastModified],
  ["/industries/cafes", releaseLastModified],
  ["/en/industries/digital-punch-card-loyalty-cafe-israel-providers-pricing-2026", "2026-10-26"],
  ["/industries/car-washes", releaseLastModified],
  ["/industries/bakeries", releaseLastModified],
  ["/industries/hair-salons", releaseLastModified],
  ["/support", "2026-10-26"],
  ["/how-it-works", r1LastModified],
]);
const aboutTitle = "אודות | וייבי Viby";
const aboutDescription =
  "הכירו את וייבי (Viby), מערכת ישראלית שמנגישה טכנולוגיה מתקדמת לעסקים קטנים ובינוניים. כרטיסיות דיגיטליות, גלגל מזל, כרטיסי מתנה, NFC וקשרי לקוחות.";
const customerRetentionTitle = "מועדון לקוחות לעסקים קטנים – דיגיטלי ובלי אפליקציה | וייבי Viby";
const customerRetentionDescription =
  "מועדון לקוחות דיגיטלי לעסקים קטנים, בלי אפליקציה ללקוח: השוו בין כרטיסיות ניקוב, פרסים וכרטיסי מתנה. בדקו עלויות, הקמה והתאמה לעסק עם וייבי (Viby).";
const editorialExpectations = new Map([
  ["/why-customers-dont-return", {
    publishedDate: "2026-11-19",
    title: "למה לקוחות לא חוזרים לעסק? איך מחזירים אותם | וייבי Viby",
    h1: "למה הלקוח ההוא לא חזר? מדריך לעסקים קטנים ובינוניים",
    description: "למה לקוחות לא חוזרים לעסק? מדריך מעשי לעסקים קטנים ובינוניים על ביקורים חוזרים, כרטיסיות דיגיטליות וקשר אישי עם לקוחות.",
    image: `${canonicalOrigin}/editorial/why-customers-dont-return-hero.webp`,
    socialImage: `${canonicalOrigin}/editorial/why-customers-dont-return-social.webp`,
  }],
  ["/black-friday-small-business", {
    publishedDate: "2026-11-19",
    title: "בלאק פריידי 2026 לעסקים: 5 רעיונות ללקוחות חוזרים | וייבי Viby",
    h1: "בלאק פריידי 2026 לעסקים קטנים ובינוניים: איך הופכים מבצע ללקוחות שחוזרים?",
    description: "חמישה רעיונות לבלאק פריידי 2026 לעסקים קטנים ובינוניים: הצעות משתלמות, הצטרפות למועדון לקוחות ומדידת ביקורים חוזרים.",
    image: `${canonicalOrigin}/editorial/black-friday-small-business-hero.webp`,
    socialImage: `${canonicalOrigin}/editorial/black-friday-small-business-social.webp`,
  }],
]);
const faqExpectations = new Map([
  ["/business-faq", {
    title: "שאלות נפוצות על כרטיסיות ניקוב ומועדון לקוחות לעסק | וייבי Viby",
    h1: "שאלות נפוצות לבעלי עסקים: כרטיסיות ניקוב ומועדון לקוחות",
    description: "שאלות נפוצות לבעלי עסקים על כרטיסיות ניקוב דיגיטליות, פתרונות חינמיים וכרטיסיות להדפסה. תשובות קצרות שיעזרו לבחור פתרון מתאים לעסק.",
  }],
  ["/business-faq/free-digital-punch-card", {
    title: "כרטיסיית ניקוב דיגיטלית בחינם? אפשרויות, מגבלות ומחיר | וייבי Viby",
    h1: "האם אפשר לקבל כרטיסייה דיגיטלית בחינם?",
    description: "כרטיסייה דיגיטלית בחינם לעסק: מה אפשר לעשות לבד, מתי צריך מערכת בתשלום, ומה מקבלים בוייבי? הסבר קצר ומחיר התחלתי ברור.",
    terms: ["פתרון חינמי שדורש עבודה ידנית", "79 ₪ לחודש לכלי", "237 ₪ למנוי בתקופה הראשונה", "מחירי המנוי המוצגים", "משלוח בתשלום נפרד"],
    photo: "/phase_1.jpg",
    related: "/business-faq/printable-vs-digital-punch-card",
  }],
  ["/business-faq/printable-vs-digital-punch-card", {
    title: "כרטיסיית ניקוב להדפסה או דיגיטלית? השוואה לעסק | וייבי Viby",
    h1: "כרטיסיית ניקוב להדפסה או דיגיטלית: מה עדיף לעסק?",
    description: "מתלבטים בין כרטיסיית ניקוב להדפסה לכרטיסייה דיגיטלית? היתרונות, החסרונות והעלויות שכל בעל עסק צריך להכיר לפני שבוחרים.",
    terms: ["כרטיסיית ניקוב להדפסה", "כרטיסייה דיגיטלית דורשת בדרך כלל מערכת בתשלום", "הצוות מעדכן ניקובים דרך אפליקציה ייעודית", "נייר יכול להספיק"],
    photo: "/phase3_new.jpg",
    related: "/business-faq/free-digital-punch-card",
  }],
]);
const industryExpectations = new Map([
  ["/industries/cafes", {
    title: "כרטיסיית ניקוב דיגיטלית לבית קפה ולעגלת קפה | וייבי Viby",
    description: "כרטיסייה דיגיטלית לבתי קפה ולעגלות קפה. הלקוחות סורקים QR, צוברים ניקובים ושומרים את הכרטיסייה ב־Apple Wallet או Google Wallet. הכירו את Viby.",
    h1: "כרטיסיית ניקוב דיגיטלית לבית קפה",
    terms: ["קפה עשירי במתנה", "גם כשיש תור ליד המכונה", "עובד מורשה", "איך מנקבים גם כשהדלפק עמוס?", "דוגמה להמחשה"],
    photo: "/social_proof_businesses/lihi-coffee-card-800.webp",
  }],
  ["/industries/car-washes", {
    title: "כרטיסיית ניקוב דיגיטלית לשטיפת רכב | וייבי Viby",
    description: "כרטיסיית נאמנות דיגיטלית לשטיפת רכב: לקוחות צוברים ניקובים אחרי ביקורים מזכים ושומרים את הכרטיסייה בארנק הדיגיטלי. הכירו את Viby.",
    h1: "כרטיסיית ניקוב דיגיטלית לשטיפת רכב",
    terms: ["שדרוג שירות אחרי 5 שטיפות", "הניקוב נשאר בשליטת הצוות", "חבילת שטיפות שנקנתה מראש", "מתי נספרת שטיפה, והאם זו חבילה מראש?", "דוגמה להמחשה"],
    photo: "/social_proof_businesses/magicwash-carwash-card-800.webp",
  }],
  ["/industries/bakeries", {
    title: "כרטיסייה דיגיטלית למאפייה ולקונדיטוריה | וייבי Viby",
    description: "כרטיסיית ניקוב דיגיטלית למאפיות ולקונדיטוריות. לקוחות צוברים ניקובים והטבות בכל קנייה מזכה ושומרים את הכרטיסייה בארנק הדיגיטלי. הכירו את וייבי.",
    h1: "כרטיסייה דיגיטלית למאפייה ולקונדיטוריה",
    terms: ["אחרי 8 קניות — מאפה לבחירה במתנה", "גם כשהדלפק עמוס בבוקר", "עובד מורשה", "איך מצטרפים ומקבלים ניקוב במאפייה?", "כמה סוגי כרטיסיות ניקוב אפשר ליצור?", "דוגמה להמחשה"],
    photo: "/industries/bakery-counter-illustrative.webp",
  }],
  ["/industries/hair-salons", {
    title: "כרטיסייה דיגיטלית למספרה ולברברשופ | וייבי Viby",
    description: "כרטיסיית ניקוב דיגיטלית למספרות וברברשופס. לקוחות צוברים ניקובים בביקורים מזכים ושומרים כרטיס נאמנות בארנק הדיגיטלי, בלי להוריד אפליקציה.",
    h1: "כרטיסייה דיגיטלית למספרה ולברברשופ",
    terms: ["אחרי 5 ביקורים — טיפול שיער במתנה", "בין תספורות עשויים לעבור שבועות", "עובד מורשה", "מתי נוסף ניקוב ומה קורה בין תספורות?", "כמה סוגי כרטיסיות ניקוב אפשר ליצור?", "דוגמה להמחשה"],
    photo: "/industries/salon-chair-illustrative.webp",
  }],
]);
const customerRetentionH1 = "מועדון לקוחות דיגיטלי לעסקים קטנים: בוחרים את הכלים שמתאימים לעסק שלכם";
const customerRetentionHeadings = [
  "מה זה מועדון לקוחות דיגיטלי?",
  "איזה מודל מועדון לקוחות מתאים לעסק שלכם?",
  "איך זה עובד ביום־יום: לקוח, צוות ובעל העסק",
  "הכלים של וייבי — מה כל אחד עושה ומה לא",
  "דוגמאות להפעלה לפי סוג עסק",
  "כמה עולה מועדון לקוחות דיגיטלי בוייבי?",
  "למי וייבי מתאימה — ומתי צריך פתרון אחר?",
  "שאלות נפוצות על מועדון לקוחות דיגיטלי",
  "בואו נבדוק מה מתאים לעסק שלכם",
];
const aboutSolutions = [
  ["/", "כרטיסיות דיגיטליות"],
  ["/smart-wheel", "גלגל מזל חכם"],
  ["/digital-wallet", "כרטיסי מתנה דיגיטליים"],
  ["/viby-tap", "Viby Tap"],
  ["/viby-rate", "Viby Rate"],
  ["/viby-up", "Viby UP"],
];
const aboutHeadings = [
  "מה זה וייבי?",
  "רצינו להביא לעסקים בישראל משהו אחר.",
  "טכנולוגיה טובה צריכה לעבוד בשבילכם.",
  "הפתרונות של וייבי",
  "אתם מתמקדים בעסק. אנחנו עוזרים בכל השאר.",
  "מאחורי הטכנולוגיה יש אנשים.",
  "יש עם מי לדבר.",
  "רוצים להכניס קצת יותר וייב לעסק?",
];
const analyticsLocations = new Set([
  "header",
  "hero",
  "price_strip",
  "mid_page_cta",
  "final_cta",
  "footer",
  "buying_guide",
  "support_page",
  "how_it_works",
  "punch_card_lead_form",
  "whatsapp_widget",
  "social_proof",
]);
const errors = [];

function validateProductionOrigin(value) {
  const url = new URL(value);
  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    url.search ||
    url.hash ||
    (url.pathname !== "/" && url.pathname !== "")
  ) {
    throw new Error(
      "SEO_REPORT_ORIGIN must be an HTTPS origin without credentials, path, query, or fragment.",
    );
  }
  return url.origin;
}

function assert(condition, message) {
  if (!condition) errors.push(message);
}

function matches(html, expression) {
  return [...html.matchAll(expression)];
}

function decodeHtml(value) {
  return value
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(Number.parseInt(code, 16)))
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number.parseInt(code, 10)))
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function normalizeText(value) {
  return decodeHtml(value).replace(/\s+/g, " ").trim();
}

function includesIgnoringWhitespace(value, expected) {
  return value.replace(/\s+/g, "").includes(expected.replace(/\s+/g, ""));
}

function textContent(html) {
  return normalizeText(
    html
      .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
      .replace(/<!--([\s\S]*?)-->/g, " ")
      .replace(/<[^>]+>/g, " "),
  );
}

function expectedCanonical(pathname) {
  return `${canonicalOrigin}${pathname === "/" ? "" : pathname}`;
}

async function waitForServer() {
  for (let attempt = 0; attempt < 50; attempt += 1) {
    try {
      const response = await fetch(origin);
      if (response.ok) return;
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  throw new Error("Timed out waiting for the local production server.");
}

async function checkPage(pathname, titles) {
  const response = await fetch(`${origin}${pathname}`);
  const html = await response.text();
  assert(response.status === 200, `${pathname}: expected 200, got ${response.status}`);
  assert(!html.includes("עוסק פטור") && !html.includes("לא נגבה מע״מ"), `${pathname}: public page exposes business tax status`);
  // Every fixed-price tool starts at 79 ₪; the former 49 ₪ / 147 ₪ prices must not reappear.
  assert(!/(?<![\d.,])(?:49|147)\s*₪|₪\s*(?:49|147)(?![\d.,])/.test(textContent(html)), `${pathname}: retired 49 ₪ / 147 ₪ price is visible`);
  if (pathname === englishCafePath) {
    assert(/<main[^>]+lang="en"[^>]+dir="ltr"/.test(html), `${pathname}: missing English LTR page language`);
  } else {
    assert(/<html[^>]+lang="he-IL"[^>]+dir="rtl"/.test(html), `${pathname}: missing he-IL RTL document language`);
  }

  const titleTags = matches(html, /<title>([^<]+)<\/title>/g);
  const descriptions = matches(html, /<meta name="description" content="([^"]+)"\s*\/>/g);
  const canonicals = matches(html, /<link rel="canonical" href="([^"]+)"\s*\/>/g);
  const headings = matches(html, /<h1(?:\s[^>]*)?>([\s\S]*?)<\/h1>/g);
  const jsonLd = matches(html, /<script type="application\/ld\+json">([^<]+)<\/script>/g);
  const parsedJsonLd = [];

  assert(titleTags.length === 1, `${pathname}: expected one title, got ${titleTags.length}`);
  assert(descriptions.length === 1, `${pathname}: expected one description, got ${descriptions.length}`);
  assert(canonicals.length === 1, `${pathname}: expected one canonical, got ${canonicals.length}`);
  const expectedCanonicalLink = pathname === "/" ? expectedCanonical(pathname) : new URL(expectedCanonical(pathname)).href;
  assert(canonicals[0]?.[1] === expectedCanonicalLink, `${pathname}: canonical is ${canonicals[0]?.[1] ?? "missing"}`);
  assert(headings.length === 1, `${pathname}: expected one H1, got ${headings.length}`);
  assert(!/<meta\b[^>]*\bname="keywords"/i.test(html), `${pathname}: meta keywords must be absent`);
  assert(jsonLd.length >= 1, `${pathname}: missing structured data`);
  const contactAnchors = matches(
    html,
    /<a\b[^>]*href="(?:https:\/\/wa\.me\/[^\"]+|tel:[^\"]+)"[^>]*>/g,
  );
  for (const [contactAnchor] of contactAnchors) {
    const location = contactAnchor.match(/data-analytics-location="([^"]+)"/)?.[1];
    assert(
      Boolean(location) && analyticsLocations.has(location),
      `${pathname}: contact link has missing or invalid analytics location`,
    );
  }

  for (const script of jsonLd) {
    try {
      parsedJsonLd.push(JSON.parse(script[1]));
    } catch {
      assert(false, `${pathname}: invalid JSON-LD`);
    }
  }

  const title = titleTags[0]?.[1];
  const mainPunchCardPhrase = "כרטיסיות ניקוב דיגיטליות";
  const visibleMain = textContent(html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "");
  assert(visibleMain.split(mainPunchCardPhrase).length - 1 <= 8, `${pathname}: excessive visible use of ${mainPunchCardPhrase}`);
  if (pathname !== "/") {
    assert(title?.split(" | ")[0] !== mainPunchCardPhrase, `${pathname}: homepage phrase used alone as title`);
    assert(textContent(headings[0]?.[1] ?? "") !== mainPunchCardPhrase, `${pathname}: homepage phrase used alone as H1`);
  }
  const expectedTitleSuffix = pathname === englishCafePath ? " | Viby" : " | וייבי Viby";
  assert(title?.endsWith(expectedTitleSuffix), `${pathname}: title must end with ${expectedTitleSuffix}`);
  assert(title?.split(" | וייבי Viby").length === (pathname === englishCafePath ? 1 : 2), `${pathname}: duplicate or missing brand suffix`);
  assert(Boolean(title) && !titles.has(title), `${pathname}: duplicate or missing title ${title ?? ""}`);
  if (title) titles.add(title);
  assert(!html.includes("www.joinviby.co.il"), `${pathname}: contains forbidden www hostname`);
  assert(!html.includes("viby-website.vercel.app"), `${pathname}: contains project alias`);

  if (productRoutes.has(pathname)) {
    const nodes = parsedJsonLd.flatMap((document) =>
      Array.isArray(document?.["@graph"]) ? document["@graph"] : [document],
    );
    for (const [type, id] of [
      ["Organization", `${canonicalOrigin}/#organization`],
      ["WebSite", `${canonicalOrigin}/#website`],
    ]) {
      const matching = nodes.filter((node) => node?.["@type"] === type);
      assert(matching.length === 1, `${pathname}: expected exactly one ${type} node, got ${matching.length}`);
      assert(matching[0]?.["@id"] === id, `${pathname}: ${type} @id changed`);
      assert(matching[0]?.name === "Viby", `${pathname}: ${type} name changed`);
      assert(JSON.stringify(matching[0]?.alternateName) === JSON.stringify(["וייבי", "ויבי"]), `${pathname}: ${type} Hebrew alternate names changed`);
    }
    const organization = nodes.find((node) => node?.["@type"] === "Organization");
    assert(
      JSON.stringify(organization?.sameAs) === JSON.stringify([instagramUrl, linkedinUrl]),
      `${pathname}: Organization sameAs URLs changed`,
    );
    assert(organization?.logo?.["@type"] === "ImageObject", `${pathname}: missing Organization logo ImageObject`);
    assert(organization?.logo?.url === organizationLogoUrl, `${pathname}: wrong Organization logo URL`);
    const footer = html.match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/)?.[1] ?? "";
    for (const [url, label] of [[instagramUrl, "Instagram"], [linkedinUrl, "LinkedIn"]]) {
      assert(
        matches(footer, /<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)
          .some(([, href, content]) => href === url && textContent(content).includes(label)),
        `${pathname}: missing visible ${label} footer link`,
      );
    }
  }

  if (pathname === "/viby-up") {
    const visible = textContent(html);
    assert(title === "Viby UP — קשרי לקוחות ב־WhatsApp בעזרת AI | וייבי Viby", "UP: wrong title");
    assert(textContent((headings[0]?.[1] ?? "").replace(/<\/?bdi\b[^>]*>/g, "")) === "ה־AI שעובד בשביל העסק גם אחרי שהלקוח יוצא.", "UP: wrong H1");
    for (const term of ["ביקורות אמיתיות", "Google Maps", "חיפוש מבוסס AI", "SEO", "הזדמנות להשתפר"]) {
      assert(visible.includes(term), `UP: missing growth messaging ${term}`);
    }
    for (const term of ["וייבי אפ", "AI לעסקים", "המחשה של שיחה אוטומטית", "היה מעולה", "צריך תשומת לב", "חוויה חיובית + בעיית זמן המתנה", "לא רק לדעת מי חזר.", "להבין איך היה לו.", "הצעת מחיר"]) {
      assert(visible.includes(term), `UP: missing visible content ${term}`);
    }
    assert(visible.includes("לקריאת השיחות המלאות"), "UP: missing server-rendered transcript");
    assert(visible.includes(guidedSetupPromise), "UP: approved setup disclosure missing");
    assert(!/החל מ־(?:49|79)/.test(visible), "UP: inherited product price");
    const nodes = parsedJsonLd.flatMap((doc) => doc["@graph"] ?? [doc]);
    const service = nodes.find((node) => node["@type"] === "Service");
    assert(service?.url === expectedCanonical(pathname), "UP: wrong Service URL");
    assert(service?.name === "Viby UP — קשרי לקוחות ב־WhatsApp בעזרת AI", "UP: Service name changed");
    assert(service?.description === "וייבי אפ ממשיכה את הקשר אחרי הביקור: שיחה אישית ב־WhatsApp, הבנת חוויית הלקוח באמצעות AI ועדכון לבעל העסק כשצריך תשומת לב אישית.", "UP: Service description changed");
    assert(service?.alternateName === "Viby UP", "UP: wrong Service name");
    assert(service?.provider?.["@id"] === `${canonicalOrigin}/#organization`, "UP: wrong Organization reference");
    for (const { path, label } of productLinks) {
      assert(html.includes(`href="${path}"`) && visible.includes(label), `UP: missing product link ${path}`);
    }
    assert(html.includes(`href="${blackFridayPath}"`), "UP: missing Black Friday link");
  }

  if (pathname === blackFridayPath) {
    const visible = textContent(html);
    const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
    const firstLead = main.match(/<p\b[^>]*class="[^"]*lead[^"]*"[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? "";
    const pageNode = parsedJsonLd.flatMap((node) => node?.["@graph"] ?? [node]).find((node) => node?.["@type"] === "WebPage");
    const active = todayInIsrael <= "2026-11-29";
    assert(title === (active
      ? "בלאק פריידי 2026: כרטיסיות ניקוב דיגיטליות + Viby UP | וייבי Viby"
      : "מבצע בלאק פריידי 2026 הסתיים | וייבי Viby"), "Black Friday: wrong title");
    assert(textContent(headings[0]?.[1] ?? "") === (active
      ? "מבצעי בלאק פריידי 2026 לכרטיסיות ניקוב דיגיטליות"
      : "מבצע בלאק פריידי 2026 הסתיים"), "Black Friday: wrong H1");
    assert(textContent(firstLead).startsWith(active ? blackFridayPhrase : "עדיין אפשר לתת ללקוחות סיבה לחזור"), "Black Friday: wrong first sentence");
    assert(pageNode?.url === expectedCanonical(pathname) && pageNode?.inLanguage === "he-IL", "Black Friday: wrong WebPage schema");
    assert(pageNode?.name === title, "Black Friday: WebPage name differs from title");
    assert(visible.includes("מבצעי בלאק פריידי לעסקים קטנים ובינוניים"), "Black Friday: missing secondary query");
    assert(visible.includes("055-263-9957") && main.includes('href="tel:+972552639957"'), "Black Friday: missing prominent phone link");
    assert(main.includes(`href="https://wa.me/972552639957?text=`), "Black Friday: missing WhatsApp link");
    assert(main.includes('href="/black-friday-small-business"'), "Black Friday: missing editorial guide link");
    if (active) {
      assert(visible.includes("269 ₪ לחודש") && !visible.includes("807 ₪"), "Black Friday: incorrect offer price or unwanted initial total");
      assert(visible.includes("המחיר נשמר לכל חיי המנוי הפעיל"), "Black Friday: missing price promise");
      assert(visible.includes("הצטרפות עד 29.11.2026"), "Black Friday: missing signup deadline");
      for (const question of ["עד מתי אפשר להצטרף למבצע?", "מה כלול ב־269 ₪ לחודש?", "מה קורה בסוף התקופה הראשונית?"]) {
        assert(visible.includes(question), `Black Friday: missing FAQ ${question}`);
      }
    } else {
      assert(!visible.includes("269 ₪") && !visible.includes("807 ₪"), "Black Friday: expired price is visible");
      assert(visible.includes("הצעה עדכנית") && /<a\b[^>]*href="\/"[^>]*>הכירו את כרטיסיות הניקוב הדיגיטליות לעסק<\/a>/.test(main), "Black Friday: expired state missing offer request or current-product link");
      assert(textContent(main).split("הסתיים").length - 1 === 1, "Black Friday: expired wording repeated");
      assert(!visible.includes("מה כלול ב־269 ₪ לחודש?"), "Black Friday: expired FAQ is visible");
    }
  }

  if (editorialExpectations.has(pathname)) {
    const expected = editorialExpectations.get(pathname);
    const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
    const body = main.match(/<div\b[^>]*data-article-body(?:="")?[^>]*>([\s\S]*?)<\/div>/)?.[1] ?? "";
    const nodes = parsedJsonLd.flatMap((document) => document?.["@graph"] ?? [document]);
    const articles = nodes.filter((node) => node?.["@type"] === "Article");
    const article = articles[0];
    assert(title === expected.title, `${pathname}: wrong editorial title`);
    assert(descriptions[0]?.[1] === expected.description, `${pathname}: wrong editorial description`);
    assert(textContent(headings[0]?.[1] ?? "") === expected.h1, `${pathname}: wrong editorial H1`);
    assert(nodes.length === 1 && articles.length === 1, `${pathname}: expected one Article and no duplicate entities`);
    assert(article?.["@id"] === `${expectedCanonical(pathname)}#article`, `${pathname}: wrong Article ID`);
    assert(article?.url === expectedCanonical(pathname), `${pathname}: wrong Article URL`);
    assert(article?.mainEntityOfPage === expectedCanonical(pathname), `${pathname}: wrong Article main page`);
    assert(article?.headline === expected.h1 && article?.description === expected.description, `${pathname}: wrong Article text`);
    assert(article?.inLanguage === "he-IL", `${pathname}: wrong Article language`);
    assert(article?.datePublished === expected.publishedDate && article?.dateModified === expected.publishedDate, `${pathname}: wrong Article dates`);
    assert(article?.image === expected.image, `${pathname}: wrong Article image`);
    assert(article?.author?.["@id"] === `${canonicalOrigin}/#organization` && article?.author?.name === "Viby" && article?.publisher?.["@id"] === `${canonicalOrigin}/#organization`, `${pathname}: wrong author or publisher reference`);
    assert(article?.isPartOf?.["@id"] === `${canonicalOrigin}/#website`, `${pathname}: wrong WebSite reference`);
    assert(html.includes('<meta property="og:type" content="article"'), `${pathname}: wrong social article type`);
    assert(html.includes(`<meta property="og:image" content="${expected.socialImage}"`), `${pathname}: wrong social image`);
    if (pathname === "/why-customers-dont-return") {
      assert(main.includes("why-customers-dont-return-hero.webp") && main.includes("why-customers-dont-return-cafe.webp"), `${pathname}: missing article images`);
    } else {
      assert(main.includes("black-friday-small-business-hero.webp"), `${pathname}: missing article image`);
    }
    assert(main.includes(`dateTime="${expected.publishedDate}"`) || main.includes(`datetime="${expected.publishedDate}"`), `${pathname}: missing visible publication date`);
    assert(main.includes('data-article-body') && textContent(body).split(/\s+/).length >= 450, `${pathname}: article missing from server HTML`);
    assert(!/ביקורות גוגל|Google Reviews|חמישה כוכבים/.test(textContent(body)), `${pathname}: unwanted reviews advice`);
    assert(/<a\b[^>]*href="\/"[^>]*>כרטיסייה דיגיטלית לעסק<\/a>/.test(body), `${pathname}: missing contextual homepage link`);
    assert(main.includes('href="/viby-up"') && includesIgnoringWhitespace(textContent(main), "הפתרון המלא לנוכחות העסק בגוגל וב־AI"), `${pathname}: wrong Viby UP CTA`);
    if (pathname === "/why-customers-dont-return") {
      assert(body.includes('href="/customer-retention"'), `${pathname}: missing commercial guide link`);
      assert(!main.includes("תאריך הפרסום בקוד עדיין מוגדר"), `${pathname}: leaked developer note remains`);
    } else {
      assert(body.includes('href="/why-customers-dont-return"'), `${pathname}: missing retention article link`);
      assert(textContent(body).includes("דוגמה להמחשה"), `${pathname}: margin example is not labeled`);
    }
  }

  if (pathname === "/how-it-works") {
    assert(/<a\b[^>]*href="\/"[^>]*>כרטיס ניקוב דיגיטלי<\/a>/.test(html), "/how-it-works: missing contextual punch-card link");
    const video = parsedJsonLd.find((document) => document?.["@type"] === "VideoObject");
    assert(video?.publisher?.logo?.url === organizationLogoUrl, "/how-it-works: wrong publisher logo URL");
  }

  if (faqExpectations.has(pathname)) {
    const expected = faqExpectations.get(pathname);
    const visible = textContent(html);
    assert(title === expected.title, `${pathname}: wrong FAQ title`);
    assert(descriptions[0]?.[1] === expected.description, `${pathname}: wrong FAQ description`);
    assert(textContent(headings[0]?.[1] ?? "") === expected.h1, `${pathname}: wrong FAQ H1`);
    assert(!response.headers.get("x-robots-tag")?.includes("noindex"), `${pathname}: X-Robots-Tag noindex`);
    assert(!/<meta name="robots" content="[^"]*noindex/.test(html), `${pathname}: robots noindex`);
    const nodes = parsedJsonLd.flatMap((document) => document?.["@graph"] ?? [document]);
    const webpage = nodes.find((node) => node?.["@type"] === "WebPage");
    assert(nodes.length === 1 && webpage?.url === expectedCanonical(pathname), `${pathname}: wrong FAQ WebPage schema`);
    assert(webpage?.inLanguage === "he-IL", `${pathname}: wrong FAQ WebPage language`);
    assert(webpage?.publisher?.["@id"] === `${canonicalOrigin}/#organization`, `${pathname}: wrong FAQ publisher reference`);
    assert(!nodes.some((node) => node?.["@type"] === "FAQPage"), `${pathname}: unexpected FAQPage schema`);
    for (const href of ["/", "/business-faq", "/support", "/terms", "/privacy"]) {
      assert(html.includes(`href="${href}"`), `${pathname}: missing internal link ${href}`);
    }
    if (pathname === "/business-faq") {
      assert(visible.includes("כרטיסיות ניקוב לעסקים"), `${pathname}: missing category heading`);
      const intro = html.match(/<section\b[^>]*class="[^"]*hubHero[^"]*"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? "";
      const introParagraph = intro.match(/<p(?:\s[^>]*)?>([\s\S]*?)<\/p>/g)?.at(-1) ?? "";
      const introWords = textContent(introParagraph).split(/\s+/).filter(Boolean).length;
      assert(introWords >= 100 && introWords <= 150, `${pathname}: intro word count ${introWords} is outside 100–150`);
      assert((introParagraph.match(/href="\/"/g) ?? []).length === 1 && /<a\b[^>]*href="\/"[^>]*>כרטיסיות ניקוב דיגיטליות<\/a>/.test(introParagraph), `${pathname}: missing single contextual homepage link`);
      const faqSection = html.match(/<section\b[^>]*aria-labelledby="punch-card-questions"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? "";
      const cards = matches(faqSection, /<a\b[^>]*class="[^"]*questionCard[^"]*"[^>]*href="([^"]+)"[^>]*>/g).map((match) => match[1]);
      for (const route of faqExpectations.keys()) {
        if (route !== pathname) assert(cards.filter((href) => href === route).length === 1, `${pathname}: missing or duplicate linked card ${route}`);
      }
      assert(cards.length === 2, `${pathname}: expected two linked FAQ cards`);
      const guideSection = html.match(/<section\b[^>]*aria-labelledby="business-guides"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? "";
      assert(textContent(guideSection).includes("מדריכים לבעלי עסקים"), `${pathname}: missing separate guides section`);
      const guideCards = matches(guideSection, /<a\b[^>]*class="[^"]*questionCard[^"]*"[^>]*href="([^"]+)"[^>]*>/g).map((match) => match[1]);
      for (const route of editorialExpectations.keys()) {
        assert(guideCards.filter((href) => href === route).length === 1, `${pathname}: missing or duplicate guide ${route}`);
      }
      assert(guideCards.length === 2, `${pathname}: expected two editorial guide cards`);
    } else {
      const answerSection = html.match(/<section\b[^>]*data-faq-answer(?:="[^"]*")?[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? "";
      const paragraphs = matches(answerSection, /<p(?:\s[^>]*)?>([\s\S]*?)<\/p>/g);
      const words = paragraphs.flatMap(([, paragraph]) => textContent(paragraph).split(/\s+/).filter(Boolean));
      const freeArticle = pathname === "/business-faq/free-digital-punch-card";
      assert(paragraphs.length === (freeArticle ? 12 : 5), `${pathname}: unexpected answer paragraph count ${paragraphs.length}`);
      assert(words.length >= (freeArticle ? 600 : 130) && words.length <= (freeArticle ? 800 : 210), `${pathname}: answer word count ${words.length} is outside the route's range`);
      for (const term of expected.terms ?? []) assert(visible.includes(term), `${pathname}: missing approved answer ${term}`);
      assert(html.includes(encodeURIComponent(expected.photo)), `${pathname}: missing Viby FAQ photo ${expected.photo}`);
      assert(html.includes(`href="${expected.related}"`), `${pathname}: missing related question link`);
      const contextualHomeLinks = matches(answerSection, /<a\b[^>]*href="\/"[^>]*>([\s\S]*?)<\/a>/g);
      assert(contextualHomeLinks.length === 1, `${pathname}: expected one contextual homepage link`);
      assert(textContent(contextualHomeLinks[0][1]) === (freeArticle ? "כרטיס ניקובים דיגיטלי" : "כרטיסיית ניקוב דיגיטלית"), `${pathname}: wrong contextual homepage link text`);
      if (freeArticle) {
        assert(textContent(answerSection).split("כרטיסיה דיגיטלית חינם").length - 1 === 1, `${pathname}: free spelling variant must occur once`);
        assert(!expected.title.includes("כרטיסייה דיגיטלית לעסק") && !expected.h1.includes("כרטיסייה דיגיטלית לעסק"), `${pathname}: protected homepage phrase in free article title or H1`);
      } else {
        assert(answerSection.includes('href="/business-faq/free-digital-punch-card"'), `${pathname}: missing free-article link in new paragraph`);
        assert(!/האם אפשר לקבל כרטיסייה דיגיטלית לעסק בחינם\?/.test(visible), `${pathname}: old related label remains`);
      }
    }
  }

  if (industryExpectations.has(pathname)) {
    const expected = industryExpectations.get(pathname);
    const visible = textContent(html);
    assert(title === expected.title, `${pathname}: wrong title`);
    assert(descriptions[0]?.[1] === expected.description, `${pathname}: wrong description`);
    assert(textContent(headings[0]?.[1] ?? "") === expected.h1, `${pathname}: wrong H1`);
    for (const term of expected.terms) {
      assert(visible.includes(term), `${pathname}: missing industry content ${term}`);
    }
    assert(html.includes(encodeURIComponent(expected.photo)), `${pathname}: missing industry photo`);
    const industryMain = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
    assert(/<a\b[^>]*href="\/pricing"[^>]*>למחיר/.test(industryMain), `${pathname}: missing contextual pricing link`);
    assert(!/<meta name="robots" content="[^"]*noindex/.test(html), `${pathname}: robots noindex`);
    const nodes = parsedJsonLd.flatMap((document) => document?.["@graph"] ?? [document]);
    const webpage = nodes.find((node) => node?.["@type"] === "WebPage");
    assert(nodes.length === 1 && webpage?.url === expectedCanonical(pathname), `${pathname}: wrong WebPage schema`);
    assert(webpage?.inLanguage === "he-IL", `${pathname}: wrong WebPage language`);
    assert(webpage?.publisher?.["@id"] === `${canonicalOrigin}/#organization`, `${pathname}: wrong WebPage publisher`);
    const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
    const ctas = matches(main, /<a\b[^>]*href="https:\/\/wa\.me\/[^\"]+"[^>]*>/g).map((match) => match[0]);
    for (const location of ["hero", "final_cta"]) {
      assert(ctas.some((cta) => cta.includes(`data-analytics-location="${location}"`)), `${pathname}: missing ${location} WhatsApp CTA`);
    }
    assert(ctas.length === 2, `${pathname}: expected two WhatsApp CTAs, got ${ctas.length}`);
    for (const href of ["/", "/how-it-works", "/support", "/terms", "/privacy"]) {
      assert(main.includes(`href="${href}"`), `${pathname}: missing ${href} link`);
    }
    if (pathname === "/industries/cafes") {
      assert(main.includes(`href="${englishCafePath}"`), `${pathname}: missing English café link`);
      for (const [language, route] of [["en", englishCafePath], ["he-IL", "/industries/cafes"]]) {
        assert(html.includes(`hrefLang="${language}" href="${expectedCanonical(route)}"`), `${pathname}: missing ${language} alternate`);
      }
    }
  }

  if (pathname === englishCafePath) {
    const visible = textContent(html);
    assert(title === "Digital punch card loyalty for cafes in Israel: providers and pricing (2026) | Viby", `${pathname}: wrong title`);
    assert(textContent(headings[0]?.[1] ?? "") === "Digital punch card loyalty for cafes in Israel: providers and pricing in 2026", `${pathname}: wrong H1`);
    for (const term of ["digital punch card", "loyalty", "cafes in Israel", "providers and pricing", "Viby", "Illustrative example"]) {
      assert(visible.toLowerCase().includes(term.toLowerCase()), `${pathname}: missing English content ${term}`);
    }
    assert(html.includes(encodeURIComponent("/industries/cafe-counter-illustrative.webp")), `${pathname}: missing cafe image`);
    const webpage = parsedJsonLd.flatMap((document) => document?.["@graph"] ?? [document]).find((node) => node?.["@type"] === "WebPage");
    assert(webpage?.url === expectedCanonical(pathname) && webpage?.inLanguage === "en", `${pathname}: wrong English WebPage schema`);
    for (const [language, route] of [["en", englishCafePath], ["he-IL", "/industries/cafes"]]) {
      assert(html.includes(`hrefLang="${language}" href="${expectedCanonical(route)}"`), `${pathname}: missing ${language} alternate`);
    }
    for (const href of ["/industries/cafes", "/how-it-works", "/support", "/terms", "/privacy"]) {
      assert(html.includes(`href="${href}"`), `${pathname}: missing ${href} link`);
    }
    const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
    for (const location of ["hero", "final_cta"]) {
      assert(main.includes(`data-analytics-location="${location}"`), `${pathname}: missing ${location} CTA attribution`);
    }
    assert(!/<meta name="robots" content="[^"]*noindex/.test(html), `${pathname}: robots noindex`);
  }

  if (productRoutes.has(pathname) || ["/support", "/customer-retention", ...industryExpectations.keys()].includes(pathname)) {
    const visible = textContent(html);
    for (const question of generalFaqQuestions) {
      assert(visible.includes(question), `${pathname}: missing general FAQ ${question}`);
    }
    if (["/", "/support", "/customer-retention", ...industryExpectations.keys()].includes(pathname)) {
      assert(visible.includes(punchCardTypesQuestion), `${pathname}: missing punch-card FAQ`);
    }
  }

  if (productRoutes.has(pathname) && pathname !== "/viby-up") {
    const expectation = productExpectationByPath.get(pathname);
    const description = descriptions[0]?.[1];
    const h1 = headings[0] ? textContent(headings[0][1].replace(/<\/?span\b[^>]*>/g, "")) : undefined;
    const visibleText = textContent(html);

    assert(title === expectation?.title, `${pathname}: title is ${title ?? "missing"}`);
    assert(
      description === (expectation?.metadataDescription ?? expectation?.description),
      `${pathname}: meta description does not match the approved copy`,
    );
    const ogTitle = html.match(/<meta property="og:title" content="([^"]+)"\s*\/>/)?.[1];
    const ogDescription = html.match(/<meta property="og:description" content="([^"]+)"\s*\/>/)?.[1];
    const twitterTitle = html.match(/<meta name="twitter:title" content="([^"]+)"\s*\/>/)?.[1];
    const twitterDescription = html.match(/<meta name="twitter:description" content="([^"]+)"\s*\/>/)?.[1];
    assert(ogTitle === expectation?.title, `${pathname}: Open Graph title changed unexpectedly`);
    assert(ogDescription === description, `${pathname}: Open Graph description differs from metadata`);
    assert(twitterTitle === expectation?.title, `${pathname}: Twitter title changed unexpectedly`);
    assert(twitterDescription === description, `${pathname}: Twitter description differs from metadata`);
    assert(h1 === expectation?.h1, `${pathname}: H1 is ${h1 ?? "missing"}`);
    assert(
      Boolean(expectation?.primaryIntent) && visibleText.includes(expectation.primaryIntent),
      `${pathname}: primary intent is not visible: ${expectation?.primaryIntent ?? "missing"}`,
    );
    for (const term of expectation?.requiredVisibleTerms ?? []) {
      assert(visibleText.includes(term), `${pathname}: required visible term is missing: ${term}`);
    }
    for (const term of expectation?.disallowedVisibleTerms ?? []) {
      assert(!visibleText.includes(term), `${pathname}: disallowed visible term is present: ${term}`);
    }

    const buyingGuide = expectation?.buyingGuide;
    assert(
      Boolean(buyingGuide?.definitionHeading) && visibleText.includes(buyingGuide.definitionHeading),
      `${pathname}: buying-guide definition heading is missing`,
    );
    assert(visibleText.includes("מה העסק מקבל"), `${pathname}: buying-guide deliverables heading is missing`);
    assert(visibleText.includes("כך עובדים עם המוצר ביום־יום"), `${pathname}: operations heading is missing`);
    assert(visibleText.includes(pathname === "/" ? "כמה עולה כרטיס ניקוב דיגיטלי?" : "מחיר, התאמה והקמה"), `${pathname}: purchase-facts heading is missing`);
    assert(visibleText.includes(pathname === "/" ? "כרטיס ניקובים דיגיטלי או כרטיסיית נייר?" : "מה ההבדל מהפתרון הרגיל"), `${pathname}: comparison heading is missing`);
    assert(visibleText.includes(guidedSetupPromise), `${pathname}: guided setup promise is missing`);
    assert(
      includesIgnoringWhitespace(visibleText, buyingGuide?.price ?? ""),
      `${pathname}: approved starting price is missing`,
    );
    assert(
      includesIgnoringWhitespace(visibleText, buyingGuide?.dataTerm ?? ""),
      `${pathname}: approved data statement is missing`,
    );
    assert(visibleText.includes(buyingGuide?.comparisonTerm ?? ""), `${pathname}: comparison alternative is missing`);
    for (const term of buyingGuide?.operationalTerms ?? []) {
      assert(visibleText.includes(term), `${pathname}: operational role is missing: ${term}`);
    }
    for (const term of buyingGuide?.compatibilityTerms ?? []) {
      assert(visibleText.includes(term), `${pathname}: compatibility statement is missing: ${term}`);
    }

    const faqBlock = html.match(/<div\b[^>]*class="[^"]*\bv2-buying-faq-list\b[^"]*"[^>]*>([\s\S]*?)<\/div>/)?.[1] ?? "";
    const faqEntries = matches(faqBlock, /<details(?:\s[^>]*)?>([\s\S]*?)<\/details>/g);
    const expectedFaqCount = (buyingGuide?.faqs.length ?? 0) + 2 + (pathname === "/" ? 1 : 0);
    assert(faqEntries.length === expectedFaqCount, `${pathname}: expected ${expectedFaqCount} visible FAQ entries, got ${faqEntries.length}`);
    const faqQuestions = faqEntries.map((entry) => {
      const summary = entry[1].match(/<summary(?:\s[^>]*)?>([\s\S]*?)<\/summary>/);
      return summary ? textContent(summary[1]) : "";
    });
    for (const question of generalFaqQuestions) {
      assert(faqQuestions.includes(question), `${pathname}: missing shared FAQ ${question}`);
    }
    if (pathname === "/") {
      assert(faqQuestions.includes(punchCardTypesQuestion), "/: missing punch-card types FAQ");
      assert(/<p\b[^>]*class="v2-buying-faq-more"[^>]*>[\s\S]*?<a\b[^>]*href="\/business-faq"[^>]*>/.test(html), "/: missing FAQ hub link after the homepage FAQ");
      for (const question of punchCardSeoQuestions) {
        assert(faqQuestions.includes(question), `/: missing new FAQ ${question}`);
      }
      const paperComparisonFaq = faqEntries.find((entry) => textContent(entry[1]).includes("מה ההבדל בין כרטיסיית ניקוב דיגיטלית לכרטיסיית נייר?"));
      assert(paperComparisonFaq?.[1].includes('href="/business-faq/printable-vs-digital-punch-card"'), "/: paper comparison FAQ lacks its contextual link");
      for (const href of ["/business-faq/free-digital-punch-card", "/business-faq/printable-vs-digital-punch-card"]) {
        assert(html.includes(`href="${href}"`), `/: missing direct FAQ article link ${href}`);
      }
      // The footer and related-solutions grid also link to these pages, so match the contextual links themselves.
      assert(/<a\b[^>]*href="\/pricing"[^>]*>לכל מחירי הכלים<\/a>/.test(html), "/: missing pricing FAQ link");
      assert(/<a\b[^>]*class="v2-button v2-button-ghost"[^>]*href="\/viby-rate"[^>]*>כרטיס NFC לביקורות גוגל<\/a>/.test(html), "/: missing contextual VibyRate link");
      const paperFaq = html.match(/<summary>מה ההבדל בין כרטיסיית ניקוב דיגיטלית לכרטיסיית נייר\?<\/summary>([\s\S]*?)<\/details>/)?.[1] ?? "";
      assert(/<a\b[^>]*href="\/why-customers-dont-return"[^>]*>למה לקוחות לא חוזרים לעסק<\/a>/.test(paperFaq), "/: missing article link beside the paper comparison FAQ");
      assert(includesIgnoringWhitespace(textContent(html), "הכרטיסייה הדיגיטלית שלכם ישר ל־Apple Wallet ול־Google Wallet"), "/: missing Wallet heading");
    }
    for (const question of buyingGuide?.faqs ?? []) {
      assert(faqQuestions.includes(question), `${pathname}: FAQ question is missing: ${question}`);
      const faqEntry = faqEntries.find((entry) => {
        const summary = entry[1].match(/<summary(?:\s[^>]*)?>([\s\S]*?)<\/summary>/);
        return summary ? textContent(summary[1]) === question : false;
      });
      const answer = faqEntry?.[1].match(/<p(?:\s[^>]*)?>([\s\S]*?)<\/p>/);
      assert(Boolean(answer && textContent(answer[1]).length > 20), `${pathname}: FAQ answer is empty: ${question}`);
    }

    assert(/<a\b[^>]*href="\/privacy"[^>]*>/.test(html), `${pathname}: buying content must link to privacy`);
    if (pathname !== "/viby-tap") {
      assert(/<a\b[^>]*href="\/support"[^>]*>/.test(html), `${pathname}: buying content must link to support`);
    }
    if (pathname === "/viby-rate" || pathname === "/viby-tap") {
      assert(
        visibleText.includes("זמן הייצור והמשלוח") && visibleText.includes("מאושר בנפרד"),
        `${pathname}: physical production and delivery must be separated from digital setup`,
      );
    }
    if (pathname === "/viby-rate") {
      assert(visibleText.includes("בלי תמריץ, בלי סינון"), `${pathname}: honest-review safeguard is missing`);
    }

    const structuredNodes = parsedJsonLd.flatMap((document) =>
      Array.isArray(document?.["@graph"]) ? document["@graph"] : [document],
    );
    const faqPageNode = structuredNodes.find((node) => node?.["@type"] === "FAQPage");
    if (pathname === "/") {
      assert(Boolean(faqPageNode), "/: missing FAQPage schema");
      assert(
        JSON.stringify(faqPageNode?.mainEntity?.map((entry) => entry.name)) === JSON.stringify(faqQuestions),
        "/: FAQPage questions differ from visible FAQ",
      );
      for (const [index, entry] of (faqPageNode?.mainEntity ?? []).entries()) {
        const visibleAnswer = textContent(faqEntries[index]?.[1].match(/<p(?:\s[^>]*)?>([\s\S]*?)<\/p>/)?.[1] ?? "");
        assert(entry?.acceptedAnswer?.["@type"] === "Answer" && typeof entry.acceptedAnswer.text === "string" && includesIgnoringWhitespace(visibleAnswer, entry.acceptedAnswer.text), `/: FAQPage answer differs from visible answer: ${entry.name}`);
      }
    } else {
      assert(!faqPageNode, `${pathname}: unexpected FAQPage schema`);
    }
    const serviceNode = structuredNodes.find((node) => node?.["@type"] === "Service");
    assert(Boolean(serviceNode), `${pathname}: missing Service structured data`);
    assert(serviceNode?.name === (expectation?.schemaName ?? expectation?.title.replace(/ \| וייבי Viby$/, "")), `${pathname}: wrong Service schema name`);
    assert(JSON.stringify(serviceNode?.alternateName) === JSON.stringify(expectation?.alternateName), `${pathname}: wrong Service schema alternateName`);
    assert(serviceNode?.description === expectation?.description, `${pathname}: wrong Service schema description`);
    assert(serviceNode?.url === expectedCanonical(pathname), `${pathname}: wrong Service schema URL`);
    assert(serviceNode?.inLanguage === "he-IL", `${pathname}: wrong Service schema language`);
    if (pathname === "/") {
      assert(serviceNode?.offers?.["@type"] === "Offer", "/: missing Service Offer");
      assert(serviceNode?.offers?.price === 79 && serviceNode?.offers?.priceCurrency === "ILS", "/: wrong Service Offer price");
      assert(serviceNode?.offers?.priceSpecification?.billingDuration === "P1M", "/: Offer must be monthly");
      assert(serviceNode?.offers?.description?.includes("מחירי המנוי המוצגים הם מחירים סופיים למנוי"), "/: Offer price wording differs from visible terms");
    }

    for (const product of productLinks) {
      const href = product.path;
      const escapedHref = href.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const escapedLabel = product.label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const linkedLabel = new RegExp(
        `<a\\b[^>]*href="${escapedHref}"[^>]*>[\\s\\S]*?${escapedLabel}[\\s\\S]*?<\\/a>`,
      );
      assert(
        linkedLabel.test(html),
        `${pathname}: missing crawlable product link ${href} with label ${product.label}`,
      );
    }

    assert(
      /<a\b[^>]*href="\/how-it-works"[^>]*>/.test(html),
      `${pathname}: missing crawlable /how-it-works link`,
    );
    assert(
      !/href="[^"]*\?[^"#]*service=/.test(html),
      `${pathname}: contains legacy product service query link`,
    );

    if (pathname === "/") {
      const bodyHtml = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? "";
      const heroHtml = bodyHtml.match(/<div class="v2-hero-copy"[^>]*>([\s\S]*?)<div class="v2-actions"/)?.[1] ?? "";
      const mobileHero = heroHtml.match(/<p class="v2-hero-text v2-mobile-only">([\s\S]*?)<\/p>/)?.[1] ?? "";
      const desktopHero = heroHtml.match(/<p class="v2-hero-text v2-desktop-only">([\s\S]*?)<\/p>/)?.[1] ?? "";
      assert(
        includesIgnoringWhitespace(textContent(mobileHero), "עם וייבי (Viby), הלקוחות מצטרפים בסריקה, צוברים ניקובים ושומרים כרטיסייה בארנק הדיגיטלי. בלי להוריד אפליקציה."),
        "/: approved mobile brand introduction missing from server-rendered hero",
      );
      assert(
        includesIgnoringWhitespace(textContent(desktopHero), "עם וייבי (Viby), בונים קשר עם הלקוחות"),
        "/: desktop brand introduction missing from server-rendered hero",
      );
      const itemList = structuredNodes.find((node) => node?.["@type"] === "ItemList");
      assert(Boolean(itemList), "/: missing product ItemList structured data");
      for (const product of productExpectations) {
        const item = itemList?.itemListElement?.find(
          (entry) => entry?.url === expectedCanonical(product.path),
        );
        assert(item?.name === product.label, `/: wrong ItemList name for ${product.path}`);
        assert(item?.description === product.description, `/: wrong ItemList description for ${product.path}`);
      }
    }
  }

  if (pathname === "/about") {
    const body = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? "";
    const visible = textContent(body);
    const nodes = parsedJsonLd.flatMap((document) =>
      Array.isArray(document?.["@graph"]) ? document["@graph"] : [document],
    );
    const aboutNodes = nodes.filter((node) => node?.["@type"] === "AboutPage");
    const aboutNode = aboutNodes[0];
    const pageTitle = textContent(headings[0]?.[1] ?? "");

    assert(title === aboutTitle, "/about: wrong title");
    assert(descriptions[0]?.[1] === aboutDescription, "/about: wrong description");
    for (const [attribute, value] of [
      ["property", "og:title"],
      ["name", "twitter:title"],
    ]) {
      assert(html.includes(`<meta ${attribute}="${value}" content="${aboutTitle}"`), `/about: wrong ${value}`);
    }
    for (const [attribute, value] of [
      ["property", "og:description"],
      ["name", "twitter:description"],
    ]) {
      assert(html.includes(`<meta ${attribute}="${value}" content="${aboutDescription}"`), `/about: wrong ${value}`);
    }
    assert(pageTitle === "טכנולוגיה של הגדולים. בשביל כולם.", "/about: wrong H1");
    assert(!response.headers.get("x-robots-tag")?.includes("noindex"), "/about: X-Robots-Tag noindex");
    assert(!/<meta name="robots" content="[^"]*noindex/.test(html), "/about: robots noindex");
    assert(includesIgnoringWhitespace(visible, "נעים להכיר, אנחנו וייבי (Viby)."), "/about: Hebrew brand is not visible in server HTML");
    assert(includesIgnoringWhitespace(visible, "בסוף 2025 הקמנו את וייבי בהרצליה"), "/about: approved story is missing");
    assert(includesIgnoringWhitespace(visible, "חלק מחברי הצוות גם משרתים במילואים."), "/about: approved team copy is missing");
    assert(visible.includes("אופן ההקמה, הציוד הפיזי, המשלוח, תנאי המנוי ומאפייני השימוש תלויים בשירות ובהזמנה שאושרה."), "/about: service-specific disclosure is missing");
    let headingPosition = -1;
    for (const heading of aboutHeadings) {
      const position = visible.indexOf(heading, headingPosition + 1);
      assert(position > headingPosition, `/about: missing or out-of-order section ${heading}`);
      headingPosition = position;
    }
    assert(aboutNodes.length === 1, `/about: expected one AboutPage node, got ${aboutNodes.length}`);
    assert(!nodes.some((node) => ["Organization", "WebSite"].includes(node?.["@type"])), "/about: duplicate company or website node");
    assert(aboutNode?.["@id"] === `${canonicalOrigin}/about#webpage`, "/about: wrong AboutPage @id");
    assert(aboutNode?.url === `${canonicalOrigin}/about`, "/about: wrong AboutPage URL");
    assert(aboutNode?.name === "אודות וייבי (Viby)", "/about: wrong AboutPage name");
    assert(aboutNode?.inLanguage === "he-IL", "/about: wrong AboutPage language");
    for (const field of ["about", "mainEntity", "publisher"]) {
      assert(aboutNode?.[field]?.["@id"] === `${canonicalOrigin}/#organization`, `/about: wrong ${field} reference`);
    }
    assert(aboutNode?.isPartOf?.["@id"] === `${canonicalOrigin}/#website`, "/about: wrong WebSite reference");

    const cards = matches(body, /<a\b[^>]*data-about-solution(?:="")?[^>]*>[\s\S]*?<\/a>/g);
    assert(cards.length === 6, `/about: expected six product cards, got ${cards.length}`);
    for (const [path, label] of aboutSolutions) {
      const matching = cards.filter(([card]) =>
        card.includes(`href="${path}"`) && includesIgnoringWhitespace(textContent(card), label),
      );
      assert(matching.length === 1, `/about: wrong or duplicate product card ${path}`);
    }
    assert(/<a\b[^>]*href="#solutions"[^>]*>/.test(body), "/about: missing hero solutions anchor");
    for (const path of ["/support", "/privacy", "/terms"]) {
      assert(body.includes(`href="${path}"`), `/about: missing ${path} link`);
    }
    assert(body.includes("privacy-preferences-link"), "/about: missing privacy preferences control");
    const contactNav = body.match(/<nav\b[^>]*aria-label="קישורי קשר ומידע"[^>]*>([\s\S]*?)<\/nav>/)?.[1] ?? "";
    for (const [url, label] of [[instagramUrl, "Instagram"], [linkedinUrl, "LinkedIn"]]) {
      assert(
        matches(contactNav, /<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)
          .some(([, href, content]) => href === url && textContent(content).includes(label)),
        `/about: missing visible ${label} contact link`,
      );
    }
  }

  if (pathname === "/customer-retention") {
    const body = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? "";
    const visible = textContent(body);
    const nodes = parsedJsonLd.flatMap((document) =>
      Array.isArray(document?.["@graph"]) ? document["@graph"] : [document],
    );
    const webPages = nodes.filter((node) => node?.["@type"] === "WebPage");
    const webpage = webPages[0];
    assert(title === customerRetentionTitle, "/customer-retention: wrong title");
    assert(descriptions[0]?.[1] === customerRetentionDescription, "/customer-retention: wrong description");
    assert(textContent(headings[0]?.[1] ?? "") === customerRetentionH1, "/customer-retention: wrong H1");
    for (const [attribute, value, expected] of [
      ["property", "og:title", customerRetentionTitle],
      ["property", "og:description", customerRetentionDescription],
      ["name", "twitter:title", customerRetentionTitle],
      ["name", "twitter:description", customerRetentionDescription],
    ]) {
      assert(html.includes(`<meta ${attribute}="${value}" content="${expected}"`), `/customer-retention: wrong ${value}`);
    }
    assert(html.includes('content="מועדון לקוחות דיגיטלי לעסקים — Viby"'), "/customer-retention: wrong social image alt");
    assert(html.includes(`<link rel="alternate" hrefLang="he-IL" href="${canonicalOrigin}/customer-retention"`), "/customer-retention: missing Hebrew alternate");
    assert(!response.headers.get("x-robots-tag")?.includes("noindex"), "/customer-retention: X-Robots-Tag noindex");
    assert(!/<meta name="robots" content="[^"]*noindex/.test(html), "/customer-retention: robots noindex");
    assert(includesIgnoringWhitespace(visible, "וייבי (Viby) | פתרונות נאמנות לעסקים"), "/customer-retention: Hebrew brand is not visible in server HTML");
    assert(visible.includes("דוגמאות להמחשה"), "/customer-retention: examples are not labeled illustrative");
    let headingPosition = -1;
    for (const heading of customerRetentionHeadings) {
      const position = visible.indexOf(heading, headingPosition + 1);
      assert(position > headingPosition, `/customer-retention: missing or out-of-order section ${heading}`);
      headingPosition = position;
    }
    assert(webPages.length === 1, `/customer-retention: expected one WebPage node, got ${webPages.length}`);
    assert(nodes.length === 1, `/customer-retention: unexpected additional schema nodes (${nodes.length})`);
    assert(webpage?.["@id"] === `${canonicalOrigin}/customer-retention#webpage`, "/customer-retention: wrong WebPage @id");
    assert(webpage?.url === `${canonicalOrigin}/customer-retention`, "/customer-retention: wrong WebPage URL");
    assert(webpage?.name === customerRetentionTitle, "/customer-retention: wrong WebPage name");
    assert(webpage?.description === customerRetentionDescription, "/customer-retention: wrong WebPage description");
    assert(webpage?.inLanguage === "he-IL", "/customer-retention: wrong WebPage language");
    assert(webpage?.isPartOf?.["@id"] === `${canonicalOrigin}/#website`, "/customer-retention: wrong WebSite reference");
    assert(webpage?.publisher?.["@id"] === `${canonicalOrigin}/#organization`, "/customer-retention: wrong Organization reference");
    assert(!nodes.some((node) => ["Organization", "WebSite", "FAQPage", "ItemList", "Product", "Offer"].includes(node?.["@type"])), "/customer-retention: unsupported schema node");
    const productCards = matches(body, /<a\b[^>]*data-retention-product(?:="")?[^>]*>[\s\S]*?<\/a>/g);
    assert(productCards.length === 6, `/customer-retention: expected six product cards, got ${productCards.length}`);
    for (const { path, label } of productLinks) {
      const matching = productCards.filter(([card]) =>
        card.includes(`href="${path}"`) && includesIgnoringWhitespace(textContent(card), label),
      );
      assert(matching.length === 1, `/customer-retention: wrong or duplicate product link ${path}`);
    }
    assert(/<a\b[^>]*href="#comparison"[^>]*>/.test(body), "/customer-retention: missing comparison anchor");
    assert(/id="comparison"/.test(body), "/customer-retention: missing comparison target");
    for (const path of ["/about", "/how-it-works", "/support", "/terms", "/privacy"]) {
      assert(body.includes(`href="${path}"`), `/customer-retention: missing ${path} link`);
    }
    assert(body.includes('href="/terms#terms-8"'), "/customer-retention: missing verified subscription terms link");
    assert(body.includes('href="/why-customers-dont-return"'), "/customer-retention: missing editorial link");
    assert(body.includes('href="/pricing"'), "/customer-retention: missing pricing link");
    for (const claim of ["החל מ־79 ₪ לחודש", "3 חודשים", "הצעה אישית", "עמלות סליקה", "היתרים נדרשים", "הזמנה המאושרת"]) {
      assert(visible.includes(claim), `/customer-retention: missing approved commercial qualification ${claim}`);
    }
    const contactLinks = matches(body, /<a\b[^>]*href="https:\/\/wa\.me\/[^\"]+"[^>]*>/g).map((match) => match[0]);
    const message = encodeURIComponent("היי, הגעתי מהעמוד על מועדון לקוחות דיגיטלי ואשמח לעזרה בבחירת הכלים לעסק שלי.");
    assert(contactLinks.length === 3, `/customer-retention: expected three WhatsApp CTAs, got ${contactLinks.length}`);
    for (const location of ["hero", "mid_page_cta", "final_cta"]) {
      assert(contactLinks.some((link) => link.includes(`data-analytics-location="${location}"`) && link.includes(`href="https://wa.me/972552639957?text=${message}"`)), `/customer-retention: wrong WhatsApp CTA ${location}`);
    }
  }

  if (productRoutes.has(pathname) || ["/support", "/how-it-works", "/customer-retention"].includes(pathname)) {
    assert(/<a\b[^>]*href="\/about"[^>]*>אודות וייבי<\/a>/.test(html), `${pathname}: missing About footer link`);
  }
  if (pathname === "/pricing") {
    assert(title === "כמה עולה כרטיסייה דיגיטלית לעסק? | וייבי Viby", "/pricing: wrong title");
    assert(descriptions[0]?.[1] === "כמה עולה כרטיסייה דיגיטלית לעסק? הכירו את המחירים של וייבי (Viby) לכרטיסיות ניקוב דיגיטליות, מועדוני לקוחות וכלים לשימור לקוחות בעסקים קטנים ובינוניים.", "/pricing: wrong description");
    assert(textContent(headings[0]?.[1] ?? "") === "כמה עולה כרטיסייה דיגיטלית לעסק?", "/pricing: wrong H1");
    assert(html.includes('href="tel:+972552639957"'), "/pricing: missing phone CTA");
    assert(html.includes('href="https://wa.me/972552639957?text='), "/pricing: missing prefilled WhatsApp CTA");
    assert(textContent(html).includes("הפתרון המלא לנוכחות של העסק בגוגל"), "/pricing: missing Viby UP description");
    assert(matches(html, /data-pricing-card="[^"]+"/g).length === 6, "/pricing: expected six cards");
    const nodes = parsedJsonLd.flatMap((document) => document?.["@graph"] ?? [document]);
    assert(nodes.length === 1 && nodes[0]?.["@type"] === "WebPage", "/pricing: wrong structured data");
  }

  if (productRoutes.has(pathname)) {
    assert(/<a\b[^>]*href="\/customer-retention"[^>]*>מועדון לקוחות דיגיטלי לעסקים<\/a>/.test(html), `${pathname}: missing customer-retention footer link`);
    if (pathname !== "/viby-up") {
      assert(/<a\b[^>]*href="\/business-faq"[^>]*>שאלות נפוצות לעסקים<\/a>/.test(html), `${pathname}: missing FAQ hub footer link`);
    }
    if (pathname === "/") {
      assert(html.includes(`href="${blackFridayPath}"`), "/: missing Black Friday link");
      for (const route of industryExpectations.keys()) {
        assert(html.includes(`href="${route}"`), `${pathname}: missing industry footer link ${route}`);
      }
      assert(html.includes(`href="${englishCafePath}"`), `${pathname}: missing English café footer link`);
      assert(/<a\b[^>]*href="\/"[^>]*>כרטיסייה דיגיטלית לעסק<\/a>/.test(html), "/: protected footer product link changed");
      const visibleMain = textContent(html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "");
      for (const [term, ceiling] of [["כרטיסיות ניקוב דיגיטליות", 6], ["כרטיסיית ניקוב דיגיטלית", 6], ["כרטיס ניקוב דיגיטלי", 3], ["כרטיס ניקובים דיגיטלי", 3]]) {
        assert(visibleMain.split(term).length - 1 <= ceiling, `/: excessive visible use of ${term}`);
      }
      for (const image of ["/kartisiyat-nikuv-digitalit-wallet.jpg", "/kartisiyot-nikuv-digitaliyot-qr.jpg", "/kartis-nikuv-digitali.jpg"]) {
        assert(html.includes(encodeURIComponent(image)), `/: missing descriptive image ${image}`);
      }
    }
    const contextualLink = /<a\b[^>]*href="\/customer-retention"[^>]*>מועדון לקוחות דיגיטלי לעסקים קטנים<\/a>/.test(html);
    assert(contextualLink === (pathname === "/"), `${pathname}: homepage contextual link has wrong scope`);
  }
  if (pathname === "/about") {
    assert(/<a\b[^>]*href="\/customer-retention"[^>]*>המדריך לבחירת מועדון לקוחות דיגיטלי לעסק<\/a>/.test(html), "/about: missing contextual customer-retention link");
  }

  const internalLinks = matches(html, /href="(\/(?!\/)[^"#?]*)[^\"]*"/g)
    .map((match) => match[1])
    .filter((href) => !href.startsWith("/api/"));
  for (const href of new Set(internalLinks)) {
    const linked = await fetch(`${origin}${href}`, { redirect: "manual" });
    assert(linked.status < 400, `${pathname}: broken internal link ${href} (${linked.status})`);
    if (productRoutes.has(pathname) && productRoutes.has(href)) {
      assert(linked.status === 200, `${pathname}: product link ${href} must resolve directly with 200, got ${linked.status}`);
    }
  }
}

async function checkRedirect(url, expectedPath, host = "joinviby.co.il") {
  const requestOrigin = productionMode && host !== new URL(origin).hostname
    ? `https://${host}`
    : origin;
  const headers = productionMode
    ? undefined
    : { "x-forwarded-host": host, "x-forwarded-proto": "https" };
  const response = await fetch(`${requestOrigin}${url}`, {
    redirect: "manual",
    headers,
  });
  assert(response.status === 308, `${url} on ${host}: expected 308, got ${response.status}`);
  const location = response.headers.get("location");
  const absoluteLocation = location ? new URL(location, canonicalOrigin).href : null;
  assert(absoluteLocation === new URL(`${canonicalOrigin}${expectedPath}`).href, `${url} on ${host}: redirect is ${location}`);
}

async function run() {
  let server;
  let serverOutput = "";

  if (!productionMode) {
    await access(`${buildDirectory}/BUILD_ID`);
    server = spawn("npm", ["run", "start", "--", "-p", String(port)], {
      stdio: ["ignore", "pipe", "pipe"],
      env: { ...process.env, PORT: String(port) },
    });
    server.stdout.on("data", (chunk) => { serverOutput += chunk; });
    server.stderr.on("data", (chunk) => { serverOutput += chunk; });
  }

  try {
    if (!productionMode) await waitForServer();
    const titles = new Set();
    for (const route of routes) await checkPage(route, titles);
    for (const route of [
      "/terms/versions/2026-07-02",
      "/terms/versions/2026-10-08",
      "/terms/versions/2026-10-19",
      "/privacy/versions/2026-08-10",
      "/privacy/versions/2026-10-08",
      "/privacy/versions/2026-10-19",
    ]) {
      const response = await fetch(`${origin}${route}`);
      const html = await response.text();
      assert(response.status === 200, `${route}: expected readable legal archive`);
      assert(!html.includes("עוסק פטור") && !html.includes("לא נגבה מע״מ"), `${route}: archive exposes business tax status`);
    }

    const logoResponse = await fetch(`${origin}/icon.png`);
    assert(logoResponse.status === 200, `Organization logo: expected 200, got ${logoResponse.status}`);
    assert(logoResponse.headers.get("content-type")?.includes("image/png"), "Organization logo: wrong content type");
    const logoBytes = new Uint8Array(await logoResponse.arrayBuffer());
    const pngSignature = [137, 80, 78, 71, 13, 10, 26, 10];
    assert(pngSignature.every((byte, index) => logoBytes[index] === byte), "Organization logo: invalid PNG signature");
    if (logoBytes.length >= 24) {
      const dimensions = new DataView(logoBytes.buffer, logoBytes.byteOffset, logoBytes.byteLength);
      assert(dimensions.getUint32(16) >= 112 && dimensions.getUint32(20) >= 112, "Organization logo: smaller than 112 × 112 pixels");
    }

    const sitemap = await (await fetch(`${origin}/sitemap.xml`)).text();
    for (const route of routes) {
      assert(sitemap.includes(`<loc>${expectedCanonical(route)}</loc>`), `sitemap: missing ${route}`);
    }
    const sitemapEntries = matches(sitemap, /<url>([\s\S]*?)<\/url>/g).map((match) => match[1]);
    assert(sitemapEntries.length === 24, `sitemap: expected 24 routes, got ${sitemapEntries.length}`);
    for (const route of routes) {
      const canonical = expectedCanonical(route);
      const entry = sitemapEntries.find((candidate) => candidate.includes(`<loc>${canonical}</loc>`));
      const lastModified = entry?.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
      const expectedLastModified = sitemapLastModifiedByRoute.get(route) ?? (["/terms", "/privacy"].includes(route)
        ? (route === "/terms" ? termsLastModified : privacyLastModified)
        : route === "/customer-retention"
          ? customerRetentionLastModified
        : route === "/about"
          ? aboutLastModified
        : productRoutes.has(route)
          ? commercialLastModified
          : undefined);
      if (expectedLastModified) {
        assert(
          lastModified === expectedLastModified,
          `sitemap: ${route} lastmod is ${lastModified ?? "missing"}`,
        );
      } else {
        assert(!lastModified, `sitemap: ${route} has a fabricated lastmod`);
      }
      if (lastModified) {
        assert(/^\d{4}-\d{2}-\d{2}$/.test(lastModified), `sitemap: ${route} lastmod is not ISO date-only`);
        assert(
          lastModified <= todayInIsrael,
          `sitemap: ${route} lastmod is in the future`,
        );
      }
    }
    assert(
      sitemapEntries.filter((entry) => entry.includes(`<loc>${canonicalOrigin}/about</loc>`)).length === 1,
      "sitemap: /about must occur exactly once",
    );
    assert(
      sitemapEntries.filter((entry) => entry.includes(`<loc>${canonicalOrigin}/customer-retention</loc>`)).length === 1,
      "sitemap: /customer-retention must occur exactly once",
    );
    for (const route of editorialExpectations.keys()) {
      assert(sitemapEntries.filter((entry) => entry.includes(`<loc>${expectedCanonical(route)}</loc>`)).length === 1, `sitemap: ${route} must occur exactly once`);
    }
    for (const route of industryExpectations.keys()) {
      assert(
        sitemapEntries.filter((entry) => entry.includes(`<loc>${expectedCanonical(route)}</loc>`)).length === 1,
        `sitemap: ${route} must occur exactly once`,
      );
    }
    for (const route of faqExpectations.keys()) {
      assert(
        sitemapEntries.filter((entry) => entry.includes(`<loc>${expectedCanonical(route)}</loc>`)).length === 1,
        `sitemap: ${route} must occur exactly once`,
      );
    }
    assert(sitemapEntries.length === routes.length, `sitemap: expected ${routes.length} public URLs, got ${sitemapEntries.length}`);

    const robots = await (await fetch(`${origin}/robots.txt`)).text();
    assert(robots.includes("Disallow: /api/"), "robots: /api/ is not disallowed");
    assert(robots.includes(`Sitemap: ${canonicalOrigin}/sitemap.xml`), "robots: wrong sitemap origin");

    await checkRedirect("/?service=punch-card&utm_source=test", "/?utm_source=test");
    await checkRedirect("/?service=smart-wheel&utm_source=test", "/smart-wheel?utm_source=test");
    await checkRedirect("/support?utm_source=test", "/support?utm_source=test", "www.joinviby.co.il");
    await checkRedirect("/viby-rate", "/viby-rate", "viby-website.vercel.app");
    await checkRedirect("/black-friday", blackFridayPath);

    const preview = productionMode
      ? await fetch("https://viby-website.vercel.app/support", { redirect: "manual" })
      : await fetch(`${origin}/support`, {
          headers: { "x-forwarded-host": "viby-git-test-team.vercel.app" },
        });
    const previewNoindex = preview.headers.get("x-robots-tag")?.includes("noindex");
    const previewCanonicalRedirect = productionMode
      && [307, 308].includes(preview.status)
      && preview.headers.get("location")?.startsWith(canonicalOrigin);
    assert(
      previewNoindex || previewCanonicalRedirect,
      "preview: neither noindex nor a canonical-host redirect is active",
    );

    const api = await fetch(`${origin}/api/punch-card-lead`, { method: "GET" });
    assert(api.headers.get("x-robots-tag")?.includes("noindex"), "api: missing X-Robots-Tag noindex");

    const missing = await fetch(`${origin}/missing-seo-page`);
    const missingHtml = await missing.text();
    assert(missing.status === 404, `404: expected 404, got ${missing.status}`);
    assert(/name="robots" content="noindex, nofollow"/.test(missingHtml), "404: missing noindex, nofollow");
  } finally {
    server?.kill("SIGTERM");
  }

  if (errors.length > 0) {
    console.error(`SEO audit failed with ${errors.length} issue(s):`);
    errors.forEach((error) => console.error(`- ${error}`));
    process.exitCode = 1;
  } else {
    console.log(`SEO audit passed against ${origin}: ${routes.length} canonical routes, redirects, robots, sitemap, schema, and 404 behavior verified.`);
  }

  if (errors.length > 0 && serverOutput) console.error(serverOutput);
}

run().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
