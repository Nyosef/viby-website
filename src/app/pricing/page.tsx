import Image from "next/image";
import Link from "next/link";
import { PhoneCallLink } from "@/components/PhoneCallLink";
import { SiteFooter } from "@/components/SiteFooter";
import { commercialTerms, monthlyPrice } from "@/lib/commercial";
import { createPageMetadata, productSeoByService } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import styles from "./pricing.module.css";

const path = "/pricing";
const title = "כמה עולה כרטיסייה דיגיטלית לעסק? | וייבי Viby";
const heading = "כמה עולה כרטיסייה דיגיטלית לעסק?";
const description =
  "כמה עולה כרטיסייה דיגיטלית לעסק? הכירו את המחירים של וייבי (Viby) לכרטיסיות ניקוב דיגיטליות, מועדוני לקוחות וכלים לשימור לקוחות בעסקים קטנים ובינוניים.";
const whatsappMessage = "היי, הגעתי מעמוד המחירים של וייבי ואשמח להצעת מחיר לכלים שמתאימים לעסק שלי.";
const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
const standaloneServices = ["punch-card", "smart-wheel", "wallet", "viby-rate", "viby-tap"] as const;

export const metadata = createPageMetadata({
  path,
  title: heading,
  metadataTitle: title,
  description,
});

export default function PricingPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${siteConfig.url}${path}#webpage`,
    url: `${siteConfig.url}${path}`,
    name: title,
    description,
    inLanguage: siteConfig.language,
    isPartOf: { "@id": `${siteConfig.url}/#website` },
    publisher: { "@id": `${siteConfig.url}/#organization` },
  };
  return (
    <main className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <header className={styles.header}>
        <Link href="/" aria-label="וייבי — דף הבית">
          <Image src="/viby_transparent.png" alt="Viby" width={112} height={75} priority />
        </Link>
        <Link href="/customer-retention">איזה כלי מתאים לעסק?</Link>
      </header>

      <section className={styles.hero} aria-labelledby="pricing-title">
        <p className={styles.eyebrow}>מחירי הכלים של וייבי</p>
        <h1 id="pricing-title">{heading}</h1>
        <p>כל עסק הוא קצת אחר. עם וייבי תוכלו לבחור את הכלים שמתאימים לעסק שלכם, להגדיל את מעגל הלקוחות החוזרים ולבנות מועדון לקוחות דיגיטלי בקלות.</p>
      </section>

      <section className={styles.catalog} aria-labelledby="pricing-cards-title">
        <h2 id="pricing-cards-title">הכלים שלנו, המחירים שלכם</h2>
        <div className={styles.grid}>
          {standaloneServices.map((serviceId) => {
            const service = productSeoByService[serviceId];
            const price = monthlyPrice(serviceId);
            if (price === null) throw new Error(`Missing published price for ${serviceId}`);
            return (
              <article className={styles.card} data-pricing-card={serviceId} key={serviceId}>
                <h3><Link href={service.path}>{service.internalLinkLabel}</Link></h3>
                <p className={styles.cardDescription}>{service.description}</p>
                <p className={styles.price}><span>החל מ־</span><strong>{price} ₪</strong><span>לחודש לכלי</span></p>
              </article>
            );
          })}
          <article className={`${styles.card} ${styles.upCard}`} data-pricing-card="viby-up">
            <h3>Viby UP</h3>
            <p>הפתרון המלא לנוכחות של העסק בגוגל</p>
            <a href={whatsappUrl} data-analytics-location="mid_page_cta">לשיחת התאמה קצרה והצעת מחיר מלאה בוואטסאפ</a>
          </article>
        </div>
      </section>

      <section className={styles.terms} aria-labelledby="pricing-terms-title">
        <h2 id="pricing-terms-title">תנאי המנוי</h2>
        <ul>
          <li>{commercialTerms.commitment}</li>
          <li>{commercialTerms.priceNotice}</li>
          <li>{commercialTerms.sign}</li>
          <li>{commercialTerms.delivery}</li>
          <li>{commercialTerms.setup}</li>
        </ul>
        <Link href="/terms#terms-8">לתנאי ההצטרפות והתשלום המלאים</Link>
      </section>

      <section className={styles.contact} aria-labelledby="pricing-contact-title">
        <h2 id="pricing-contact-title">דברו איתנו</h2>
        <div className={styles.actions}>
          <a className={styles.whatsappAction} href={whatsappUrl} data-analytics-location="final_cta">לשיחת התאמה קצרה והצעת מחיר מלאה בוואטסאפ</a>
          <PhoneCallLink className={styles.phoneAction} analyticsLocation="final_cta" />
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
