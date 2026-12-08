import type { Metadata } from "next";
import GuideHub, { type GuideStep, type GuideFaq } from "@/components/guides/GuideHub";
import { getPageDate } from "@/content/dates";
import { buildOpenGraph, buildTwitter } from "@/lib/metadata";

const path = "/small-business-website-guide";
const title = "Small Business Website Guide: Plan, Cost, Build & Launch";
const description =
  "A step-by-step guide to getting a small business website: planning pages, budget, choosing a developer and platform, launch checklist and maintenance.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: buildOpenGraph({ title, description, path, image: "/og/websites.png", alt: title }),
  twitter: buildTwitter({ title, description, image: "/og/websites.png" }),
};

const steps: GuideStep[] = [
  {
    heading: "Decide what the website has to do",
    body: [
      "Before you think about design or price, write down the one or two jobs the website must do. For most small businesses that is getting enquiries or bookings, answering the same questions customers ask every week, and making the business look trustworthy to someone who has never heard of it.",
      "Then list the pages that support those jobs. A typical small business site needs a homepage, a page for each main service, an about page, a contact page and, for many businesses, a pricing or FAQ page. Industry sites add their own essentials: timetables for gyms and yoga studios, treatment pages for dental practices, subjects and session times for tutors.",
    ],
    links: [
      ["Tutoring business website: 12 must-haves", "/blog/tutoring-business-website-checklist"],
      ["Yoga studio and yoga school website checklist", "/blog/yoga-school-website-checklist"],
      ["Dental clinic website checklist", "/blog/dental-clinic-website-checklist"],
    ],
  },
  {
    heading: "Set a realistic budget",
    body: [
      "Website prices vary mainly with the number of pages, whether the design is template-based or custom, and features such as an admin panel, online store, payments or bookings. Content writing, a logo, hosting and business email are usually extras.",
      "Also budget for the running costs: domain and hosting, email, and someone to keep the site updated and secure. Comparing only the build price often leads to surprises in the first year. At TechIITFly, Starter websites start from $499, Business websites from $999 and Premium projects from $1,999, with a fixed written quote after a free call.",
    ],
    links: [
      ["Website cost calculator: get an instant estimate", "/website-cost-calculator"],
      ["Small business website cost in 2026: what you'll pay", "/blog/small-business-website-cost"],
      ["Full pricing and add-ons", "/pricing"],
    ],
  },
  {
    heading: "Choose the platform",
    body: [
      "Website builders and WordPress suit businesses that publish new content often and want many people editing pages. A custom site built with a modern framework such as Next.js suits businesses that care most about speed, low upkeep and security, and only need to edit a few things such as prices, team members or blog posts.",
      "The platform matters less for SEO than most people think. Clear content, fast pages and a sensible structure decide far more of your Google results.",
    ],
    links: [["Next.js vs WordPress for a small business website", "/blog/nextjs-vs-wordpress-small-business-website"]],
  },
  {
    heading: "Pick the right developer",
    body: [
      "Ask every developer the same questions: what exactly is included, what is the fixed price, who owns the code and content afterwards, how many rounds of changes you get, and what happens after launch. Get the answers in writing.",
      "If you are a US, UK or European business considering a remote team, check how communication hours, payments and ownership work before you start.",
    ],
    links: [
      ["8 questions to ask before hiring a website developer", "/blog/questions-to-ask-before-hiring-a-website-developer"],
      ["Outsourcing website development to India: how it works", "/outsource-website-development-india"],
    ],
  },
  {
    heading: "Build, review and launch",
    body: [
      "A good build process lets you review the site on a private link before anything goes live, with the agreed rounds of changes. Before launch, check every page on a phone, test the contact form and buttons, confirm the page titles and descriptions, and make sure the site is connected to Google Search Console and analytics.",
      "Write the text for real customers, not search engines: say clearly what you do, where you work, what it costs or how pricing works, and how to get in touch.",
    ],
    links: [["Custom website development for small businesses", "/website-development"]],
  },
  {
    heading: "Maintain and improve it",
    body: [
      "After launch, keep information accurate, update software and plugins if your platform needs it, check forms and backups, and look at which pages bring enquiries. Small, regular improvements beat a full redesign every few years.",
      "If visitors keep asking the same questions, a website chatbot that answers from your approved information can help. If the site is slow, hard to update or no longer brings enquiries, it may be time for a redesign.",
    ],
    links: [
      ["Website maintenance checklist for small businesses", "/blog/website-maintenance-checklist"],
      ["9 signs your small business website needs a redesign", "/blog/signs-your-small-business-website-needs-a-redesign"],
      ["AI chatbot guide for business websites", "/ai-chatbot-guide"],
    ],
  },
];

const faqs: GuideFaq[] = [
  {
    q: "How much does a small business website cost?",
    a: "It depends mainly on the number of pages, template or custom design, and features such as an admin panel, store, payments or bookings. TechIITFly websites start from $499 (Starter, up to 5 pages), from $999 (Business) and from $1,999 (Premium), with a fixed written quote after a free call. Use the website cost calculator for an instant estimate.",
  },
  {
    q: "How many pages does a small business website need?",
    a: "Most small businesses start with 5 to 10 pages: a homepage, one page per main service, about, contact and often pricing or FAQs. Add pages when they answer real customer questions, not to fill space.",
  },
  {
    q: "How long does it take to build a small business website?",
    a: "A simple website can go live in about a week once content is ready. TechIITFly Starter websites of up to 5 pages go live in 7 days within the agreed scope; Business websites usually take 7 to 10 days and Premium projects 14 to 21 days, which are estimates.",
  },
  {
    q: "Should I use WordPress, a website builder or a custom website?",
    a: "Choose WordPress or a builder if you publish often and want many people editing pages. Choose a custom site if speed, low upkeep and security matter most and you only need to edit a few things. Both can rank well on Google.",
  },
  {
    q: "Do I own my website after it is built?",
    a: "You should. Ask for ownership of the code, content and design files in writing. With TechIITFly, full ownership transfers to you after final payment.",
  },
];

export default function SmallBusinessWebsiteGuidePage() {
  const pageDate = getPageDate(path);
  return (
    <GuideHub
      path={path}
      label="Website guides"
      h1="The small business website guide"
      lead="Everything you need to plan, budget, build and look after a small business website, in one place, with links to our detailed guides."
      intro="This guide is for small business owners in the US, UK, Europe and India who need a new website or want to fix the one they have. It follows the order most projects actually run in, from deciding what the site must do to keeping it working after launch."
      short="Decide the one or two jobs your website must do, set a budget that includes running costs, choose a platform that matches how often you will edit it, get a fixed written scope and price from your developer, review everything before launch, and keep the site accurate afterwards."
      steps={steps}
      categories={["Website Guides", "Dentists & Clinics", "Yoga & Wellness"]}
      faqs={faqs}
      ctaText="Get a fixed quote for your website"
      related={[
        ["Website cost calculator", "/website-cost-calculator"],
        ["Website development packages", "/website-development"],
        ["Websites by industry", "/industries"],
        ["AI chatbot guide", "/ai-chatbot-guide"],
      ]}
      dateIso={pageDate.iso}
      description={description}
    />
  );
}
