import type { Metadata } from "next";
import Link from "next/link";
import styles from "../ai-chatbot-development/chatbot.module.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Calculator from "./Calculator";
import { SITE } from "@/content/site";
import { WEB_PLANS, ADDON_PRICES } from "@/content/pricing";
import { getPageDate } from "@/content/dates";
import { getOrganizationReference } from "@/lib/schema";
import { buildOpenGraph, buildTwitter } from "@/lib/metadata";

const path = "/website-cost-calculator";
const title = "Website Cost Calculator: Instant Price Estimate";
const description =
  "Free website cost calculator for small businesses. Choose pages, design, features and extras to see an instant estimate in USD, based on real fixed prices.";

export const metadata: Metadata = {
  title: { absolute: `${title} | TechIITFly` },
  description,
  alternates: { canonical: path },
  openGraph: buildOpenGraph({ title: `${title} | TechIITFly`, description, path, image: "/og/pricing.png", alt: title }),
  twitter: buildTwitter({ title: `${title} | TechIITFly`, description, image: "/og/pricing.png" }),
};

const [starter, business, premium] = WEB_PLANS;

const faqs = [
  {
    q: "How much does a small business website cost?",
    a: `With our fixed packages, a Starter website of up to 5 pages costs from ${starter.price}, a Business website with custom design and an admin panel from ${business.price}, and a Premium website with an online store, payments or bookings from ${premium.price}. Extras such as content writing, a logo, hosting and email are added separately.`,
  },
  {
    q: "How accurate is this website cost calculator?",
    a: "It uses our published prices, so it is a realistic starting estimate. Your final price is confirmed in a fixed written quote after a free call, once we understand your content, features and deadlines.",
  },
  {
    q: "Are there any monthly costs after launch?",
    a: `Domain and hosting cost ${"$" + ADDON_PRICES.domainHosting} for the first year and business email ${"$" + ADDON_PRICES.emailPerMailboxYear} per mailbox per year. A maintenance plan is optional at ${"$" + ADDON_PRICES.maintenancePerMonth} per month.`,
  },
  {
    q: "What if I need more pages than the package includes?",
    a: `Extra pages cost ${"$" + ADDON_PRICES.extraPage} each. For larger sites, the calculator suggests the next package when that makes more sense.`,
  },
  {
    q: "Does the estimate include an AI chatbot?",
    a: "No. AI chatbots are scoped and priced per project, because the cost depends on your content, integrations and languages. See our AI chatbot development page for details.",
  },
];

export default function WebsiteCostCalculatorPage() {
  const pageDate = getPageDate(path);

  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Website Cost Calculator",
    url: `${SITE.siteUrl}${path}`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    description,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    provider: getOrganizationReference(),
    dateModified: pageDate.iso,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.siteUrl },
      { "@type": "ListItem", position: 2, name: "Pricing", item: `${SITE.siteUrl}/pricing` },
      { "@type": "ListItem", position: 3, name: "Website Cost Calculator", item: `${SITE.siteUrl}${path}` },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Header />
      <main className={styles.content} style={{ padding: "150px 24px 80px", maxWidth: "1100px", margin: "0 auto", lineHeight: 1.75 }}>
        <nav aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/pricing">Pricing</Link> / Website cost calculator</nav>
        <p className="section-label" style={{ marginTop: "28px" }}>FREE TOOL · PRICES IN USD</p>
        <h1 style={{ fontSize: "clamp(2.4rem, 6vw, 4rem)", lineHeight: 1.15 }}>Website cost calculator</h1>
        <p style={{ fontSize: "1.15rem", color: "var(--muted)", maxWidth: "760px" }}>
          Pick how many pages you need, the design and features, and any extras. You will see an instant estimate based on our real, fixed prices, not a vague range. Updated {pageDate.display}.
        </p>

        <Calculator />

        <div style={{ maxWidth: "820px" }}>
          <section style={{ marginTop: "56px" }}>
            <h2>How the estimate is calculated</h2>
            <ul>
              <li><strong>Starter, from {starter.price}:</strong> up to 5 pages, template-based design. {starter.timeline} (7-day guarantee within the agreed scope).</li>
              <li><strong>Business, from {business.price}:</strong> up to 10 pages, custom design and an admin panel. {business.timeline} (estimate).</li>
              <li><strong>Premium, from {premium.price}:</strong> 15+ pages or an online store, with payments or bookings. {premium.timeline} (estimate).</li>
              <li><strong>Extra pages:</strong> ${ADDON_PRICES.extraPage} each beyond what the package includes.</li>
              <li><strong>Content writing:</strong> ${ADDON_PRICES.contentHomePage} for the home page and ${ADDON_PRICES.contentStandardPage} for each other page.</li>
              <li><strong>Other extras:</strong> logo ${ADDON_PRICES.logo}, domain + hosting ${ADDON_PRICES.domainHosting} for the first year, business email ${ADDON_PRICES.emailPerMailboxYear} per mailbox per year, AI Search Setup ${ADDON_PRICES.aiSearchSetup}, express delivery +30% of the build price.</li>
            </ul>
            <p>Every project gets a fixed written quote after a free call, and you own the code, content and design after the final payment. Full details are on our <Link href="/pricing">pricing page</Link>.</p>
          </section>

          <section style={{ marginTop: "48px" }}>
            <h2>What makes a website cost more</h2>
            <p>The biggest cost drivers are the number of pages, a custom design instead of a template, features such as an online store, payments or bookings, and who writes the content. Speed also matters: a tight deadline needs more people on the project. For a fuller explanation, read our guide to <Link href="/blog/small-business-website-cost">how much a small business website costs</Link>, or our comparison of <Link href="/blog/nextjs-vs-wordpress-small-business-website">Next.js vs WordPress</Link> if you are still choosing a platform.</p>
          </section>

          <section style={{ marginTop: "48px" }}>
            <h2>Website cost calculator FAQ</h2>
            {faqs.map((f) => (
              <div key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </section>

          <section style={{ marginTop: "48px" }}>
            <h2>Get your fixed quote</h2>
            <p>Happy with the estimate? Send it to us on WhatsApp from the calculator, or tell us about your project on the <Link href="/contact">contact page</Link>. We work remotely with small businesses in the US, UK, Europe and India. Learn more about our <Link href="/website-development">custom website development</Link>.</p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
