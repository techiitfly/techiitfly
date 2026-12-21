import type { Metadata } from "next";
import Link from "next/link";
import styles from "../ai-chatbot-development/chatbot.module.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SimulatorLoader from "./SimulatorLoader";
import { SITE, getWhatsAppUrl } from "@/content/site";
import { getPageDate } from "@/content/dates";
import { TRADING_SIM } from "@/content/tradingSimulator";
import { getOrganizationReference } from "@/lib/schema";
import { buildOpenGraph, buildTwitter } from "@/lib/metadata";

const path = TRADING_SIM.path;
const title = "Free Trading Simulator: Practice on Candlestick Charts";
const description =
  "Free trading simulator with candlestick charts, indicators and candle-by-candle replay. Practice stop-losses and position sizing with ₹10 lakh of virtual money. No sign-up.";
const shareTitle = "Free trading simulator: can you beat my score on the same chart?";

export const metadata: Metadata = {
  title: { absolute: `Free Trading Simulator (Paper Trading, No Sign-Up) | TechIITFly` },
  description,
  alternates: { canonical: path },
  openGraph: buildOpenGraph({ title: shareTitle, description, path, image: "/og/trading-simulator.png", alt: title }),
  twitter: buildTwitter({ title: shareTitle, description, image: "/og/trading-simulator.png" }),
};

const steps = [
  "Pick an instrument and a timeframe. The chart opens with 20 trading days of history.",
  "Press Play, or Next candle to move one candle at a time. You only see what has already happened.",
  "When you see a setup, enter a stop-loss (type it, or tap ⌖ and click the chart), an optional target, and the share of your account you are willing to lose. The simulator works out the quantity.",
  "Place the order. The stop-loss and target sit on the chart and close the trade for you if the price reaches them.",
  "After 40 days of candles, or whenever you press Finish, you get a report with your P&L, win rate and a discipline score.",
];

const rules = [
  "Market orders fill at the last price, which is the close of the latest 5-minute bar.",
  "Limit orders fill when a later bar reaches your price. If the bar opens past it, you get the opening price.",
  "Stop-loss and target are checked on every 5-minute bar after you enter, against its high and low. If one bar touches both, the stop-loss counts first.",
  "If the price gaps past your stop-loss overnight, the trade closes at the opening price, which can be worse than your stop. That happens with real money too.",
  "You hold one position at a time. Selling while long reduces the position; selling more than you hold turns it into a short.",
  "No leverage: the value of your position can't be more than your account equity.",
  `Every executed order costs a flat ₹${TRADING_SIM.chargePerOrder}, so you can see how charges add up when you trade a lot.`,
];

const faqs = [
  {
    q: "Is the trading simulator free?",
    a: "Yes. It is free to use, with no sign-up, no app to install and no email address needed. It runs in your browser on a phone or a computer.",
  },
  {
    q: "Is this real market data?",
    a: "No. The prices are simulated, so you can't know what happens next from memory or the news. Each chart has trends, sideways stretches, quiet and busy periods and overnight gaps, like a real market, but the numbers are made up. Real markets are messier, and a method that works here may not work with real money.",
  },
  {
    q: "Can I practice intraday trading?",
    a: "Yes. The data comes in 5-minute bars from 09:15 to 15:30 each trading day, and you can view it as 5-minute, 15-minute, 1-hour or daily candles. VWAP restarts every day, as it does on intraday charts.",
  },
  {
    q: "What is bar replay?",
    a: "Bar replay hides the right side of the chart and shows it one candle at a time. You decide to buy, sell or wait before the next candle appears, which is much closer to real trading than looking at an old chart where you already know the ending.",
  },
  {
    q: "How is the quantity worked out when I size by risk?",
    a: "The simulator divides the money you are willing to lose by the distance from your entry to your stop-loss. With ₹10,00,000 and 1% risk you can lose ₹10,000. If you buy the practice stock at 1,460 with a stop at 1,431, that is 29 per share, so the quantity is 344 shares.",
  },
  {
    q: "Can I trade options or futures here?",
    a: "No. You trade the price itself, long or short, without leverage. That keeps the focus on reading the chart, placing a stop-loss and sizing the trade.",
  },
  {
    q: "Can I challenge a friend?",
    a: "Yes. Every chart has a link. Send it from the report card or copy it, and your friend gets the same candles from the same starting point, so you can compare scores fairly.",
  },
  {
    q: "Do you save my trades?",
    a: "No. Everything stays in your browser tab and is gone when you close it. If you send us your report on WhatsApp, we only see what you send.",
  },
  {
    q: "Is this investment advice?",
    a: "No. It is a practice tool. Nothing on this page tells you what to buy or sell, and TechIITFly is not registered with SEBI as an investment adviser or research analyst.",
  },
];

export default function TradingSimulatorPage() {
  const pageDate = getPageDate(path);

  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Trading Simulator",
    alternateName: ["Paper trading simulator", "Stock market simulator", "Candlestick chart practice"],
    url: `${SITE.siteUrl}${path}`,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Any",
    description,
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    provider: getOrganizationReference(),
    dateModified: pageDate.iso,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.siteUrl },
      { "@type": "ListItem", position: 2, name: "Trading Simulator", item: `${SITE.siteUrl}${path}` },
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
      <main className={styles.content} style={{ padding: "140px 24px 80px", maxWidth: "1320px", margin: "0 auto", lineHeight: 1.75 }}>
        <nav aria-label="Breadcrumb">
          <Link href="/">Home</Link> / Trading simulator
        </nav>
        <p className="section-label" style={{ marginTop: "28px" }}>
          FREE TOOL · NO SIGN-UP · VIRTUAL MONEY
        </p>
        <h1 style={{ fontSize: "clamp(2.2rem, 5.5vw, 3.6rem)", lineHeight: 1.15 }}>Free trading simulator</h1>
        <p style={{ fontSize: "1.12rem", color: "var(--muted)", maxWidth: "800px" }}>
          Practice trading on a candlestick chart that plays one candle at a time. You get ₹10 lakh of virtual money, a stop-loss and target on every order, and a report at the end that scores how disciplined your trading was. Nothing to install, and it works on your phone.
        </p>

        <SimulatorLoader />
        <p style={{ fontSize: "0.8rem", color: "var(--muted)", margin: "6px 0 0" }}>
          Simulated prices for practice only. Not investment advice. Charts drawn with TradingView Lightweight Charts™, Copyright (c) 2025 TradingView, Inc.,{" "}
          <a href="https://www.tradingview.com/" target="_blank" rel="noopener noreferrer">
            tradingview.com
          </a>
          .
        </p>

        <div style={{ maxWidth: "820px" }}>
          <section style={{ marginTop: "56px" }}>
            <h2>How to use the trading simulator</h2>
            <ol>
              {steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <p>
              On a computer, Space plays or pauses and the right arrow key shows the next candle. The Line and Trend buttons let you mark support, resistance and trend lines; they stay on the chart when you change the timeframe.
            </p>
          </section>

          <section style={{ marginTop: "48px" }}>
            <h2>What you can practice</h2>
            <ul>
              <li>
                <strong>Reading a chart without knowing the ending.</strong> Old charts are easy because you can see what happened next. Here you have to decide first.
              </li>
              <li>
                <strong>Putting a stop-loss on every trade.</strong> Most beginners lose money because one bad trade wipes out ten good ones. The trade history shows which trades had a stop and which didn&rsquo;t.
              </li>
              <li>
                <strong>Position sizing.</strong> Decide how much of your account you can lose on one trade, usually 1 to 2%, and let the simulator work out the quantity from your stop-loss.
              </li>
              <li>
                <strong>Reward against risk.</strong> The order ticket shows the reward-to-risk ratio before you place the order. A target twice as far as your stop means you can be wrong more often than right and still come out ahead.
              </li>
              <li>
                <strong>Indicators.</strong> Switch on EMA 20 and 50, VWAP, Bollinger Bands, RSI and volume, and see how they behave candle by candle instead of in hindsight.
              </li>
            </ul>
          </section>

          <section style={{ marginTop: "48px" }}>
            <h2>Why the prices are simulated</h2>
            <p>
              If you practice on real past data, you often already know what happened: the crash, the rally, the budget day. Simulated prices take that away. Each chart is 60 trading days of fresh data: 20 days of history to read, then 40 days to trade. The price moves in trends and sideways ranges, has quiet and busy stretches, and sometimes gaps overnight.
            </p>
            <p>
              The honest limit: real markets are messier than any simulation, and they react to news. Use this to build habits, like always having a stop-loss, not to prove that a strategy will make money.
            </p>
          </section>

          <section style={{ marginTop: "48px" }}>
            <h2>Simulator rules</h2>
            <ul>
              {rules.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </section>

          <section style={{ marginTop: "48px" }}>
            <h2>The discipline score</h2>
            <p>
              Profit on one chart is mostly luck. The discipline score looks at how you traded instead, out of 100, once you have at least 3 closed trades:
            </p>
            <ul>
              <li>40 points for using a stop-loss on every trade;</li>
              <li>30 points for risking 2% of your account or less per trade;</li>
              <li>30 points when your average win is at least 1.5 times your average loss.</li>
            </ul>
            <p>A student who loses a little money with a score of 90 is learning more than one who got lucky with a score of 20.</p>
          </section>

          <section style={{ marginTop: "48px" }}>
            <h2>Run a trading academy?</h2>
            <p>
              We build websites for coaching institutes and online academies. We can put a trading simulator like this on your own site, with your logo, your colors and a sign-up form. Students practice for free, share their score with friends, and the report card sends them to your WhatsApp or your course page. It gives visitors a reason to come back to your site, not just read about your course.
            </p>
            <p style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" }}>
              <a
                href={getWhatsAppUrl(TRADING_SIM.academyWhatsAppMessage)}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "inline-block", padding: "12px 20px", borderRadius: "10px", background: "var(--accent)", color: "var(--primary-btn-text)", fontWeight: 600, textDecoration: "none" }}
              >
                Ask about a simulator for your academy
              </a>
              <Link href="/websites-for-coaching-classes">Websites for coaching classes</Link>
            </p>
          </section>

          <section style={{ marginTop: "48px" }}>
            <h2>Trading simulator FAQ</h2>
            {faqs.map((f) => (
              <div key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </section>

          <section style={{ marginTop: "48px" }}>
            <h2>Important</h2>
            <p style={{ color: "var(--muted)" }}>
              This is a practice tool for learning. Prices are simulated, not real market data. Nothing on this page is investment advice or a recommendation to buy or sell any security. TechIITFly is not registered with SEBI as an investment adviser or research analyst. Trading with real money can lose you money, including more than you expect when prices gap.
            </p>
            <p style={{ color: "var(--muted)" }}>Updated {pageDate.display}.</p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
