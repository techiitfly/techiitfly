import type { Metadata } from "next";
import styles from "./chatbot.module.css";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { buildOpenGraph, buildTwitter } from "@/lib/metadata";

const title = "AI Chatbot for a Business Website | TechIITFly";
const description = "Need an AI chatbot for your business website? Start an early-access custom pilot for customer support, multilingual questions and business-data integrations.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/ai-chatbot-development" },
  openGraph: buildOpenGraph({ title, description, path: "/ai-chatbot-development" }),
  twitter: buildTwitter({ title, description }),
};

const guides = [
  ["The complete AI chatbot guide for business websites", "/ai-chatbot-guide"],
  ["How to add an AI chatbot to your business website", "/blog/add-ai-chatbot-to-business-website"],
  ["What an AI chatbot costs for a business website", "/blog/ai-chatbot-cost-for-business-website"],
  ["AI chatbots for small business websites", "/blog/ai-chatbot-for-small-business-website"],
  ["Custom AI chatbot vs off-the-shelf chatbot tool", "/blog/custom-ai-chatbot-vs-off-the-shelf"],
  ["AI chatbot for an ecommerce website", "/blog/ai-chatbot-for-ecommerce-website"],
  ["25 questions to test before buying an AI chatbot", "/blog/questions-to-test-ai-chatbot-before-buying"],
  ["ChatGPT, Custom GPT or a website RAG chatbot?", "/blog/chatgpt-for-customer-service-vs-rag-chatbot"],
  ["Connecting a chatbot to live business data", "/blog/connect-ai-chatbot-to-live-database"],
  ["Multilingual chatbot demo", "/blog/multilingual-ai-chatbot-without-translating"],
  ["What happens when a chatbot does not know?", "/blog/ai-hallucination-examples"],
];


type Faq = { q: string; a: string; link?: { href: string; text: string } };
const faqs: Faq[] = [
  { q: "How much does an AI chatbot for a business website cost?", a: "Chatbot pricing is scoped separately from website packages. Sources, integrations, evaluation, hosting and model usage affect the quote. We confirm one-time and ongoing costs before work begins. See", link: { href: "/blog/ai-chatbot-cost-for-business-website", text: "what drives AI chatbot cost" } },
  { q: "Is an AI chatbot worth it for a small business website?", a: "It can be, when visitors repeatedly ask the same questions that are already answered in your pages or documents. Start with one job, such as opening hours, services or booking questions, and measure it in a pilot. Read our guide to", link: { href: "/blog/ai-chatbot-for-small-business-website", text: "AI chatbots for small business websites" } },
  { q: "What can a website chatbot answer?", a: "Questions covered by the information you approve: services, policies, FAQs and documents. Live data such as stock or order status needs an agreed, read-only integration. Questions outside that scope should be passed to your team." },
  { q: "Will a chatbot replace my support team?", a: "No. A chatbot handles repeated, well-documented questions and hands everything else to a person. The goal is fewer repetitive enquiries, not removing human contact." },
  { q: "Can you work with a US, UK or European business?", a: "Yes, remotely. We agree communication hours, deliverables and review milestones with your team. We do not claim a local office in those markets." },
  { q: "Can it answer every question automatically?", a: "No. We define supported questions and how unanswered or sensitive enquiries reach a person. A pilot helps establish what is reliable for your particular information." },
  { q: "Can I try the approach?", a: "Yes. Availability and integration support are confirmed during scoping.", link: { href: "/contact", text: "Contact us about a demonstration using public or anonymised material" } },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.link ? `${f.a} ${f.link.text}.` : f.a },
  })),
};

export default function ChatbotDevelopmentPage() {
  return <>
    <Header />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    <main className={styles.content} style={{ padding: "150px 24px 80px", maxWidth: "960px", margin: "0 auto", lineHeight: 1.75 }}>
      <nav aria-label="Breadcrumb"><Link href="/">Home</Link> / AI chatbot development</nav>
      <p className="section-label" style={{ marginTop: "28px" }}>EARLY ACCESS · REMOTE ENGINEERING STUDIO</p>
      <h1 style={{ fontSize: "clamp(2.4rem, 6vw, 4rem)", lineHeight: 1.15 }}>A custom AI chatbot for your business website</h1>
      <p style={{ fontSize: "1.2rem", color: "var(--muted)" }}>Give website visitors a clearer way to find answers in your approved business information. TechIITFly is developing custom website chatbot workflows for customer support, with multilingual responses and scoped data connections evaluated for each pilot.</p>
      <p>We are an India-based team working remotely with businesses worldwide, including the US, UK and Europe. Tell us about your support questions, audience and existing tools so we can assess a suitable pilot.</p>
      <p><strong>Development status:</strong> This product is in development and early-access discussions are open. The build articles document experiments and demonstrations; features, integrations, deployment dates and support terms must be confirmed for each project.</p>
      <p><Link href="/contact" className={styles.cta}>Discuss an early-access pilot →</Link></p>

      <section id="demo" style={{ marginTop: "56px", scrollMarginTop: "100px" }}>
        <h2>Watch our multilingual chatbot demonstration</h2>
        <p>This recorded development demo shows the assistant handling multilingual questions. It is an example of the build, rather than a promise that every language or integration is ready for your project.</p>
        <video controls preload="none" playsInline aria-label="Recorded multilingual AI chatbot development demonstration" style={{ width: "100%", borderRadius: "12px", background: "#111" }}>
          <source src="/blog/ai-chatbot-day-4-demo.mp4" type="video/mp4" />
          Your browser does not support embedded video. <a href="/blog/ai-chatbot-day-4-demo.mp4">Open the demonstration video</a>.
        </video>
        <p>The video demonstrates a development build; it is not a client case study or a full accuracy benchmark. For a repeatable evaluation, use our <Link href="/blog/questions-to-test-ai-chatbot-before-buying">25-question AI chatbot checklist</Link>. You can also <Link href="/blog/multilingual-ai-chatbot-without-translating">read how the multilingual demo works</Link> or <Link href="/contact">request a demo with your own business questions</Link>.</p>
      </section>
      <section style={{ marginTop: "56px" }}>
        <h2>Use a custom AI chatbot for business website support</h2>
        <p>A website chatbot for customer support can help visitors find answers in approved service pages, policies and documents. A pilot should test what happens when information is missing or a person needs to take over. Our <Link href="/blog/questions-to-test-ai-chatbot-before-buying">buyer checklist</Link> helps teams prepare those checks.</p>
        <ul>
          <li><strong>Customer support:</strong> Help visitors locate published policies, service information and FAQs, with a clear route to your team when an answer is unavailable.</li>
          <li><strong>Ecommerce enquiries:</strong> A website chatbot for ecommerce can answer product and returns questions using approved content. Live stock requires an agreed integration. Explore our <Link href="/websites-for-ecommerce">ecommerce website</Link> work.</li>
          <li><strong>International enquiries:</strong> Evaluate multilingual responses against your actual content and customer questions before launch.</li>
          <li><strong>Business data:</strong> Assess whether document retrieval or a controlled, read-only database integration is appropriate for your use case.</li>
        </ul>
      </section>
      <section style={{ marginTop: "48px" }}>
        <h2>How we scope a pilot</h2>
        <ol>
          <li>Share your website, intended audience and examples of real customer questions. Start with public or anonymised sample data.</li>
          <li>Agree the supported sources, access boundaries, languages, human contact route and evaluation questions.</li>
          <li>Test correct answers, missing information and misleading questions before agreeing a release.</li>
          <li>Confirm delivery, hosting, model usage costs, maintenance and ownership in a written scope.</li>
        </ol>
        <p>There is no universal accuracy guarantee. Retrieval can help ground answers, but results still need testing, source review and ongoing monitoring. Compliance requirements and sensitive data handling need a separate project assessment.</p>
      </section>
      <section style={{ marginTop: "48px" }}>
        <h2>See the development work</h2>
        <p>Use our demonstrations and technical write-ups to evaluate the approach before discussing a project.</p>
        <ul>{guides.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
      </section>
      <section style={{ marginTop: "48px" }}>
        <h2>Questions before you start</h2>
        {faqs.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}{f.link && <> <Link href={f.link.href}>{f.link.text}</Link>.</>}</p>
          </div>
        ))}
      </section>
    </main>
    <Footer />
  </>;
}
