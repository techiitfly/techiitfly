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

const path = "/outsource-website-development-india";
const title = "Outsource Website Development to India | Small Businesses";
const description =
  "Hire a small, founder-led web team in India for your US, UK or European business website. Fixed written price from $499, overlap hours, full code ownership.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: buildOpenGraph({ title, description, path, image: "/og/websites.png", alt: title }),
  twitter: buildTwitter({ title, description, image: "/og/websites.png" }),
};

type Faq = { q: string; a: string };
const faqs: Faq[] = [
  {
    q: "Is it safe to outsource website development to India?",
    a: "It can be, if you work with a team that gives you a fixed written scope and price, shows progress on a private link before launch, and transfers full ownership of the code, content and design files to you after final payment. Ask any developer for those three things before you start.",
  },
  {
    q: "How much does it cost to have a website built by a team in India?",
    a: "Our fixed-price packages start from $499 for a Starter website of up to 5 pages, from $999 for a Business website with custom design and an admin panel, and from $1,999 for Premium projects such as online stores, bookings or payments. You get a fixed written quote after a free call, before any work starts.",
  },
  {
    q: "How do you handle the time difference with the US and UK?",
    a: "We agree communication hours at the start of the project, for example your morning for US clients and your working day for UK and European clients, and keep a written record of decisions and feedback. Because work continues while you are offline, review links are often ready when you start your day.",
  },
  {
    q: "How do I pay a web developer in India?",
    a: "You pay an advance to start and the rest on the agreed milestones, online with an international card through our payment page. Every payment is against a written quote or invoice in USD.",
  },
  {
    q: "Who owns the website and the code?",
    a: "You do. The website launches on your own domain and, once the final payment is complete, full ownership of the code, content and design files is transferred to you.",
  },
  {
    q: "Will you write the website in US or UK English?",
    a: "Yes. We use the spelling, phone format and wording your customers expect, for example 'tuition' and 'dental practice' for UK sites, and US spelling for American businesses.",
  },
  {
    q: "Should I outsource my website or hire a developer in-house?",
    a: "For most small businesses a website is a one-time project with occasional updates, so a fixed-price build is simpler than hiring a full-time developer. In-house makes sense when your site changes every week and there is enough work to keep a developer busy.",
  },
];

const checks: [string, string][] = [
  ["Fixed written scope and price", "A list of pages and features, the price in USD, and what is not included, agreed before work starts."],
  ["You talk to the people building it", "TechIITFly is run by its three engineering co-founders, so there is no account manager passing messages along."],
  ["Progress you can see", "You review the site on a private link and request the agreed rounds of changes before anything goes live."],
  ["Code and content ownership", "Full ownership of code, content and design files transfers to you after final payment. No lock-in to our hosting."],
  ["Clear timelines", "Starter websites of up to 5 pages go live in 7 days within the agreed scope. Business (7-10 days) and Premium (14-21 days) timelines are estimates."],
  ["Support after launch", "Free support after launch, and an optional maintenance plan if you want us to keep things updated."],
];

const guides: [string, string][] = [
  ["Website cost calculator: estimate your price", "/website-cost-calculator"],
  ["Questions to ask before hiring a website developer", "/blog/questions-to-ask-before-hiring-a-website-developer"],
  ["How much does a small business website cost?", "/blog/small-business-website-cost"],
  ["Signs your small business website needs a redesign", "/blog/signs-your-small-business-website-needs-a-redesign"],
  ["Next.js vs WordPress for a small business website", "/blog/nextjs-vs-wordpress-small-business-website"],
];

export default function OutsourceIndiaPage() {
  const pageDate = getPageDate(path);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Outsourced Website Development for Small Businesses",
    serviceType: "Website development",
    description,
    provider: getOrganizationReference(),
    areaServed: ["United States", "United Kingdom", "Europe", "Worldwide"],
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
      { "@type": "ListItem", position: 2, name: "Website Development", item: `${SITE.siteUrl}/website-development` },
      { "@type": "ListItem", position: 3, name: "Outsource Website Development to India", item: `${SITE.siteUrl}${path}` },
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

  const cell = { padding: "10px 12px", borderBottom: "1px solid var(--border)" } as const;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Header />
      <main className={styles.content} style={{ padding: "150px 24px 80px", maxWidth: "960px", margin: "0 auto", lineHeight: 1.75 }}>
        <nav aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/website-development">Website development</Link> / Outsource to India</nav>
        <p className="section-label" style={{ marginTop: "28px" }}>FOR US, UK &amp; EUROPEAN SMALL BUSINESSES</p>
        <h1 style={{ fontSize: "clamp(2.3rem, 5.6vw, 3.8rem)", lineHeight: 1.15 }}>Outsource your website development to India, without the usual risks</h1>
        <p style={{ fontSize: "1.2rem", color: "var(--muted)" }}>
          A small, founder-led web team in India building websites for small businesses in the US, UK and Europe. Fixed written price from $499, agreed overlap hours, and full ownership of your code.
        </p>
        <p>
          Many small business owners like the idea of hiring a web developer in India but worry about quality, communication and getting stuck. TechIITFly is a remote studio run by its three engineering co-founders (IIT Bombay and NIT Durgapur alumni). You work directly with the people who build your site, on a fixed price agreed in writing.
        </p>
        <p><Link href="/contact" className={styles.cta}>Get a fixed quote →</Link></p>

        <section style={{ marginTop: "48px" }}>
          <h2>The short version</h2>
          <p>
            Outsourcing a website to India works well when the scope, price and ownership are written down before you start, you can review the site before launch, and you can reach the people building it. That is how we work with every client.
          </p>
        </section>

        <section style={{ marginTop: "48px" }}>
          <h2>What to check before you hire an offshore web developer</h2>
          <ul>
            {checks.map(([t, d]) => (
              <li key={t}><strong>{t}:</strong> {d}</li>
            ))}
          </ul>
          <p>For a longer list, read our <Link href="/blog/questions-to-ask-before-hiring-a-website-developer">questions to ask before hiring a website developer</Link>.</p>
        </section>

        <section style={{ marginTop: "48px" }}>
          <h2>Fixed prices in USD</h2>
          <p>No hourly billing. Use the <Link href="/website-cost-calculator">website cost calculator</Link> for an instant estimate, or see <Link href="/pricing">full pricing and add-ons</Link>.</p>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", margin: "18px 0" }}>
              <thead>
                <tr>
                  {["Package", "Best for", "Price", "Timeline"].map((h) => (
                    <th key={h} style={{ ...cell, textAlign: "left" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {WEB_PLANS.map((p) => (
                  <tr key={p.id}>
                    <td style={{ ...cell, fontWeight: 600 }}>{p.name}</td>
                    <td style={cell}>{p.for}</td>
                    <td style={{ ...cell, whiteSpace: "nowrap" }}>From {p.price}</td>
                    <td style={cell}>{p.timeline}</td>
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
          <h2>How working across time zones works</h2>
          <ol>
            <li><strong>Free call at a time that suits you:</strong> we talk through your business, pages and goals, then send a fixed written quote.</li>
            <li><strong>Agreed overlap hours:</strong> for example your morning for US clients and your working day for UK and European clients.</li>
            <li><strong>Written updates:</strong> decisions, feedback and changes are kept in writing, so nothing gets lost between calls.</li>
            <li><strong>Progress while you sleep:</strong> work continues while you are offline, and you review on a private link.</li>
            <li><strong>Launch on your domain:</strong> we set up the domain, SSL and basic SEO and hand over everything you own.</li>
          </ol>
        </section>

        <section style={{ marginTop: "48px" }}>
          <h2>Work for international clients</h2>
          <p>
            <Link href="/work/yogagarhi">YogaGarhi</Link> runs yoga teacher trainings and retreats in Bali and India for students from many countries. We built their website and an AI chatbot that answers from their own course information. In the team&apos;s words: &ldquo;Before the chatbot, engagement on our website was low. Now we are getting more impressions, and visitors are interacting with the chatbot. Our experience has been very good.&rdquo;
          </p>
          <p>See also <Link href="/work/yogicpath">Yogic Path</Link> and <Link href="/work/mathsy">Mathsy</Link>.</p>
        </section>

        <section style={{ marginTop: "48px" }}>
          <h2>Websites for your type of business</h2>
          <ul>
            <li><Link href="/websites-for-dentists">Dental practices</Link></li>
            <li><Link href="/websites-for-gyms">Gyms and fitness studios</Link></li>
            <li><Link href="/websites-for-yoga-schools">Yoga studios, schools and retreats</Link></li>
            <li><Link href="/websites-for-coaching-classes">Tutors and tuition centres</Link></li>
            <li><Link href="/websites-for-ecommerce">Online stores</Link></li>
          </ul>
          <p>Need instant answers for visitors in their own language? See our <Link href="/ai-chatbot-development">AI chatbot development</Link>.</p>
        </section>

        <section style={{ marginTop: "48px" }}>
          <h2>FAQs about outsourcing website development to India</h2>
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
