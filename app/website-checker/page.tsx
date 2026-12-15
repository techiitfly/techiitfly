import type { Metadata } from "next";
import Link from "next/link";
import styles from "../ai-chatbot-development/chatbot.module.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Checker from "./Checker";
import { SITE } from "@/content/site";
import { getPageDate } from "@/content/dates";
import { getOrganizationReference } from "@/lib/schema";
import { buildOpenGraph, buildTwitter } from "@/lib/metadata";

const path = "/website-checker";
const title = "Free Website Checker for Small Businesses";
const description =
  "Free website checker for small businesses. Enter your address to see if your site opens, uses https, fits phones and gives visitors a way to contact you.";
// Shown as the headline of the link card on LinkedIn, WhatsApp and other apps.
const shareTitle = "Is your website losing customers? Free 20-second check";

export const metadata: Metadata = {
  title: { absolute: `${title} | TechIITFly` },
  description,
  alternates: { canonical: path },
  openGraph: buildOpenGraph({ title: shareTitle, description, path, image: "/og/website-checker.png", alt: title }),
  twitter: buildTwitter({ title: shareTitle, description, image: "/og/website-checker.png" }),
};

const checks = [
  { name: "The website opens", why: "If the link on your map listing or social profile leads to an error, the visitor is gone. In our own check of 562 small business websites, 72 links did not open at all." },
  { name: "Secure connection (https)", why: "Without https, browsers label a site as not secure. We also test whether the old http address forwards to the secure one, because old listings often still use it." },
  { name: "Set up for phone screens", why: "We look for the mobile viewport tag, the line of code that lets a page fit a phone screen instead of showing a tiny desktop page." },
  { name: "An easy way to get in touch", why: "We look on the home page for a form, an email link or a tap-to-call link. In our check, 37% of home pages had neither a form nor an email link." },
  { name: "Booking, hours or a schedule", why: "For a studio, clinic or shop the first question is usually when you are open or how to book. We look for a mention on the home page." },
  { name: "Title and description for search results", why: "These are the lines Google shows for your page. If they are missing, Google picks its own text." },
  { name: "A current year in the footer", why: "A footer that still shows an old year makes visitors wonder whether the business is still open." },
];

const faqs = [
  { q: "Is the website checker free?", a: "Yes. It is free, with no sign-up and no email address needed. You can check any public website address." },
  { q: "What does the website checker test?", a: "It opens your home page once and checks seven basics: whether the site opens, whether it uses https, whether the old http address forwards to it, whether the page is set up for phone screens, whether the home page offers a way to get in touch, whether it mentions booking, hours or a schedule, and whether it has a title and description for search results. If the footer shows a year, it checks that too." },
  { q: "Do you save the address I check?", a: "No. The address is used to run the check and is not stored by the tool. We do not add you to any list." },
  { q: "How accurate is an automatic website check?", a: "It is a quick first look, not a full review. It reads the home page only, so a contact form or schedule on another page is not counted, and a schedule shown only as a picture is missed. Some sites block automatic checks. Always open your site on your phone to confirm a result." },
  { q: "My website failed a check. What should I do?", a: "Start with the problems that stop visitors: a site that does not open, a security warning, or no way to get in touch. Many are small fixes your current host or developer can make. If the site is old and several checks fail, a rebuild may cost less than repairing it." },
  { q: "Does this replace an SEO audit or a speed test?", a: "No. This tool checks whether the basics work for a visitor. It does not measure page speed in detail, rankings or backlinks." },
  { q: "Is this a free website audit?", a: "It is a free first check, not a full audit. It reads your home page once and reports on seven basics. A full website audit also covers every page, loading speed, search rankings and links." },
  { q: "Can it tell me if my website is down?", a: "Yes. The first check is whether your home page opens. If the tool cannot open it, try the address on your phone before you call your host, because some sites block automatic checks." },
  { q: "How do I check my website's health without technical knowledge?", a: "Enter your address above for the seven basics, then open the site on your phone and do what a customer would: look for your services or prices, your hours and a way to contact you. If any of those takes more than a few taps, fix that first." },
];

export default function WebsiteCheckerPage() {
  const pageDate = getPageDate(path);

  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Website Checker",
    alternateName: ["Small business website checker", "Website health check"],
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
      { "@type": "ListItem", position: 2, name: "Website Checker", item: `${SITE.siteUrl}${path}` },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Header />
      <main className={styles.content} style={{ padding: "150px 24px 80px", maxWidth: "1100px", margin: "0 auto", lineHeight: 1.75 }}>
        <nav aria-label="Breadcrumb"><Link href="/">Home</Link> / Website checker</nav>
        <p className="section-label" style={{ marginTop: "28px" }}>FREE TOOL · NO SIGN-UP</p>
        <h1 style={{ fontSize: "clamp(2.4rem, 6vw, 4rem)", lineHeight: 1.15 }}>Free website checker</h1>
        <p style={{ fontSize: "1.15rem", color: "var(--muted)", maxWidth: "760px" }}>
          Enter your website address and see in about 20 seconds whether the basics work: does the site open, is it secure, does it fit a phone screen, and can a visitor reach you from the home page. It is the same check we ran on 562 small business websites. Updated {pageDate.display}.
        </p>

        <Checker />

        <div style={{ maxWidth: "820px" }}>
          <section style={{ marginTop: "56px" }}>
            <h2>What the website checker looks at</h2>
            <ul>
              {checks.map((c) => (
                <li key={c.name}><strong>{c.name}.</strong> {c.why}</li>
              ))}
            </ul>
          </section>

          <section style={{ marginTop: "48px" }}>
            <h2>Why these checks</h2>
            <p>In December 2026 we ran this check on the website links of 562 small, class-based businesses in the US. The surprise was that phones and https were mostly fine. The common problems were links that led nowhere and home pages with no easy way to get in touch. The full numbers and the method are in <Link href="/blog/small-business-website-check-562-sites">We checked 562 small business websites</Link>.</p>
          </section>

          <section style={{ marginTop: "48px" }}>
            <h2>What this tool cannot tell you</h2>
            <ul>
              <li>It reads the home page only. A form or a schedule on another page is not counted.</li>
              <li>It is automatic. It cannot judge whether your text is clear or your photos are good.</li>
              <li>Some websites block automatic checks. If that happens, the result says so.</li>
              <li>It checks the link you type. Also tap the website link on each of your listings (map apps, your Google Business Profile, social profiles), because an old listing can point to an old address.</li>
            </ul>
            <p>For a fuller monthly routine, use our <Link href="/blog/website-maintenance-checklist">website maintenance checklist</Link>.</p>
          </section>

          <section style={{ marginTop: "48px" }}>
            <h2>If your website needs work</h2>
            <p>Small problems are usually quick fixes. If several checks fail on an older site, compare the cost of repairs with a rebuild: read <Link href="/blog/signs-your-small-business-website-needs-a-redesign">9 signs your small business website needs a redesign</Link> and our guide to <Link href="/blog/website-redesign-cost">website redesign cost</Link>, or get a first number from the free <Link href="/website-cost-calculator">website cost calculator</Link>. Our website packages start from $499, with a fixed written quote after a free call.</p>
          </section>

          <section style={{ marginTop: "48px" }}>
            <h2>Website checker FAQ</h2>
            {faqs.map((f) => (
              <div key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </section>

          <section style={{ marginTop: "48px" }}>
            <h2>Want a person to look?</h2>
            <p>Send us your result on WhatsApp from the tool above, or write to us on the <Link href="/contact">contact page</Link>. We will tell you honestly what we see. We work remotely with small businesses in the US, UK, Europe and India. Learn more about our <Link href="/website-development">custom website development</Link>.</p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
