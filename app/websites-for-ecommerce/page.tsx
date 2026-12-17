import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import EcommerceScrollBackdrop from "@/components/ecommerce/EcommerceScrollBackdrop";
import { SITE, getConsultUrl, getWhatsAppUrl } from "@/content/site";
import { getPageDate } from "@/content/dates";
import { buildOpenGraph, buildTwitter } from "@/lib/metadata";
import { ORGANIZATION_ID } from "@/lib/schema";

const pageDate = getPageDate("/websites-for-ecommerce");

export const metadata: Metadata = {
  title: {
    absolute: "Custom Ecommerce Website Development — TechIITFly",
  },
  description:
    "Custom online stores for the US, UK, Europe and India. Stripe, PayPal and Razorpay checkout, an inventory dashboard and full code ownership, from $1,999.",
  keywords: [
    "custom ecommerce website development",
    "online store development agency",
    "headless ecommerce Next.js",
    "Stripe Apple Pay online store",
    "ecommerce website development US UK Europe India",
    "TechIITFly ecommerce",
  ],
  alternates: {
    canonical: "/websites-for-ecommerce",
  },
  openGraph: buildOpenGraph({
    title: "Custom Ecommerce Website Development | TechIITFly",
    description:
      "Custom online stores with Stripe, Apple Pay, PayPal & Razorpay checkout, inventory admin dashboard, and full code ownership from $1,999.",
    path: "/websites-for-ecommerce",
    image: "/og/ecommerce.png",
    alt: "Custom Ecommerce Website Development — TechIITFly",
  }),
  twitter: buildTwitter({
    title: "Custom Ecommerce Website Development | TechIITFly",
    description:
      "Custom online stores with Stripe, Apple Pay, PayPal & Razorpay checkout, inventory admin dashboard, and full code ownership from $1,999.",
    image: "/og/ecommerce.png",
  }),
};

const ECOMMERCE_FAQS = [
  {
    q: "How much does a custom ecommerce website cost?",
    a: "Our complete Ecommerce / Premium Store package starts at $1,999 (fixed quote). It includes storefront UI, mobile-first product and cart pages, payment gateway setup, an admin order and inventory dashboard, and Product + Offer Schema.org markup. Applicable regional taxes, third-party domain registration, or custom ERP integrations are quoted transparently upfront.",
  },
  {
    q: "Which payment gateways and currencies do you support?",
    a: "We integrate Stripe (Cards, Apple Pay, Google Pay, SEPA, Klarna), PayPal, and Razorpay (International Cards + UPI & NetBanking) depending on where your entity is registered—allowing you to sell cleanly in USD, GBP, EUR, INR, or multiple currencies.",
  },
  {
    q: "How is this different from a standard Shopify or WooCommerce template?",
    a: "Template platforms add monthly per-app fees, slow third-party JavaScript plugins, and recurring platform surcharges as your revenue grows. We engineer a fast, custom-designed storefront where you own 100% of the source code and pay zero ongoing revenue commissions to us.",
  },
  {
    q: "Can you handle shipping zones and US sales tax, UK/EU VAT, or India GST?",
    a: "Yes. We configure region-specific shipping rules, carrier integrations (such as Shippo, EasyPost, DHL, Royal Mail, or Shiprocket), and regional tax/VAT/GST invoice breakdowns tailored to the countries you ship to.",
  },
  {
    q: "How long does it take to launch our store?",
    a: "Most custom online stores launch within 14–21 days from asset and product catalog handover. Smaller single-product or streamlined catalog launches can go live even faster.",
  },
  {
    q: "Do we get training to manage products, inventory, and orders ourselves?",
    a: "Yes. You receive a clean admin dashboard to add products, update pricing, manage stock levels, print packing slips, and track order statuses—plus a walkthrough call and post-launch handover support.",
  },
];

const FEATURE_CARDS = [
  {
    tag: "01 · CHECKOUT",
    title: "Global Payments & Wallets",
    desc: "Accept Visa, Mastercard, Amex, Apple Pay, Google Pay, PayPal, SEPA, and UPI via Stripe or Razorpay without clunky redirects.",
  },
  {
    tag: "02 · SPEED & UX",
    title: "Sub-Second Mobile Storefront",
    desc: "Zero bloated page builders. Instant category filtering, swipeable product galleries, and sticky one-tap cart drawers built for mobile shoppers.",
  },
  {
    tag: "03 · OPERATIONS",
    title: "Admin Order & Inventory Portal",
    desc: "Clean back-office dashboard to update SKUs, manage variants, export CSVs, track fulfillment status, and send automated customer emails.",
  },
  {
    tag: "04 · LOCALIZATION",
    title: "Multi-Region Tax & Shipping",
    desc: "Configure zone-based shipping rates and clear US state sales tax, UK/EU VAT, or India GST tax breakdowns right inside checkout.",
  },
  {
    tag: "05 · ORGANIC SEARCH",
    title: "Product & Review SEO Schema",
    desc: "Built-in Schema.org Product, Offer, and Breadcrumb structured data so pricing, availability, and ratings can surface in search results.",
  },
  {
    tag: "06 · OWNERSHIP",
    title: "100% Source Code & Zero Cut",
    desc: "Own your GitHub repository, customer data, and storefront infrastructure outright—no lock-in and zero revenue-share fees.",
  },
];

export default function WebsitesForEcommercePage() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Custom Ecommerce Website Development",
    description:
      "High-converting custom online stores for businesses across the US, UK, Europe, and India with multi-currency payment gateways, admin inventory dashboards, and SEO architecture.",
    provider: {
      "@type": "ProfessionalService",
      "@id": ORGANIZATION_ID,
    },
    areaServed: ["United States", "United Kingdom", "Europe", "India", "Worldwide"],
    serviceType: "Ecommerce Website Development",
    offers: {
      "@type": "Offer",
      name: "Custom Ecommerce Store Package",
      price: "1999",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: `${SITE.siteUrl}/websites-for-ecommerce`,
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: ECOMMERCE_FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.siteUrl },
      { "@type": "ListItem", position: 2, name: "Industries", item: `${SITE.siteUrl}/industries` },
      {
        "@type": "ListItem",
        position: 3,
        name: "Websites for Ecommerce",
        item: `${SITE.siteUrl}/websites-for-ecommerce`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Header />
      <EcommerceScrollBackdrop />
      <main
        style={{
          minHeight: "100svh",
          background: "transparent",
          paddingTop: "80px",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Hero */}
        <section
          style={{
            padding: "64px 24px 72px",
            maxWidth: "var(--max-width)",
            margin: "0 auto",
          }}
        >
          <div style={{ maxWidth: "820px" }}>
            <div style={{ marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
              <Link
                href="/industries"
                style={{
                  fontFamily: "var(--font-geist-mono)",
                  fontSize: "0.75rem",
                  color: "var(--muted)",
                  textDecoration: "none",
                }}
              >
                Industries
              </Link>
              <span style={{ color: "var(--muted)", fontSize: "0.75rem" }}>/</span>
              <span className="section-label">GLOBAL ECOMMERCE · US, UK, EUROPE &amp; INDIA</span>
            </div>

            <h1
              style={{
                fontFamily: "var(--font-fraunces)",
                fontSize: "clamp(2.2rem, 5vw, 3.6rem)",
                fontWeight: 500,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
                color: "var(--text)",
                marginBottom: "22px",
              }}
            >
              Custom Ecommerce Stores Built to Convert Worldwide
            </h1>

            <p
              style={{
                fontFamily: "var(--font-geist-sans)",
                fontSize: "clamp(1.05rem, 1.5vw, 1.2rem)",
                lineHeight: 1.6,
                color: "var(--muted)",
                marginBottom: "32px",
                maxWidth: "700px",
              }}
            >
              Fast, mobile-first online stores for D2C and B2B brands serving customers across the US, UK, Europe, and India. Multi-currency Stripe, Apple Pay, PayPal, and Razorpay checkout plus an admin inventory dashboard—fixed price from $1,999.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", alignItems: "center", marginBottom: "28px" }}>
              <a
                href={getConsultUrl()}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "14px 28px",
                  borderRadius: "10px",
                  background: "var(--accent)",
                  color: "var(--primary-btn-text)",
                  fontFamily: "var(--font-geist-sans)",
                  fontSize: "1rem",
                  fontWeight: 600,
                  textDecoration: "none",
                  boxShadow: "0 4px 16px rgba(245,158,11,0.25)",
                }}
              >
                <span>Book a Free 15-Min Call</span>
                <span>↗</span>
              </a>
              <a
                href={getWhatsAppUrl(
                  "Hi TechIITFly, I'd like a fixed quote for a custom ecommerce website."
                )}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "14px 24px",
                  borderRadius: "10px",
                  background: "var(--surface)",
                  color: "var(--text)",
                  border: "1px solid var(--border)",
                  fontFamily: "var(--font-geist-sans)",
                  fontSize: "0.95rem",
                  fontWeight: 500,
                  textDecoration: "none",
                }}
              >
                <span>Chat on WhatsApp</span>
              </a>
              <Link
                href="/pricing"
                style={{
                  fontFamily: "var(--font-geist-sans)",
                  fontSize: "0.92rem",
                  color: "var(--accent)",
                  textDecoration: "underline",
                  textUnderlineOffset: "3px",
                  fontWeight: 500,
                  padding: "0 8px",
                }}
              >
                View all pricing plans →
              </Link>
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "20px",
                fontFamily: "var(--font-geist-mono)",
                fontSize: "0.78rem",
                color: "var(--muted)",
              }}
            >
              <span>✓ 14–21 day launch</span>
              <span>✓ USD, GBP, EUR &amp; INR ready</span>
              <span>✓ 100% source code ownership</span>
              <span>✓ Updated {pageDate.display}</span>
            </div>
          </div>
        </section>

        {/* Architecture & Features */}
        <section
          style={{
            padding: "64px 24px",
            borderTop: "1px solid var(--border)",
            background: "var(--bg)",
          }}
        >
          <div style={{ maxWidth: "var(--max-width)", margin: "0 auto" }}>
            <div style={{ marginBottom: "40px", maxWidth: "680px" }}>
              <span className="section-label">WHAT IS INCLUDED</span>
              <h2
                style={{
                  fontFamily: "var(--font-fraunces)",
                  fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)",
                  fontWeight: 500,
                  letterSpacing: "-0.025em",
                  color: "var(--text)",
                  marginTop: "10px",
                  marginBottom: "12px",
                }}
              >
                Built for speed, checkout trust, and international scale
              </h2>
              <p
                style={{
                  fontFamily: "var(--font-geist-sans)",
                  fontSize: "1rem",
                  lineHeight: 1.6,
                  color: "var(--muted)",
                }}
              >
                Every storefront is engineered from scratch by our founding team—giving you sub-second mobile performance, cleaner analytics, and none of the plugin bloat holding template stores back.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "20px",
              }}
            >
              {FEATURE_CARDS.map((card) => (
                <div
                  key={card.tag}
                  style={{
                    padding: "28px",
                    borderRadius: "16px",
                    border: "1px solid var(--border)",
                    background: "var(--surface)",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-geist-mono)",
                      fontSize: "0.75rem",
                      letterSpacing: "0.08em",
                      color: "var(--accent)",
                      marginBottom: "12px",
                    }}
                  >
                    {card.tag}
                  </div>
                  <h3
                    style={{
                      fontFamily: "var(--font-fraunces)",
                      fontSize: "1.25rem",
                      fontWeight: 500,
                      color: "var(--text)",
                      marginBottom: "10px",
                    }}
                  >
                    {card.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "var(--font-geist-sans)",
                      fontSize: "0.93rem",
                      lineHeight: 1.6,
                      color: "var(--muted)",
                    }}
                  >
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Transparent Package Card */}
        <section
          style={{
            padding: "64px 24px",
            borderTop: "1px solid var(--border)",
            background: "transparent",
          }}
        >
          <div style={{ maxWidth: "820px", margin: "0 auto" }}>
            <div
              style={{
                padding: "36px",
                borderRadius: "20px",
                border: "1px solid var(--accent)",
                background: "var(--surface)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  gap: "16px",
                  marginBottom: "20px",
                }}
              >
                <div>
                  <span className="section-label">TURNKEY PACKAGE</span>
                  <h2
                    style={{
                      fontFamily: "var(--font-fraunces)",
                      fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
                      fontWeight: 500,
                      color: "var(--text)",
                      marginTop: "8px",
                    }}
                  >
                    Custom Ecommerce Store
                  </h2>
                </div>
                <div style={{ textAlign: "left" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-fraunces)",
                      fontSize: "2.4rem",
                      fontWeight: 600,
                      color: "var(--text)",
                    }}
                  >
                    From $1,999
                  </span>
                  <span
                    style={{
                      display: "block",
                      fontFamily: "var(--font-geist-mono)",
                      fontSize: "0.75rem",
                      color: "var(--muted)",
                    }}
                  >
                    Fixed quote · Applicable tax/VAT/GST handled per region
                  </span>
                </div>
              </div>

              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: "0 0 28px 0",
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                  gap: "12px",
                  fontFamily: "var(--font-geist-sans)",
                  fontSize: "0.94rem",
                  color: "var(--text)",
                }}
              >
                <li>✓ Custom storefront &amp; mobile product UI</li>
                <li>✓ Stripe, Apple Pay, PayPal &amp; Razorpay</li>
                <li>✓ Cart, wishlist &amp; express checkout flow</li>
                <li>✓ Admin inventory &amp; order dashboard</li>
                <li>✓ US tax, UK/EU VAT &amp; India GST zones</li>
                <li>✓ Product Schema, sitemap &amp; GA4 tracking</li>
              </ul>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <a
                  href={getConsultUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "13px 26px",
                    borderRadius: "10px",
                    background: "var(--accent)",
                    color: "var(--primary-btn-text)",
                    fontFamily: "var(--font-geist-sans)",
                    fontSize: "0.95rem",
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                >
                  <span>Schedule Scope &amp; Quote Call</span>
                  <span>↗</span>
                </a>
                <Link
                  href="/checkout/premium"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "13px 24px",
                    borderRadius: "10px",
                    border: "1px solid var(--border)",
                    color: "var(--text)",
                    fontFamily: "var(--font-geist-sans)",
                    fontSize: "0.95rem",
                    fontWeight: 500,
                    textDecoration: "none",
                  }}
                >
                  <span>Proceed to Booking Deposit</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section
          style={{
            padding: "64px 24px",
            borderTop: "1px solid var(--border)",
            background: "var(--bg)",
          }}
        >
          <div style={{ maxWidth: "820px", margin: "0 auto" }}>
            <span className="section-label">FREQUENTLY ASKED QUESTIONS</span>
            <h2
              style={{
                fontFamily: "var(--font-fraunces)",
                fontSize: "clamp(1.75rem, 3vw, 2.3rem)",
                fontWeight: 500,
                color: "var(--text)",
                marginTop: "10px",
                marginBottom: "28px",
              }}
            >
              Common questions from founders &amp; retail teams
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {ECOMMERCE_FAQS.map((faq) => (
                <details
                  key={faq.q}
                  className="faq-item group"
                  style={{
                    borderRadius: "12px",
                    border: "1px solid var(--border)",
                    background: "var(--surface)",
                    padding: "18px 22px",
                  }}
                >
                  <summary
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      cursor: "pointer",
                      listStyle: "none",
                      fontFamily: "var(--font-geist-sans)",
                      fontSize: "1rem",
                      fontWeight: 500,
                      color: "var(--text)",
                      gap: "12px",
                    }}
                  >
                    <span>{faq.q}</span>
                    <span className="faq-icon" style={{ color: "var(--accent)", fontSize: "1.2rem" }}>
                      +
                    </span>
                  </summary>
                  <p
                    style={{
                      marginTop: "12px",
                      fontFamily: "var(--font-geist-sans)",
                      fontSize: "0.94rem",
                      lineHeight: 1.65,
                      color: "var(--muted)",
                    }}
                  >
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA & Related Links */}
        <section
          style={{
            padding: "72px 24px 56px",
            borderTop: "1px solid var(--border)",
            background: "var(--bg)",
          }}
        >
          <div style={{ maxWidth: "760px", margin: "0 auto", textAlign: "center" }}>
            <h2
              style={{
                fontFamily: "var(--font-fraunces)",
                fontSize: "clamp(1.8rem, 3.2vw, 2.5rem)",
                fontWeight: 500,
                color: "var(--text)",
                marginBottom: "14px",
              }}
            >
              Ready to launch your online store?
            </h2>
            <p
              style={{
                fontFamily: "var(--font-geist-sans)",
                fontSize: "1rem",
                lineHeight: 1.6,
                color: "var(--muted)",
                marginBottom: "28px",
              }}
            >
              {SITE.replyHours}. Share your catalog size and target markets—we will send a fixed-price build plan before you commit.
            </p>
            <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "14px", marginBottom: "36px" }}>
              <a
                href={getConsultUrl()}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "14px 28px",
                  borderRadius: "10px",
                  background: "var(--accent)",
                  color: "var(--primary-btn-text)",
                  fontFamily: "var(--font-geist-sans)",
                  fontSize: "1rem",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                <span>Book Free 15-Min Call</span>
                <span>↗</span>
              </a>
              <Link
                href="/contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "14px 24px",
                  borderRadius: "10px",
                  border: "1px solid var(--border)",
                  color: "var(--text)",
                  fontFamily: "var(--font-geist-sans)",
                  fontSize: "0.95rem",
                  fontWeight: 500,
                  textDecoration: "none",
                }}
              >
                <span>Send Project Brief</span>
              </Link>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                flexWrap: "wrap",
                gap: "18px",
                fontFamily: "var(--font-geist-sans)",
                fontSize: "0.86rem",
                color: "var(--muted)",
              }}
            >
              <Link href="/pricing" style={{ color: "var(--muted)", textDecoration: "underline" }}>
                Packages &amp; Pricing
              </Link>
              <Link href="/website-maintenance-services" style={{ color: "var(--muted)", textDecoration: "underline" }}>
                Website Maintenance ($49/mo)
              </Link>
              <Link href="/blog/ai-chatbot-for-ecommerce-website" style={{ color: "var(--muted)", textDecoration: "underline" }}>
                AI Chatbot for Ecommerce
              </Link>
              <Link href="/industries" style={{ color: "var(--muted)", textDecoration: "underline" }}>
                All Industries
              </Link>
              <Link href="/xray" style={{ color: "var(--muted)", textDecoration: "underline" }}>
                Free Website Audit
              </Link>
              <Link href="/website-development" style={{ color: "var(--muted)", textDecoration: "underline" }}>
                Custom Website Development
              </Link>
              <Link href="/website-cost-calculator" style={{ color: "var(--muted)", textDecoration: "underline" }}>
                Website Cost Calculator
              </Link>
              <Link href="/ecommerce-website-development-pune" style={{ color: "var(--muted)", textDecoration: "underline" }}>
                Ecommerce Websites in Pune
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
