import type { Metadata } from "next";
import PricingClient from "./PricingClient";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { SITE } from "@/content/site";
import { getPricingJsonLdOffers, PRICING_FAQS } from "@/content/pricing";
import { getPageDate } from "@/content/dates";
import { buildOpenGraph, buildTwitter } from "@/lib/metadata";

export const metadata: Metadata = {
  title: {
    absolute: "Website Pricing: Fixed Packages From $499 | TechIITFly",
  },
  description:
    "Fixed website packages: Starter from $499, Business from $999, Premium from $1,999. Mobile apps from $2,999. See what each plan includes, with no hidden costs.",
  alternates: {
    canonical: "/pricing",
  },
  openGraph: buildOpenGraph({
    title: "Fixed-Price Websites & Mobile Apps | Pricing | TechIITFly",
    description:
      "Websites & mobile apps. Delivered on time, at fixed prices. Websites from $499 and mobile apps from $2,999.",
    path: "/pricing",
    image: "/og/pricing.png",
    alt: "TechIITFly Fixed-Price Websites & Mobile Apps | Pricing",
  }),
  twitter: buildTwitter({
    title: "Fixed-Price Websites & Mobile Apps | Pricing | TechIITFly",
    description:
      "Websites & mobile apps. Delivered on time, at fixed prices. Websites from $499 and mobile apps from $2,999.",
    image: "/og/pricing.png",
  }),
};

export default function PricingPage() {
  const pageDate = getPageDate("/pricing");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Pricing — Websites & Mobile Apps | TechIITFly",
    description:
      "Websites & mobile apps. Delivered on time, at fixed prices. Fixed pricing packages starting from $499 for websites and $2,999 for mobile apps.",
    url: `${SITE.siteUrl}/pricing`,
    dateModified: pageDate.iso,
    offers: getPricingJsonLdOffers(),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE.siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Pricing",
        item: `${SITE.siteUrl}/pricing`,
      },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PRICING_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Header />
      <main style={{ paddingTop: "60px" }}>
        <PricingClient />
      </main>
      <Footer />
    </>
  );
}
