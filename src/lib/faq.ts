import { commercialTerms, monthlyPrice } from "./commercial";

export const generalVibyFaqs = [
  {
    question: "איזו תמיכה מקבלים וכמה זמן מתחייבים?",
    answer: `Viby מעניקה תמיכה טכנית בהקמה ובשימוש, כולל עזרה בתקלות. ${commercialTerms.commitment} פרטי הביטול מופיעים בהזמנה ובתנאים.`,
  },
  {
    question: "האם Viby מתאימה גם לעסק קטן מחוץ למרכז?",
    answer: "כן. Viby מלווה עסקים מרמת הגולן ועד אילת ומנגישה לעסקים קטנים כלי נאמנות וקשרי לקוחות מתקדמים. ההתאמה תלויה בעסק ובשירות; אין הבטחה לתוצאה מסוימת.",
  },
] as const;

export const punchCardTypesFaq = {
  question: "כמה סוגי כרטיסיות ניקוב אפשר ליצור?",
  answer: "אפשר ליצור סוגי כרטיסיות שונים למוצרים, שירותים או לקוחות, ללא מגבלה מערכתית על מספר הסוגים. היקף השירות והמחיר מפורטים בהזמנה המאושרת.",
} as const;

const punchCardPrice = monthlyPrice("punch-card")!;

export const punchCardSeoFaqs = [
  {
    question: "כמה עולה כרטיס ניקוב דיגיטלי לעסק?",
    answer: `החל מ־${punchCardPrice} ₪ לחודש לכלי, בהתחייבות ראשונית ל־${commercialTerms.initialMonths} חודשים (${punchCardPrice * commercialTerms.initialMonths} ₪ למנוי בתקופה הראשונה), ולאחר מכן חידוש חודשי. ההקמה הדיגיטלית בליווי Viby; שלט ממותג אחד כלול בהצטרפות לאחר אימות התשלום. ${commercialTerms.priceNotice} ${commercialTerms.delivery} תוספות מאושרות מתומחרות בנפרד.`,
    link: { href: "/pricing", label: "לכל מחירי הכלים" },
  },
  {
    question: "איך עובדת כרטיסיית ניקוב דיגיטלית ביום־יום?",
    answer: "הלקוח מצטרף בסריקת QR ושומר את הכרטיסייה ב־Apple Wallet או Google Wallet. עובד מורשה מוסיף ניקוב אחרי קנייה או ביקור מזכה דרך אפליקציית הצוות. כשהכרטיסייה מתמלאת, הצוות מאמת את מימוש ההטבה.",
  },
  {
    question: "מה ההבדל בין כרטיסיית ניקוב דיגיטלית לכרטיסיית נייר?",
    answer: "בכרטיסייה הדיגיטלית ההתקדמות נשמרת במערכת, עובד מורשה מוסיף ניקובים והלקוח רואה כמה נשאר עד ההטבה. העסק יכול לראות פעילות של לקוחות חוזרים; כרטיסיית נייר עלולה ללכת לאיבוד ואינה מספקת תיעוד כזה מעצמה.",
    link: { href: "/business-faq/printable-vs-digital-punch-card", label: "להשוואה בין כרטיסיית נייר לכרטיסייה דיגיטלית" },
  },
] as const;
