import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { SITE } from "@/content/site";
import { buildOpenGraph, buildTwitter } from "@/lib/metadata";

const META_DESCRIPTION =
  "Plain-language privacy policy for techiitfly covering enquiries, AI chat and voice widgets, live client database integrations, Mathsy Meet, payments, and analytics.";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: META_DESCRIPTION,
  alternates: {
    canonical: "/privacy",
  },
  openGraph: buildOpenGraph({
    title: "Privacy Policy | techiitfly",
    description: META_DESCRIPTION,
    path: "/privacy",
    image: "/og/legal.png",
    alt: "techiitfly Privacy Policy",
  }),
  twitter: buildTwitter({
    title: "Privacy Policy | techiitfly",
    description: META_DESCRIPTION,
    image: "/og/legal.png",
  }),
};

const CARD_STYLE: CSSProperties = {
  background: "var(--surface)",
  border: "1px solid var(--border)",
  borderRadius: "var(--radius-lg)",
  padding: "28px 28px",
};

const HEADING_STYLE: CSSProperties = {
  fontFamily: "var(--font-geist-sans)",
  fontSize: "1.25rem",
  fontWeight: 700,
  color: "var(--text)",
  marginBottom: "12px",
};

const LIST_STYLE: CSSProperties = {
  color: "var(--muted)",
  paddingLeft: "20px",
  margin: 0,
  display: "flex",
  flexDirection: "column",
  gap: "8px",
};

const LINK_STYLE: CSSProperties = {
  color: "var(--accent)",
  textDecoration: "underline",
};

const CODE_STYLE: CSSProperties = {
  fontFamily: "var(--font-geist-mono)",
  fontSize: "0.86em",
  color: "var(--text)",
  background: "var(--surface-2)",
  border: "1px solid var(--border)",
  padding: "1px 6px",
  borderRadius: "5px",
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main
        style={{
          minHeight: "100vh",
          paddingTop: "90px",
          paddingBottom: "80px",
          background: "var(--bg)",
          color: "var(--text)",
        }}
      >
        <div style={{ maxWidth: "820px", margin: "0 auto", padding: "0 24px" }}>
          <div style={{ marginBottom: "24px" }}>
            <Link
              href="/"
              style={{
                fontFamily: "var(--font-geist-mono)",
                fontSize: "0.82rem",
                color: "var(--muted)",
                textDecoration: "none",
              }}
            >
              ← Back to Overview
            </Link>
          </div>

          <span className="section-label">TRANSPARENCY &amp; DATA PROTECTION</span>
          <h1
            style={{
              fontFamily: "var(--font-instrument-serif)",
              fontSize: "clamp(2.4rem, 5vw, 3.8rem)",
              fontWeight: 400,
              color: "var(--text)",
              marginTop: "8px",
              marginBottom: "16px",
            }}
          >
            Privacy Policy
          </h1>
          <p
            style={{
              fontFamily: "var(--font-geist-mono)",
              fontSize: "0.85rem",
              color: "var(--muted)",
              marginBottom: "40px",
            }}
          >
            Last updated: December 2026 · Covers websites, AI chat &amp; voice, platforms, and Mathsy Meet
          </p>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "28px",
              fontFamily: "var(--font-geist-sans)",
              fontSize: "1rem",
              lineHeight: 1.7,
              color: "var(--text)",
            }}
          >
            <section style={CARD_STYLE}>
              <h2 style={HEADING_STYLE}>1. Who We Are &amp; Scope</h2>
              <p style={{ color: "var(--muted)", margin: "0 0 12px" }}>
                techiitfly is a software, web, and AI engineering studio based in Pune, Maharashtra, India,
                co-founded by Yashpal Baldaniya, Rahul Singh Kotiyal, and Aditya Chavhan. We design and
                build business websites, mobile apps, AI chatbots and AI-powered platforms, SEO/AI search
                setups, and our live online classroom product,{" "}
                <Link href="/mathsy-meet" style={LINK_STYLE}>
                  Mathsy Meet
                </Link>
                .
              </p>
              <p style={{ color: "var(--muted)", margin: 0 }}>
                This policy explains how we handle data across{" "}
                <strong style={{ color: "var(--text)" }}>techiitfly.com</strong>, project enquiries, our
                website AI chat &amp; voice widget, client software projects, and billing. Reach us anytime at{" "}
                <a href={`mailto:${SITE.contactEmail}`} style={LINK_STYLE}>
                  {SITE.contactEmail}
                </a>{" "}
                or via phone/WhatsApp at{" "}
                <a href={`tel:${SITE.phoneRaw}`} style={LINK_STYLE}>
                  {SITE.phone}
                </a>
                .
              </p>
            </section>

            <section style={CARD_STYLE}>
              <h2 style={HEADING_STYLE}>2. Information We Collect &amp; Browser Storage</h2>
              <p style={{ color: "var(--muted)", marginBottom: "14px" }}>
                Public visitors do not need to create an account to browse{" "}
                <strong style={{ color: "var(--text)" }}>techiitfly.com</strong>. We collect information you
                actively send us as well as limited technical data needed to operate our tools and widgets:
              </p>
              <ul style={LIST_STYLE}>
                <li>
                  <strong style={{ color: "var(--text)" }}>WhatsApp &amp; Phone Enquiries:</strong> When you
                  message or call our business number, we receive your phone number, caller ID, and message
                  contents to reply and prepare quotes.
                </li>
                <li>
                  <strong style={{ color: "var(--text)" }}>Email &amp; Contact Form Submissions:</strong> When
                  you email{" "}
                  <a href={`mailto:${SITE.contactEmail}`} style={LINK_STYLE}>
                    {SITE.contactEmail}
                  </a>{" "}
                  or submit our website contact form (routed via Web3Forms when enabled), we collect your
                  name, email address, phone number (optional), project category, and message.
                </li>
                <li>
                  <strong style={{ color: "var(--text)" }}>Site X-Ray Speed &amp; SEO Checks:</strong> When
                  you run a benchmark on{" "}
                  <Link href="/xray" style={LINK_STYLE}>
                    Site X-Ray
                  </Link>
                  , the website domains you enter are sent directly from your browser to Google&apos;s
                  PageSpeed Insights API, and recent audit results are cached temporarily in browser{" "}
                  <code style={CODE_STYLE}>sessionStorage</code>.
                </li>
                <li>
                  <strong style={{ color: "var(--text)" }}>Local Browser Storage:</strong> Our site uses{" "}
                  <code style={CODE_STYLE}>localStorage</code> and{" "}
                  <code style={CODE_STYLE}>sessionStorage</code> for functional state such as dark/light{" "}
                  <code style={CODE_STYLE}>theme</code> preference, UTM campaign attribution (
                  <code style={CODE_STYLE}>techiitfly_utm_source</code>), checkout consent timestamps (
                  <code style={CODE_STYLE}>techiitfly_terms_consent</code>), widget greeting dismissal, and
                  your recent chat widget messages.
                </li>
              </ul>
            </section>

            <section style={CARD_STYLE}>
              <h2 style={HEADING_STYLE}>3. AI Chat &amp; Real-Time Voice Assistant (Website Widget)</h2>
              <p style={{ color: "var(--muted)", marginBottom: "14px" }}>
                Our website includes an interactive AI text and voice assistant (<strong style={{ color: "var(--text)" }}>ChatWidget</strong>).
                When you open and interact with the assistant:
              </p>
              <ul style={LIST_STYLE}>
                <li>
                  <strong style={{ color: "var(--text)" }}>Chat Transcripts &amp; Feedback:</strong> Typed and
                  spoken questions, bot replies, detected language, interaction mode (
                  <code style={CODE_STYLE}>text</code>, <code style={CODE_STYLE}>voice</code>, or{" "}
                  <code style={CODE_STYLE}>live</code>), and optional thumbs-up / thumbs-down ratings are
                  stored on our backend database under a randomly generated{" "}
                  <code style={CODE_STYLE}>session_id</code> so follow-up questions work and weak answers
                  can be improved.
                </li>
                <li>
                  <strong style={{ color: "var(--text)" }}>Optional Microphone &amp; Voice Audio:</strong> Your
                  microphone is never accessed unless you click the mic button and grant browser permission.
                  During a voice session, audio is streamed over encrypted WebSockets or uploaded solely to
                  transcribe your speech, run live voice responses, and generate spoken audio via AI providers
                  (such as Google Gemini Live / Gemini API, or ElevenLabs where enabled).
                </li>
                <li>
                  <strong style={{ color: "var(--text)" }}>Rate Limiting &amp; Local Persistence:</strong> Your
                  IP address is checked transiently in memory/Redis for abuse and rate limiting, and up to
                  60 recent widget messages are saved in your browser&apos;s{" "}
                  <code style={CODE_STYLE}>localStorage</code> so conversations survive page navigation until
                  you reset the chat.
                </li>
                <li>
                  <strong style={{ color: "var(--text)" }}>Please Avoid Sensitive Inputs:</strong> Do not enter
                  passwords, payment card numbers, OTPs, government IDs, or private medical or financial
                  records into the public website chat or voice assistant.
                </li>
              </ul>
            </section>

            <section style={CARD_STYLE}>
              <h2 style={HEADING_STYLE}>4. Client Websites, AI Chatbots &amp; Live Database Integrations</h2>
              <p style={{ color: "var(--muted)", marginBottom: "14px" }}>
                When we build websites, mobile apps, or custom AI chatbots and platforms for business clients,
                we act as a <strong style={{ color: "var(--text)" }}>service provider / Data Processor</strong>{" "}
                handling business data strictly under the client&apos;s instructions:
              </p>
              <ul style={LIST_STYLE}>
                <li>
                  <strong style={{ color: "var(--text)" }}>Connected Knowledge Sources:</strong> Client-uploaded
                  documents, crawled public web pages, Google Drive / Google Sheets OAuth tokens, and API
                  keys are stored solely to power that client&apos;s workspace and chatbot.
                </li>
                <li>
                  <strong style={{ color: "var(--text)" }}>Live Client Databases (Read-Only):</strong> When a
                  client connects PostgreSQL, MySQL, SQL Server, or MongoDB to our AI platform, connection
                  URIs and OAuth refresh tokens are encrypted at rest (AES-256-GCM). Live queries execute
                  under read-only transaction and AST-validated query restrictions, and database results are
                  processed only as needed to answer that visitor&apos;s question or refresh explicitly
                  configured synced columns.
                </li>
                <li>
                  <strong style={{ color: "var(--text)" }}>AI Model Processing:</strong> Client-selected AI
                  providers (such as Google Gemini, OpenAI, Anthropic, or ElevenLabs) receive the relevant
                  retrieved context and user question to generate answers, using API-tier non-training endpoints
                  where supported by the client&apos;s provider account.
                </li>
                <li>
                  <strong style={{ color: "var(--text)" }}>Client Responsibility:</strong> Businesses deploying
                  a website, app, or techiitfly chatbot widget remain the Data Controller for their own
                  visitors and customers and are responsible for maintaining their own privacy notice,
                  cookie banner, and regional compliance (including DPDP Act, GDPR, or HIPAA/healthcare rules
                  where applicable).
                </li>
              </ul>
            </section>

            <section style={CARD_STYLE}>
              <h2 style={HEADING_STYLE}>5. Mathsy Meet</h2>
              <p style={{ color: "var(--muted)", margin: 0 }}>
                <Link href="/mathsy-meet" style={LINK_STYLE}>
                  Mathsy Meet
                </Link>{" "}
                is our dedicated live online classroom software hosted at{" "}
                <strong style={{ color: "var(--text)" }}>classroom-meet.vercel.app</strong>. Live audio and
                video streams between tutors and students use standard encrypted WebRTC transport in transit.
                Account billing, student attendance, uploaded teaching PDFs, whiteboard sessions, and any
                institutional data inside Mathsy Meet are governed by the applicable tutor or academy
                subscription agreement and in-app product terms.
              </p>
            </section>

            <section style={CARD_STYLE}>
              <h2 style={HEADING_STYLE}>6. Online Payments &amp; Razorpay Processing</h2>
              <p style={{ color: "var(--muted)", margin: "0 0 10px" }}>
                Online package advances and custom quote payments are processed by Razorpay. We receive only
                payment confirmation details (such as your name, email address, phone number, quote reference,
                amount, and transaction ID).
              </p>
              <p style={{ color: "var(--muted)", margin: 0 }}>
                All sensitive financial credentials (credit/debit card numbers, CVVs, UPI handles/PINs, and
                net-banking passwords) are handled directly on Razorpay&apos;s PCI-DSS compliant checkout
                infrastructure. techiitfly never sees or stores your payment card or bank credentials.
              </p>
            </section>

            <section style={CARD_STYLE}>
              <h2 style={HEADING_STYLE}>7. Analytics &amp; Advertising Cookies</h2>
              <p style={{ color: "var(--muted)", marginBottom: "12px" }}>
                To understand how visitors use <strong style={{ color: "var(--text)" }}>techiitfly.com</strong>{" "}
                and measure campaign effectiveness, we load analytics and conversion scripts from Google
                (Google Analytics 4, Measurement ID <code style={CODE_STYLE}>G-PM3XQN4Z4Z</code>, and Google
                Ads where enabled) and Meta (Meta Pixel where enabled).
              </p>
              <p style={{ color: "var(--muted)", margin: 0 }}>
                These tools use cookies or pseudonymous identifiers to record page views, UTM referral
                sources, checkout starts, and button clicks (such as WhatsApp, call, consultation, or Terms
                acceptance events). They do not capture passwords or payment card data. You can block, clear,
                or disable cookies, browser storage, and microphone permissions anytime through your browser
                settings or Google&apos;s Analytics opt-out tools.
              </p>
            </section>

            <section style={CARD_STYLE}>
              <h2 style={HEADING_STYLE}>8. Third-Party Service Providers &amp; No Sale of Data</h2>
              <p style={{ color: "var(--muted)", marginBottom: "12px" }}>
                We do not sell, rent, license, or trade your personal information, contact lists, chat
                transcripts, or client project scopes to third-party data brokers or list aggregators. Ever.
              </p>
              <p style={{ color: "var(--muted)", marginBottom: "10px" }}>
                We share data only with essential infrastructure and service providers needed to operate the
                site and deliver your requested services:
              </p>
              <ul style={LIST_STYLE}>
                <li>
                  <strong style={{ color: "var(--text)" }}>Hosting &amp; Infrastructure:</strong> Vercel (static
                  website hosting &amp; access logs) and managed cloud/tunnel infrastructure powering our AI
                  widget backend.
                </li>
                <li>
                  <strong style={{ color: "var(--text)" }}>Payments &amp; Communications:</strong> Razorpay
                  (payments), WhatsApp / Meta (when you message us on WhatsApp or when Meta Pixel is active),
                  and Web3Forms (contact form email forwarding when enabled).
                </li>
                <li>
                  <strong style={{ color: "var(--text)" }}>Google &amp; AI Services:</strong> Google Analytics,
                  Google Ads, Google PageSpeed Insights API (for Site X-Ray), Google Gemini / Gemini Live
                  (and OpenAI, Anthropic, or ElevenLabs when configured for client AI widgets).
                </li>
              </ul>
            </section>

            <section style={CARD_STYLE}>
              <h2 style={HEADING_STYLE}>9. Security, Data Retention &amp; Children&apos;s Privacy</h2>
              <ul style={LIST_STYLE}>
                <li>
                  <strong style={{ color: "var(--text)" }}>Security Controls:</strong> Website traffic and
                  widget connections use HTTPS/TLS encryption in transit. Stored API keys, Google OAuth
                  refresh tokens, and external client database connection strings are encrypted at rest
                  (AES-256-GCM) with access restricted to authorized founding engineers. No internet
                  transmission is 100% immune to risk, so avoid sending plain-text passwords over email or
                  public chat.
                </li>
                <li>
                  <strong style={{ color: "var(--text)" }}>Retention Periods:</strong> Project enquiry
                  messages and public chat widget logs are retained only as long as reasonably needed for
                  follow-ups, support, and service quality improvement, or until you request deletion. Client
                  deliverables and temporary project access are archived or cleared after handover on written
                  request. Invoices, payment confirmations, and GST/accounting records are retained as
                  required by Indian tax and commercial laws.
                </li>
                <li>
                  <strong style={{ color: "var(--text)" }}>Children&apos;s Privacy:</strong> Our commercial
                  web, app, and AI services are intended for adults (18+) and business representatives. We do
                  not knowingly collect personal information directly from children under 13 (or under 16 in
                  the EEA/UK) on techiitfly.com without verifiable parental or institutional authorization.
                </li>
              </ul>
            </section>

            <section style={CARD_STYLE}>
              <h2 style={HEADING_STYLE}>10. International Transfers &amp; Your Privacy Rights</h2>
              <p style={{ color: "var(--muted)", marginBottom: "14px" }}>
                Because we serve clients globally (including India, the United States, the United Kingdom, and
                Europe), information may be processed in India or on cloud servers operated by our
                subprocessors in the United States and other jurisdictions with appropriate contractual and
                technical safeguards.
              </p>
              <p style={{ color: "var(--muted)", marginBottom: "14px" }}>
                Depending on where you live—including under India&apos;s Digital Personal Data Protection
                Act, 2023 (DPDP Act), the EU/UK GDPR, or applicable US state privacy laws—you may request:
              </p>
              <ul style={{ ...LIST_STYLE, marginBottom: "16px" }}>
                <li>Confirmation and access to personal data or chat/communication records we hold about you;</li>
                <li>Correction of inaccurate or outdated contact details;</li>
                <li>Deletion / erasure of your enquiry history, client credentials, or widget logs (where not required by law for tax/invoicing);</li>
                <li>Withdrawal of consent for optional voice capture, marketing cookies, or follow-up outreach, as well as the right to contact your local data protection authority if an issue remains unresolved.</li>
              </ul>
              <p style={{ color: "var(--muted)", margin: 0 }}>
                For all privacy inquiries, grievance redressal, or deletion requests, please contact Aditya
                Chavhan and the founding team at:
                <br />
                <strong style={{ color: "var(--text)" }}>Email: </strong>
                <a
                  href={`mailto:${SITE.contactEmail}?subject=${encodeURIComponent("Data Privacy Request")}`}
                  style={LINK_STYLE}
                >
                  {SITE.contactEmail}
                </a>{" "}
                · <strong style={{ color: "var(--text)" }}>Phone / WhatsApp: </strong>
                <a href={`tel:${SITE.phoneRaw}`} style={LINK_STYLE}>
                  {SITE.phone}
                </a>
                <br />
                <span style={{ fontSize: "0.9rem" }}>
                  See also our{" "}
                  <Link href="/terms" style={LINK_STYLE}>
                    Terms &amp; Conditions
                  </Link>
                  ,{" "}
                  <Link href="/refund-policy" style={LINK_STYLE}>
                    Refund Policy
                  </Link>
                  , and{" "}
                  <Link href="/delivery-policy" style={LINK_STYLE}>
                    Delivery Policy
                  </Link>
                  .
                </span>
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
