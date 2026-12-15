import type { Metadata } from "next";
import Link from "next/link";
import styles from "../ai-chatbot-development/chatbot.module.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { SITE } from "@/content/site";
import { WEB_PLANS } from "@/content/pricing";
import { getPageDate } from "@/content/dates";
import { getOrganizationReference } from "@/lib/schema";
import { buildOpenGraph, buildTwitter } from "@/lib/metadata";

const path = "/website-development";
const title = "Custom Website Development for Small Businesses | TechIITFly";
const description =
  "Custom website development for small businesses in the US, UK, Europe and worldwide. Fixed prices from $499, fast Next.js sites, full code ownership.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: buildOpenGraph({ title, description, path, image: "/og/pricing.png", alt: title }),
  twitter: buildTwitter({ title, description, image: "/og/pricing.png" }),
};

type Faq = { q: string; a: string };
const faqs: Faq[] = [
  {
    q: "How much does a custom website cost for a small business?",
    a: "Our fixed-price packages start at $499 for a Starter website of up to 5 pages, $999 for a Business website and $1,999 for Premium projects such as online stores and booking systems. You receive a fixed written quote after a free call, before any work starts.",
  },
  {
    q: "Can you build a website for a business in the US, UK or Europe?",
    a: "Yes. We are an India-based team working remotely with clients worldwide. We agree communication hours, review milestones and deliverables in writing. We do not claim local offices in those markets.",
  },
  {
    q: "How long does it take to build a website?",
    a: "Starter websites of up to 5 pages are covered by our 7-day delivery guarantee from the kickoff date, within the agreed scope. Business websites usually take 7–10 days and Premium projects 14–21 days; these timelines are estimates.",
  },
  {
    q: "Do I own the website and the code?",
    a: "Yes. The website is launched on your own domain and once the final payment is complete, full ownership of the code, content and design files is transferred to you.",
  },
  {
    q: "Do you use WordPress or a website builder?",
    a: "We build custom websites with modern frameworks such as Next.js, which produce fast, secure pages without plugin overhead. If you need to edit content yourself, the Business and Premium packages include an admin panel.",
  },
  {
    q: "Can you add an AI chatbot or online payments later?",
    a: "Yes. Online payments are part of the Premium package, and an AI chatbot can be scoped as a separate project once the website is live.",
  },
  {
    q: "What do your small business web design packages include?",
    a: "Starter, from $499: up to 5 pages with a template-based design, live in 7 days within the agreed scope. Business, from $999: up to 10 pages, a custom design and an admin panel. Premium, from $1,999: an online store, bookings or payments. Every package comes with a fixed written quote after a free call.",
  },
  {
    q: "Do I need a web designer near me?",
    a: "No. We work remotely with small businesses in the US, UK and Europe. We agree communication hours in writing, and you review the site on a private link before anything goes live.",
  },
  {
    q: "How much does a website cost for a small business in the UK?",
    a: "Our prices are the same in every country: Starter from $499, Business from $999 and Premium from $1,999, quoted in US dollars. You get a fixed written quote after a free call, before any work starts.",
  },
];

const steps = [
  ["Free call", "Tell us about your business, audience and goals. We suggest the right package and give you a fixed written quote."],
  ["Content and design", "You share your text and photos, or we help structure them. We design a mobile-friendly layout that fits your brand."],
  ["Build and review", "We build the site, you review it on a private link, and we make the agreed rounds of changes."],
  ["Launch on your domain", "We set up the domain, SSL and basic SEO, then launch on your domain."],
  ["Support", "Free support after launch (7 to 90 days depending on the package), with an optional maintenance plan."],
];

const included = [
  "Mobile-friendly, responsive design (template-based in Starter, custom in Business and Premium)",
  "Fast loading pages built with Next.js",
  "Basic SEO setup (advanced SEO in Premium)",
  "Contact form and WhatsApp button",
  "Domain setup, SSL and launch on your own domain",
    "Full ownership of code, content and design files after final payment",
];

const industries: [string, string][] = [
  ["Ecommerce stores", "/websites-for-ecommerce"],
  ["Dentists and clinics", "/websites-for-dentists"],
  ["Gyms and fitness studios", "/websites-for-gyms"],
  ["Yoga schools and retreats", "/websites-for-yoga-schools"],
  ["Coaching classes and tutors", "/websites-for-coaching-classes"],
];

const guides: [string, string][] = [
  ["The complete small business website guide", "/small-business-website-guide"],
  ["Website cost calculator: estimate your price", "/website-cost-calculator"],
  ["How much does a small business website cost?", "/blog/small-business-website-cost"],
  ["Next.js vs WordPress for a small business website", "/blog/nextjs-vs-wordpress-small-business-website"],
  ["Questions to ask before hiring a website developer", "/blog/questions-to-ask-before-hiring-a-website-developer"],
  ["Website maintenance checklist after launch", "/blog/website-maintenance-checklist"],
  ["How to add an AI chatbot to your business website", "/blog/add-ai-chatbot-to-business-website"],
];

export default function WebsiteDevelopmentPage() {
  const pageDate = getPageDate(path);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Custom Website Development",
    serviceType: "Website development",
    description,
    provider: getOrganizationReference(),
    areaServed: ["United States", "United Kingdom", "Europe", "India", "Worldwide"],
    url: `${SITE.siteUrl}${path}`,
    offers: WEB_PLANS.map((p) => ({
      "@type": "Offer",
      name: `${p.name} website`,
      price: String(p.priceAmount),
      priceCurrency: "USD",
      description: p.for,
    })),
    dateModified: pageDate.iso,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.siteUrl },
      { "@type": "ListItem", position: 2, name: "Website Development", item: `${SITE.siteUrl}${path}` },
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Header />
      <main className={styles.content} style={{ padding: "150px 24px 80px", maxWidth: "960px", margin: "0 auto", lineHeight: 1.75 }}>
        <nav aria-label="Breadcrumb"><Link href="/">Home</Link> / Website development</nav>
        <p className="section-label" style={{ marginTop: "28px" }}>REMOTE WEB ENGINEERING STUDIO · FIXED PRICES</p>
        <h1 style={{ fontSize: "clamp(2.4rem, 6vw, 4rem)", lineHeight: 1.15 }}>Custom website development for small businesses</h1>
        <p style={{ fontSize: "1.2rem", color: "var(--muted)" }}>
          Fast, mobile-first websites for small businesses in the US, UK, Europe and worldwide. Fixed prices from $499, a written quote before work starts, and full ownership of your code.
        </p>
        <p>
          TechIITFly is an India-based engineering team working remotely with businesses around the world. We build custom websites with Next.js instead of page builders, so your site loads quickly, stays secure and is ready for search engines from day one.
        </p>
        <p><Link href="/contact" className={styles.cta}>Get a fixed quote →</Link></p>

        <section style={{ marginTop: "48px" }}>
          <h2>Website development packages</h2>
          <p>Every package has a fixed price agreed in writing. Prices are in USD; see <Link href="/pricing">full pricing and add-ons</Link> or our guide to <Link href="/blog/small-business-website-cost">small business website cost</Link>.</p>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", margin: "18px 0" }}>
              <thead>
                <tr>
                  {["Package", "Best for", "Price", "Timeline", "Support"].map((h) => (
                    <th key={h} style={{ textAlign: "left", padding: "10px 12px", borderBottom: "1px solid var(--border)" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {WEB_PLANS.map((p) => (
                  <tr key={p.id}>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid var(--border)", fontWeight: 600 }}>{p.name}</td>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid var(--border)" }}>{p.for}</td>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid var(--border)", whiteSpace: "nowrap" }}>From {p.price}</td>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid var(--border)" }}>{p.timeline}</td>
                    <td style={{ padding: "10px 12px", borderBottom: "1px solid var(--border)" }}>{p.support}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: "0.92rem", color: "var(--muted)" }}>
            The 7-day delivery guarantee applies to Starter websites of up to 5 pages within the agreed scope; see our <Link href="/terms">terms</Link>. Business and Premium timelines are estimates.
          </p>
        </section>

        <section style={{ marginTop: "48px" }}>
          <h2>What every website includes</h2>
          <ul>{included.map((i) => <li key={i}>{i}</li>)}</ul>
        </section>

        <section style={{ marginTop: "48px" }}>
          <h2>How our website development process works</h2>
          <ol>
            {steps.map(([t, d]) => (
              <li key={t}><strong>{t}:</strong> {d}</li>
            ))}
          </ol>
        </section>

        <section style={{ marginTop: "48px" }}>
          <h2>Why small businesses choose a custom website</h2>
          <p>
            Website builders are a fine start, but many small businesses outgrow them: pages get slow, design options run out and monthly fees add up. A custom website gives you a faster site, a design that fits your brand, and code you own outright, so you are not locked into one platform.
          </p>
          <p>
            Working with a remote team also keeps costs predictable. You get a fixed price and clear milestones, and you review progress on a private link before anything goes live. If you are weighing up an offshore team, see <Link href="/outsource-website-development-india">how outsourcing website development to India works with us</Link>. Before hiring any developer, read our list of <Link href="/blog/questions-to-ask-before-hiring-a-website-developer">questions to ask before hiring a website developer</Link>.
          </p>
        </section>

        <section style={{ marginTop: "48px" }}>
          <h2>Websites by industry</h2>
          <p>We also build industry-specific websites with features your customers expect:</p>
          <ul>
            {industries.map(([t, h]) => (
              <li key={h}><Link href={h}>{t}</Link></li>
            ))}
          </ul>
          <p>
            Want visitors to get instant answers from your content? We also build a <Link href="/ai-chatbot-development">custom AI chatbot for your business website</Link>.
          </p>
        </section>

        <section style={{ marginTop: "48px" }}>
          <h2>Recent work</h2>
          <p>
            See projects such as <Link href="/work/yogagarhi">YogaGarhi</Link>, <Link href="/work/yogicpath">Yogic Path</Link> and <Link href="/work/mathsy">Mathsy</Link>. Based in Pune, India? See our <Link href="/website-development-pune">website development in Pune</Link> page.
          </p>
        </section>

        <section style={{ marginTop: "48px" }}>
          <h2>Website development FAQs</h2>
          {faqs.map((f) => (
            <div key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </section>

        <section style={{ marginTop: "48px" }}>
          <h2>Helpful guides</h2>
          <ul>
            {guides.map(([t, h]) => (
              <li key={h}><Link href={h}>{t}</Link></li>
            ))}
          </ul>
          <p><Link href="/contact" className={styles.cta}>Talk to us about your website →</Link></p>
        </section>
      </main>
      <Footer />
    </>
  );
}
