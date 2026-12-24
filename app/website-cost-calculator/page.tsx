import type { Metadata } from "next";
import Link from "next/link";
import styles from "../ai-chatbot-development/chatbot.module.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Calculator from "./Calculator";
import { SITE } from "@/content/site";
import { WEB_PLANS, ADDON_PRICES } from "@/content/pricing";

const usd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
import { getPageDate } from "@/content/dates";
import { getOrganizationReference } from "@/lib/schema";
import { buildOpenGraph, buildTwitter } from "@/lib/metadata";

const path = "/website-cost-calculator";
const title = "Website Cost Calculator: Free Web Design Price Estimator";
const description =
  "Free website cost calculator for small businesses. Pick pages, design and features for an instant web design price estimate, new site or redesign. No sign-up.";

export const metadata: Metadata = {
  title: { absolute: `${title} | TechIITFly` },
  description,
  alternates: { canonical: path },
  openGraph: buildOpenGraph({ title: `${title} | TechIITFly`, description, path, image: "/og/pricing.png", alt: title }),
  twitter: buildTwitter({ title: `${title} | TechIITFly`, description, image: "/og/pricing.png" }),
};

const [starter, business, premium] = WEB_PLANS;

const examples = [
  { site: "5-page website, template design", plan: starter.name, total: starter.priceAmount },
  { site: "5-page website with domain and hosting for a year", plan: starter.name, total: starter.priceAmount + ADDON_PRICES.domainHosting },
  { site: "8-page website, template design", plan: starter.name, total: starter.priceAmount + 3 * ADDON_PRICES.extraPage },
  { site: "10-page website, custom design and admin panel", plan: business.name, total: business.priceAmount },
  { site: "15-page website, custom design and admin panel", plan: business.name, total: business.priceAmount + 5 * ADDON_PRICES.extraPage },
  { site: "Online store with payments, up to 15 pages", plan: premium.name, total: premium.priceAmount },
];

const runningFirstYear = ADDON_PRICES.domainHosting + ADDON_PRICES.emailPerMailboxYear;

const faqs = [
  {
    q: "Is this website cost calculator free?",
    a: "Yes. It is free to use, with no sign-up and no email address needed. The estimate updates on the page as you change the options.",
  },
  {
    q: "How much does a small business website cost in 2027?",
    a: `With our fixed packages, a Starter website of up to 5 pages costs from ${starter.price}, a Business website with custom design and an admin panel from ${business.price}, and a Premium website with an online store, payments or bookings from ${premium.price}. Extras such as content writing, a logo, hosting and email are added separately.`,
  },
  {
    q: "How accurate is this website cost calculator?",
    a: "It uses our published prices, so it is a realistic starting estimate. Your final price is confirmed in a fixed written quote after a free call, once we understand your content, features and deadlines.",
  },
  {
    q: "Are there any monthly costs after launch?",
    a: `Domain and hosting cost ${"$" + ADDON_PRICES.domainHosting} for the first year and business email ${"$" + ADDON_PRICES.emailPerMailboxYear} per mailbox per year. A maintenance plan is optional at ${"$" + ADDON_PRICES.maintenancePerMonth} per month.`,
  },
  {
    q: "What if I need more pages than the package includes?",
    a: `Extra pages cost ${"$" + ADDON_PRICES.extraPage} each. For larger sites, the calculator suggests the next package when that makes more sense.`,
  },
  {
    q: "How much does a website redesign or rebuild cost?",
    a: `A redesign or rebuild is priced like a new build, because the pages, design and code are made again. A small redesign of up to 5 pages starts from ${starter.price}, and a larger custom redesign from ${business.price}. If we can reuse your existing text and photos, you can skip the content writing extras in the calculator.`,
  },
  {
    q: "Is it a web design calculator or a web development cost calculator?",
    a: "Both. Our packages include the design and the development, so the estimate is for a finished website that is live, not for design files alone.",
  },
  {
    q: "Is a website cost estimator the same as a quote?",
    a: "No. An estimator gives you a realistic budget range in a minute. A quote is fixed in writing after a short call, once the pages, features and content are agreed. Our calculator uses the same prices we quote from, so the two are usually close.",
  },
  {
    q: "How much should a website cost per month?",
    a: `After the one-time build, domain and hosting (${"$" + ADDON_PRICES.domainHosting} for the first year) and one business mailbox (${"$" + ADDON_PRICES.emailPerMailboxYear} per year) come to about ${usd(runningFirstYear / 12)} per month. A maintenance plan is optional at ${"$" + ADDON_PRICES.maintenancePerMonth} per month.`,
  },
  {
    q: "Can I use it as an ecommerce website cost calculator?",
    a: `Yes. Tick "Online store, payments or bookings" and the estimate moves to the Premium package, from ${premium.price}. Extra pages and extras such as content writing are added on top, so you see the full one-time price for an online store.`,
  },
  {
    q: "Does the estimate include an AI chatbot?",
    a: "No. AI chatbots are scoped and priced per project, because the cost depends on your content, integrations and languages. See our AI chatbot development page for details.",
  },
  {
    q: "How much does a 5-page website cost?",
    a: "A 5-page website fits our Starter package, from $499, usually delivered in about 7 days. If you want a custom design or an admin panel to edit the content yourself, it moves to Business, from $999. Choose 5 pages in the calculator to see an estimate with your features.",
  },
  {
    q: "How much does a landing page cost?",
    a: "A single landing page sits inside our Starter package, from $499, because it still needs a design, a working contact form, mobile checks and fast loading. Choose 1 page in the calculator to see the estimate with the features you need.",
  },
  {
    q: "How much does it cost to have a website built for you?",
    a: "For a small business, having a website designed and built for you costs from $499 at TechIITFly for up to 5 pages. The final price depends on the number of pages, whether you need a custom design, and features such as a store, bookings or payments. After launch, plan for yearly domain and hosting costs too.",
  },
  {
    q: "How can I estimate what an existing website cost to build?",
    a: "Count the pages in its menu and footer, note whether the design looks custom or like a template, and check for features such as an online store, bookings or payments. Enter those choices in the calculator above for a ballpark at our prices. Other studios price differently, so treat the result as a guide to what a similar site would cost, not the exact amount the owner paid.",
  },
  {
    q: "How long does it take to build a website?",
    a: `It depends on the package and on how quickly your text and photos are ready. Starter websites are ${starter.timeline.toLowerCase()} within the agreed scope. Business websites are an estimated ${business.timeline.replace(/^Live in /, "")} and Premium websites with a store, bookings or payments an estimated ${premium.timeline.replace(/^Live in /, "")}. Waiting for content is the most common cause of delay.`,
  },
  {
    q: "How much should a website cost per year?",
    a: `After the one-time build, the yearly running costs are domain and hosting (${"$" + ADDON_PRICES.domainHosting} for the first year) and business email (${"$" + ADDON_PRICES.emailPerMailboxYear} per mailbox per year), which is ${usd(runningFirstYear)} for the first year. An optional maintenance plan adds ${usd(ADDON_PRICES.maintenancePerMonth * 12)} a year (${"$" + ADDON_PRICES.maintenancePerMonth} per month).`,
  },
  {
    q: "Is there a website price list?",
    a: "Yes. Starter is from $499 (up to 5 pages, about 7 days), Business is from $999 (up to 10 pages, custom design and an admin panel) and Premium is from $1,999 (a store, bookings or payments). Our pricing page lists what each package includes, and you get a fixed written quote after a free call.",
  },
];

export default function WebsiteCostCalculatorPage() {
  const pageDate = getPageDate(path);

  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Website Cost Calculator",
    alternateName: ["Website price calculator", "Web design cost calculator", "Website design cost calculator", "Website cost estimator", "Web development cost calculator"],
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
      { "@type": "ListItem", position: 2, name: "Pricing", item: `${SITE.siteUrl}/pricing` },
      { "@type": "ListItem", position: 3, name: "Website Cost Calculator", item: `${SITE.siteUrl}${path}` },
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Header />
      <main className={styles.content} style={{ padding: "150px 24px 80px", maxWidth: "1100px", margin: "0 auto", lineHeight: 1.75 }}>
        <nav aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/pricing">Pricing</Link> / Website cost calculator</nav>
        <p className="section-label" style={{ marginTop: "28px" }}>FREE TOOL · PRICES IN USD</p>
        <h1 style={{ fontSize: "clamp(2.4rem, 6vw, 4rem)", lineHeight: 1.15 }}>Website cost calculator</h1>
        <p style={{ fontSize: "1.15rem", color: "var(--muted)", maxWidth: "760px" }}>
          Pick how many pages you need, the design and features, and any extras. You will see an instant estimate based on our real, fixed prices, not a vague range. It works as a website design cost calculator for a new site, as a web development cost calculator for features such as a store or bookings, and as a price estimator for a redesign or rebuild. Free, with no sign-up. Updated {pageDate.display}.
        </p>

        <Calculator />

        <div style={{ maxWidth: "820px" }}>
          <section style={{ marginTop: "56px" }}>
            <h2>How to use the website price calculator</h2>
            <ol>
              <li><strong>Choose the project:</strong> a new website, or a redesign or rebuild of the one you have.</li>
              <li><strong>Set the pages and features:</strong> move the slider to the number of pages, then tick custom design, an admin panel, or a store with payments or bookings if you need them.</li>
              <li><strong>Add extras:</strong> content writing, a logo, domain and hosting, business email or faster delivery. The estimate and the line-by-line breakdown update at once.</li>
            </ol>
          </section>

          <section style={{ marginTop: "48px" }}>
            <h2>Example website prices</h2>
            <p>These examples use the same prices as the calculator. They are one-time build prices in USD.</p>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "12px" }}>
                <thead>
                  <tr>
                    <th scope="col" style={{ textAlign: "left", padding: "10px 12px", borderBottom: "1px solid var(--border)" }}>Website</th>
                    <th scope="col" style={{ textAlign: "left", padding: "10px 12px", borderBottom: "1px solid var(--border)" }}>Package</th>
                    <th scope="col" style={{ textAlign: "right", padding: "10px 12px", borderBottom: "1px solid var(--border)" }}>Estimate</th>
                  </tr>
                </thead>
                <tbody>
                  {examples.map((e) => (
                    <tr key={e.site}>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid var(--border)" }}>{e.site}</td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid var(--border)" }}>{e.plan}</td>
                      <td style={{ padding: "10px 12px", borderBottom: "1px solid var(--border)", textAlign: "right", whiteSpace: "nowrap" }}>from {usd(e.total)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section style={{ marginTop: "48px" }}>
            <h2>How the website cost estimator works: our web design price list</h2>
            <ul>
              <li><strong>Starter, from {starter.price}:</strong> up to 5 pages, template-based design. {starter.timeline} (7-day guarantee within the agreed scope).</li>
              <li><strong>Business, from {business.price}:</strong> up to 10 pages, custom design and an admin panel. {business.timeline} (estimate).</li>
              <li><strong>Premium, from {premium.price}:</strong> 15+ pages or an online store, with payments or bookings. {premium.timeline} (estimate).</li>
              <li><strong>Extra pages:</strong> ${ADDON_PRICES.extraPage} each beyond what the package includes.</li>
              <li><strong>Content writing:</strong> ${ADDON_PRICES.contentHomePage} for the home page and ${ADDON_PRICES.contentStandardPage} for each other page.</li>
              <li><strong>Other extras:</strong> logo ${ADDON_PRICES.logo}, domain + hosting ${ADDON_PRICES.domainHosting} for the first year, business email ${ADDON_PRICES.emailPerMailboxYear} per mailbox per year, AI Search Setup ${ADDON_PRICES.aiSearchSetup}, express delivery +30% of the build price.</li>
            </ul>
            <p>Every project gets a fixed written quote after a free call, and you own the code, content and design after the final payment. Full details are on our <Link href="/pricing">pricing page</Link>.</p>
          </section>

          <section style={{ marginTop: "48px" }}>
            <h2>How long a website takes to build</h2>
            <p>The calculator gives you a price; the package also sets the timeline. A Starter website is {starter.timeline.toLowerCase()}, guaranteed within the agreed scope. A Business website is an estimated {business.timeline.replace(/^Live in /, "")}, and a Premium website with a store, bookings or payments an estimated {premium.timeline.replace(/^Live in /, "")}. The clock starts when your text and photos are ready, so content that arrives early means an earlier launch. Express delivery is available for +30% of the build price. Our guide to <Link href="/blog/how-long-does-it-take-to-build-a-website">how long it takes to build a website</Link> breaks the timeline into stages and explains what slows a launch down.</p>
          </section>

          <section style={{ marginTop: "48px" }}>
            <h2>Website cost by type of business</h2>
            <p>Most small business websites fit one of three packages. These are typical starting points, not limits; the calculator above shows the estimate for your exact choices.</p>
            <ul>
              <li><strong>Yoga studio or yoga school:</strong> a 5-page site with classes, schedule, teachers and an enquiry form usually fits Starter, from {starter.price}. Course pages, retreats and online bookings move it to Business or Premium. See <Link href="/websites-for-yoga-schools">websites for yoga studios and schools</Link>.</li>
              <li><strong>Dental practice or clinic:</strong> treatments, team, patient information and appointment requests usually fit Business, from {business.price}, because each treatment benefits from its own page. See <Link href="/websites-for-dentists">websites for dentists</Link>.</li>
              <li><strong>Tutor or tuition centre:</strong> a private tutor can start with Starter, from {starter.price}; a centre with several subjects and tutors often fits Business. See <Link href="/websites-for-coaching-classes">websites for tutors and coaching classes</Link> and our <Link href="/blog/tutoring-business-website-checklist">tutoring website checklist</Link>.</li>
              <li><strong>Gym or fitness studio:</strong> memberships, classes and trainers usually fit Starter or Business; class bookings or online payments fit Premium, from {premium.price}. See <Link href="/websites-for-gyms">websites for gyms</Link>.</li>
              <li><strong>Online store:</strong> products, cart and payments fit Premium, from {premium.price}. See <Link href="/websites-for-ecommerce">ecommerce websites</Link>.</li>
              <li><strong>Restaurant or café:</strong> a menu, opening hours, location and an enquiry or table request form usually fit Starter, from {starter.price}. Online ordering with payments fits Premium, from {premium.price}.</li>
            </ul>
          </section>

          <section style={{ marginTop: "48px" }}>
            <h2>Website design cost in the US, UK and Europe</h2>
            <p>The calculator shows prices in US dollars, and the packages are the same wherever your business is: Starter from {starter.price}, Business from {business.price} and Premium from {premium.price}. We are a remote studio and work with small businesses in the US, UK, Europe and India, so the free call, the written quote and the project all happen online. If you are comparing quotes from several countries, compare what each one includes, not only the total: the number of pages, the design, the features, content writing, hosting and who owns the site after launch.</p>
          </section>

          <section style={{ marginTop: "48px" }}>
            <h2>Website redesign and rebuild cost</h2>
            <p>If you already have a website, the calculator works for a redesign or a full rebuild too: select &quot;Redesign or rebuild&quot;, then choose the number of pages the new site needs and the features you want to keep or add. A redesign is priced like a new build, because the pages, design and code are made again. Reusing your current text and photos lowers the cost, since you can leave content writing off. For the full breakdown, including the costs people forget, read our guide to <Link href="/blog/website-redesign-cost">website redesign cost</Link>. Not sure whether you need a full redesign or a refresh? Read <Link href="/blog/signs-your-small-business-website-needs-a-redesign">9 signs your small business website needs a redesign</Link>.</p>
          </section>

          <section style={{ marginTop: "48px" }}>
            <h2>Website cost per month and per year</h2>
            <p>The build is a one-time price. After launch, the running costs are small: domain and hosting cost ${ADDON_PRICES.domainHosting} for the first year and business email ${ADDON_PRICES.emailPerMailboxYear} per mailbox per year. Together that is {usd(runningFirstYear)} for the first year, or about {usd(runningFirstYear / 12)} per month. An optional maintenance plan adds ${ADDON_PRICES.maintenancePerMonth} per month. A website builder works the other way round, with little upfront and a subscription every month, so compare the total over two or three years. For what the monthly care covers, read our guide to <Link href="/blog/website-maintenance-cost">website maintenance cost</Link> and the <Link href="/blog/website-maintenance-checklist">website maintenance checklist</Link>.</p>
          </section>

          <section style={{ marginTop: "48px" }}>
            <h2>What makes a website cost more</h2>
            <p>The biggest cost drivers are the number of pages, a custom design instead of a template, features such as an online store, payments or bookings, and who writes the content. Speed also matters: a tight deadline needs more people on the project. For a fuller explanation, read our guide to <Link href="/blog/small-business-website-cost">how much a small business website costs</Link>, or our comparison of <Link href="/blog/nextjs-vs-wordpress-small-business-website">Next.js vs WordPress</Link> if you are still choosing a platform.</p>
          </section>

          <section style={{ marginTop: "48px" }}>
            <h2>Website cost calculator FAQ</h2>
            {faqs.map((f) => (
              <div key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </section>

          <section style={{ marginTop: "48px" }}>
            <h2>Get your fixed quote</h2>
            <p>Happy with the estimate? Send it to us on WhatsApp from the calculator, or tell us about your project on the <Link href="/contact">contact page</Link>. We work remotely with small businesses in the US, UK, Europe and India. Learn more about our <Link href="/website-development">custom website development</Link>.</p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
