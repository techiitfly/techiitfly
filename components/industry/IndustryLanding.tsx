import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HowItWorks from "@/components/sections/HowItWorks";
import Guarantee from "@/components/sections/Guarantee";
import ConsultationBand from "@/components/sections/ConsultationBand";
import FinalCta from "@/components/sections/FinalCta";
import { SITE, getConsultUrl, getWhatsAppUrl } from "@/content/site";
import { getPageDate } from "@/content/dates";

export type IndustryLandingConfig = {
  path: string;
  label: string;
  h1: string;
  breadcrumbName: string;
  intro: string;
  serviceType: string;
  serviceDescription: string;
  whatsappText: string;
  features: { title: string; desc: string }[];
  data: {
    heading: string;
    lead: string;
    stats: { value: string; label: string }[];
    note: string;
    /** The post with the full numbers and method. Defaults to the 562-site check. */
    source?: { href: string; title: string };
  };
  checklistHeading: string;
  checklist: { title: string; text: string }[];
  related: { href: string; label: string }[];
  faqs: { q: string; a: string }[];
};

const sans = "var(--font-geist-sans)";
const serif = "var(--font-instrument-serif)";
const h2Style = { fontFamily: serif, fontSize: "clamp(2rem, 4.2vw, 3rem)", fontWeight: 400, color: "var(--text)", margin: "8px 0 16px", lineHeight: 1.15 } as const;
const pStyle = { fontFamily: sans, fontSize: "1rem", lineHeight: 1.7, color: "var(--muted)", margin: "0 0 14px" } as const;
const linkStyle = { color: "var(--accent)", textDecoration: "underline", textUnderlineOffset: "3px" } as const;
const cardStyle = { background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: "28px 24px" } as const;

const PACKAGES = [
  { name: "Starter", price: "from $499", text: "Up to 5 pages, live in about 7 days once we have your text, photos and logo." },
  { name: "Business", price: "from $999", text: "Up to 10 pages, custom design and an admin panel so you can update content yourself." },
  { name: "Premium", price: "from $1,999", text: "Adds a store, online bookings or payments." },
];

export default function IndustryLanding({ config }: { config: IndustryLandingConfig }) {
  const pageDate = getPageDate(config.path);
  const url = `${SITE.siteUrl}${config.path}`;

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: config.serviceType,
    provider: { "@type": "ProfessionalService", "@id": "https://www.techiitfly.com/#organization" },
    description: config.serviceDescription,
    url,
    dateModified: pageDate.iso,
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.siteUrl },
      { "@type": "ListItem", position: 2, name: "Industries", item: `${SITE.siteUrl}/industries` },
      { "@type": "ListItem", position: 3, name: config.breadcrumbName, item: url },
    ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: config.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Header />
      <main style={{ minHeight: "100svh", paddingTop: "80px" }}>
        <section style={{ padding: "80px 24px 48px", maxWidth: "1140px", margin: "0 auto", textAlign: "center" }}>
          <span className="section-label">{config.label}</span>
          <h1 style={{ fontFamily: serif, fontSize: "clamp(2.5rem, 5.5vw, 4.4rem)", fontWeight: 400, lineHeight: 1.1, color: "var(--text)", marginTop: "12px", marginBottom: "18px" }}>
            {config.h1}
          </h1>
          <p style={{ fontFamily: sans, fontSize: "clamp(1.05rem, 1.8vw, 1.2rem)", lineHeight: 1.6, color: "var(--muted)", maxWidth: "720px", margin: "0 auto 20px" }}>
            {config.intro}
          </p>
          <p style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.78rem", color: "var(--muted)", marginBottom: "28px" }}>
            Last updated: {pageDate.display}
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "14px", flexWrap: "wrap" }}>
            <a href={getConsultUrl()} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "14px 28px", borderRadius: "8px", background: "var(--accent)", color: "var(--primary-btn-text)", fontFamily: sans, fontSize: "1rem", fontWeight: 600, textDecoration: "none" }}>
              <span>Book a free 15-min call</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a href={getWhatsAppUrl(config.whatsappText)} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "13px 24px", borderRadius: "8px", color: "var(--text)", border: "1.5px solid var(--border)", fontFamily: sans, fontSize: "0.95rem", fontWeight: 600, textDecoration: "none" }}>
              <span>WhatsApp us</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section style={{ padding: "24px 24px 64px", maxWidth: "1140px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "20px" }}>
            {config.features.map((f) => (
              <div key={f.title} style={cardStyle}>
                <h3 style={{ fontFamily: serif, fontSize: "1.6rem", fontWeight: 400, color: "var(--text)", margin: "0 0 8px" }}>{f.title}</h3>
                <p style={{ ...pStyle, fontSize: "0.94rem", margin: 0 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section style={{ padding: "64px 24px", background: "var(--surface)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
          <div style={{ maxWidth: "900px", margin: "0 auto" }}>
            <span className="section-label">OUR OWN DATA</span>
            <h2 style={h2Style}>{config.data.heading}</h2>
            <p style={pStyle}>{config.data.lead}</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px", margin: "24px 0" }}>
              {config.data.stats.map((s) => (
                <div key={s.label} style={{ border: "1px solid var(--border)", borderRadius: "12px", padding: "20px", background: "var(--bg)" }}>
                  <p style={{ fontFamily: serif, fontSize: "2.6rem", lineHeight: 1, color: "var(--text)", margin: "0 0 8px" }}>{s.value}</p>
                  <p style={{ ...pStyle, fontSize: "0.92rem", margin: 0 }}>{s.label}</p>
                </div>
              ))}
            </div>
            <p style={pStyle}>{config.data.note}</p>
            <p style={pStyle}>
              The full numbers, the method and its limits are in{" "}
              <Link href={config.data.source?.href ?? "/blog/small-business-website-check-562-sites"} style={linkStyle}>{config.data.source?.title ?? "We checked 562 small business websites"}</Link>. You can run the same check on your own site with our{" "}
              <Link href="/website-checker" style={linkStyle}>free website checker</Link>.
            </p>
          </div>
        </section>

        <section style={{ padding: "64px 24px", maxWidth: "900px", margin: "0 auto" }}>
          <span className="section-label">WHAT GOES ON THE SITE</span>
          <h2 style={h2Style}>{config.checklistHeading}</h2>
          <ol style={{ paddingLeft: "22px", margin: 0 }}>
            {config.checklist.map((c) => (
              <li key={c.title} style={{ ...pStyle, marginBottom: "14px" }}>
                <strong style={{ color: "var(--text)" }}>{c.title}.</strong> {c.text}
              </li>
            ))}
          </ol>
        </section>

        <section style={{ padding: "0 24px 64px", maxWidth: "1140px", margin: "0 auto" }}>
          <div style={{ maxWidth: "900px", margin: "0 auto" }}>
            <span className="section-label">PRICES</span>
            <h2 style={h2Style}>Fixed prices, written quote</h2>
            <p style={pStyle}>
              You get a fixed written quote after a free call. Full details are on the{" "}
              <Link href="/pricing" style={linkStyle}>pricing page</Link>, and the{" "}
              <Link href="/website-cost-calculator" style={linkStyle}>website cost calculator</Link> gives a first number in a minute.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "20px", maxWidth: "900px", margin: "20px auto 0" }}>
            {PACKAGES.map((p) => (
              <div key={p.name} style={cardStyle}>
                <p style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.75rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--accent)", margin: "0 0 6px" }}>{p.name}</p>
                <p style={{ fontFamily: serif, fontSize: "2rem", color: "var(--text)", margin: "0 0 8px" }}>{p.price}</p>
                <p style={{ ...pStyle, fontSize: "0.94rem", margin: 0 }}>{p.text}</p>
              </div>
            ))}
          </div>
        </section>

        <HowItWorks />
        <Guarantee />
        <ConsultationBand />

        <section style={{ padding: "64px 24px", background: "var(--surface)", borderTop: "1px solid var(--border)" }}>
          <div style={{ maxWidth: "800px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "32px" }}>
              <span className="section-label">FAQS</span>
              <h2 style={h2Style}>Frequently asked questions</h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {config.faqs.map((faq) => (
                <details key={faq.q} className="faq-item group" style={{ background: "var(--bg)", border: "1px solid var(--border)", borderRadius: "10px", overflow: "hidden" }}>
                  <summary style={{ padding: "20px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "14px", cursor: "pointer", listStyle: "none" }}>
                    <h3 style={{ fontFamily: sans, fontSize: "1.05rem", fontWeight: 600, color: "var(--text)", margin: 0 }}>{faq.q}</h3>
                    <span className="faq-icon" aria-hidden="true" style={{ color: "var(--accent)", fontSize: "1.3rem", lineHeight: 1, flexShrink: 0 }}>+</span>
                  </summary>
                  <div style={{ padding: "0 24px 20px" }}>
                    <p style={{ ...pStyle, fontSize: "0.94rem", margin: 0 }}>{faq.a}</p>
                  </div>
                </details>
              ))}
            </div>
            <p style={{ ...pStyle, textAlign: "center", marginTop: "28px" }}>
              Related:{" "}
              {config.related.map((r, i) => (
                <span key={r.href}>
                  {i > 0 && " · "}
                  <Link href={r.href} style={linkStyle}>{r.label}</Link>
                </span>
              ))}
            </p>
          </div>
        </section>

        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
