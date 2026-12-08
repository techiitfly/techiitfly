import Link from "next/link";
import styles from "@/app/ai-chatbot-development/chatbot.module.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { SITE } from "@/content/site";
import { getAllPosts } from "@/lib/blog";
import { getOrganizationReference } from "@/lib/schema";

export type GuideStep = { heading: string; body: string[]; links: [string, string][] };
export type GuideFaq = { q: string; a: string };

type Props = {
  path: string;
  label: string;
  h1: string;
  lead: string;
  intro: string;
  short: string;
  steps: GuideStep[];
  categories: string[];
  faqs: GuideFaq[];
  ctaText: string;
  related: [string, string][];
  dateIso: string;
  description: string;
};

/** Pillar page: a written step-by-step guide that links every article in its topic. */
export default function GuideHub(p: Props) {
  const posts = getAllPosts().filter((post) => post.category && p.categories.includes(post.category));
  const url = `${SITE.siteUrl}${p.path}`;

  const pageJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: p.h1,
    description: p.description,
    url,
    dateModified: p.dateIso,
    publisher: getOrganizationReference(),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: posts.map((post, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${SITE.siteUrl}/blog/${post.slug}`,
        name: post.metaTitle || post.title,
      })),
    },
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.siteUrl },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE.siteUrl}/blog` },
      { "@type": "ListItem", position: 3, name: p.h1, item: url },
    ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: p.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Header />
      <main className={styles.content} style={{ padding: "150px 24px 80px", maxWidth: "960px", margin: "0 auto", lineHeight: 1.75 }}>
        <nav aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/blog">Blog</Link> / {p.label}</nav>
        <p className="section-label" style={{ marginTop: "28px" }}>COMPLETE GUIDE · UPDATED {new Date(p.dateIso).toLocaleDateString("en-US", { month: "long", year: "numeric" }).toUpperCase()}</p>
        <h1 style={{ fontSize: "clamp(2.3rem, 5.6vw, 3.8rem)", lineHeight: 1.15 }}>{p.h1}</h1>
        <p style={{ fontSize: "1.2rem", color: "var(--muted)" }}>{p.lead}</p>
        <p>{p.intro}</p>

        <section style={{ marginTop: "40px" }}>
          <h2>The short version</h2>
          <p>{p.short}</p>
        </section>

        <section style={{ marginTop: "40px" }}>
          <h2>In this guide</h2>
          <ol>
            {p.steps.map((s, i) => (
              <li key={s.heading}><a href={`#step-${i + 1}`}>{s.heading}</a></li>
            ))}
          </ol>
        </section>

        {p.steps.map((s, i) => (
          <section key={s.heading} id={`step-${i + 1}`} style={{ marginTop: "48px" }}>
            <h2>{i + 1}. {s.heading}</h2>
            {s.body.map((para) => <p key={para.slice(0, 40)}>{para}</p>)}
            {s.links.length > 0 && (
              <ul>
                {s.links.map(([t, h]) => <li key={h}><Link href={h}>{t}</Link></li>)}
              </ul>
            )}
          </section>
        ))}

        <section style={{ marginTop: "48px" }}>
          <h2>All {p.label.toLowerCase()} articles ({posts.length})</h2>
          <ul>
            {posts.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`}>{post.metaTitle || post.title}</Link>
                <br />
                <span style={{ color: "var(--muted)", fontSize: "0.95rem" }}>{post.description}</span>
              </li>
            ))}
          </ul>
        </section>

        <section style={{ marginTop: "48px" }}>
          <h2>Frequently asked questions</h2>
          {p.faqs.map((f) => (
            <div key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </section>

        <section style={{ marginTop: "48px" }}>
          <h2>Related pages</h2>
          <ul>{p.related.map(([t, h]) => <li key={h}><Link href={h}>{t}</Link></li>)}</ul>
          <p><Link href="/contact" className={styles.cta}>{p.ctaText} →</Link></p>
        </section>
      </main>
      <Footer />
    </>
  );
}
