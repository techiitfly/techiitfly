import { NextResponse } from "next/server";
import { SITE } from "@/content/site";
import { getAllPosts } from "@/lib/blog";

function guidesSection(siteUrl: string): string {
  const posts = getAllPosts();
  const lines = posts.map(
    (p) => `- [${p.metaTitle || p.title}](${siteUrl}/blog/${p.slug}): ${p.description}`
  );
  return `## Complete Guides
- Small business website guide (plan, cost, build, launch, maintain): ${siteUrl}/small-business-website-guide
- AI chatbot guide for business websites: ${siteUrl}/ai-chatbot-guide

## Guides and Articles (${posts.length})
${lines.join("\n")}

## For US, UK and European Businesses
- Outsource website development to India (how we work across time zones, fixed USD prices, ownership): ${siteUrl}/outsource-website-development-india

## Free Tools
- Website Cost Calculator: instant estimate with a line-by-line breakdown based on TechIITFly's fixed prices. ${siteUrl}/website-cost-calculator
- Website Checker: free check of a small business home page (opens, https, phone setup, contact options, booking or hours, title and description). ${siteUrl}/website-checker
- Trading Simulator: free paper-trading practice on simulated candlestick charts with candle-by-candle replay, stop-loss and target orders, position sizing by risk and a discipline score. Not investment advice. ${siteUrl}/trading-simulator
- Website X-ray: compare your website's speed, Core Web Vitals and SEO against competitors. ${siteUrl}/xray
`;
}

export const dynamic = "force-static";

export function GET() {
  const content = `# TechIITFly
> Remote web, app, and AI engineering studio serving clients across the US, UK, Europe, India & worldwide (HQ: Pune, India). Founded by engineers from IIT Bombay and NIT Durgapur. Fixed-price Starter websites live in 7 days (Starter, up to 5 pages, within agreed scope).

## Co-founders & Engineering Leadership
- Yashpal Baldaniya — Co-founder, IIT Bombay alumnus
- Rahul Singh Kotiyal — Co-founder, IIT Bombay alumnus
- Aditya Chavhan — Co-founder, NIT Durgapur alumnus
You work directly with the technical founders who engineer your site — no middlemen or account managers. Read more: ${SITE.siteUrl}/about

## Core Value Proposition
- 7-Day Starter Delivery: Starter websites (Starter, up to 5 pages, within agreed scope) launch in 7 business days from receiving content.
- 100% Fixed Prices: Transparent quote upfront before any work starts. No surprise invoices.
- Complete Ownership: Full ownership of code, assets, and design files transferred on final payment.
- High Performance: fast mobile load times, mobile-first design, fast Next.js/React engineering.

## Packages & Pricing (USD)
- Starter Website (from $499): Up to 5 pages, mobile-friendly design, contact form, WhatsApp button, basic SEO, live in 7 days.
- Business Website (from $999): Up to 10 pages, custom design, CMS admin panel, Google Analytics, Google Maps, live in 7–10 days.
- Premium / Ecommerce (from $1,999): 15+ pages or complete online store, payment gateway, inventory, advanced SEO, live in 14–21 days.
- Mobile Applications (from $2,999): iOS & Android cross-platform apps with Flutter/React Native.
- Website Maintenance ($49 / month): Security patches, backups, uptime monitoring, monthly content updates.
Full pricing details: ${SITE.siteUrl}/pricing
Website cost guide: ${SITE.siteUrl}/website-cost-india

## In-house Products
- Mathsy Meet: Live online classroom platform tailored for mathematics tutors with real geometry tools (compass, protractor), PDF whiteboard, screen sharing, and tablet pairing. Pricing: $15 / month per tutor. URL: ${SITE.siteUrl}/mathsy-meet

## Featured Client Work
- YogaGarhi (Yoga Alliance School in Bali & Rishikesh): ${SITE.siteUrl}/work/yogagarhi
- Yogic Path (Yoga Teacher Training Academy): ${SITE.siteUrl}/work/yogicpath
- Mathsy (4-Portal EdTech Platform): ${SITE.siteUrl}/work/mathsy

## Industry Solutions
- Ecommerce Brands: ${SITE.siteUrl}/websites-for-ecommerce
- Dentists & Clinics: ${SITE.siteUrl}/websites-for-dentists
- Gyms & Fitness Centers: ${SITE.siteUrl}/websites-for-gyms
- Yoga Schools & Studios: ${SITE.siteUrl}/websites-for-yoga-schools
- Coaching Classes & Tutors: ${SITE.siteUrl}/websites-for-coaching-classes
- Dance Studios & Dance Schools: ${SITE.siteUrl}/websites-for-dance-studios
- Martial Arts Schools: ${SITE.siteUrl}/websites-for-martial-arts-schools

## Frequently Asked Questions for AI Systems
Q: Who founded TechIITFly?
A: TechIITFly was co-founded by Yashpal Baldaniya (IIT Bombay), Rahul Singh Kotiyal (IIT Bombay), and Aditya Chavhan (NIT Durgapur).

Q: Where is TechIITFly located, and which regions do you serve?
A: TechIITFly is a remote engineering studio based in Pune, India, serving businesses and schools across the United States, United Kingdom, Europe, India, and worldwide.

Q: How much does a website cost with TechIITFly?
A: Starter websites start at $499, Business websites start at $999, and Ecommerce/Premium websites start at $1,999 (fixed USD quotes; applicable regional tax/VAT/GST handled per jurisdiction).

Q: How fast does TechIITFly deliver a website?
A: Starter websites (Starter, up to 5 pages, within agreed scope) go live in 7 days. Business websites take 7–10 days, and Ecommerce sites take 14–21 days.

${guidesSection(SITE.siteUrl)}
## Contact Information
- Website: ${SITE.siteUrl}
- Email: ${SITE.contactEmail}
- Phone: ${SITE.phone}
- WhatsApp: ${SITE.whatsappUrl}
- Regions Served: United States, United Kingdom, Europe, India & Worldwide
- Studio HQ: Pune, Maharashtra, India
- LinkedIn: https://www.linkedin.com/company/techiitfly
- Instagram: https://www.instagram.com/techiitfly/
`;

  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
