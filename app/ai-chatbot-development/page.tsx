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
  ["How to add an AI chatbot to your business website", "/blog/add-ai-chatbot-to-business-website"],
  ["What an AI chatbot costs for a business website", "/blog/ai-chatbot-cost-for-business-website"],
  ["25 questions to test before buying an AI chatbot", "/blog/questions-to-test-ai-chatbot-before-buying"],
  ["ChatGPT, Custom GPT or a website RAG chatbot?", "/blog/chatgpt-for-customer-service-vs-rag-chatbot"],
  ["Connecting a chatbot to live business data", "/blog/connect-ai-chatbot-to-live-database"],
  ["Multilingual chatbot demo", "/blog/multilingual-ai-chatbot-without-translating"],
  ["What happens when a chatbot does not know?", "/blog/ai-hallucination-examples"],
];

export default function ChatbotDevelopmentPage() {
  return <>
    <Header />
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
        <h3>How much does a custom chatbot cost?</h3>
        <p>Chatbot pricing is scoped separately from website packages. Sources, integrations, evaluation, hosting and model usage affect the quote. We confirm one-time and ongoing costs before work begins. See <Link href="/blog/ai-chatbot-cost-for-business-website">what drives AI chatbot cost</Link>.</p>
        <h3>Can you work with a US, UK or European business?</h3>
        <p>Yes, remotely. We agree communication hours, deliverables and review milestones with your team. We do not claim a local office in those markets.</p>
        <h3>Can it answer every question automatically?</h3>
        <p>No. We define supported questions and how unanswered or sensitive enquiries reach a person. A pilot helps establish what is reliable for your particular information.</p>
        <h3>Can I try the approach?</h3>
        <p><Link href="/contact">Contact us about a demonstration</Link> using public or anonymised material. Availability and integration support are confirmed during scoping.</p>
      </section>
    </main>
    <Footer />
  </>;
}
