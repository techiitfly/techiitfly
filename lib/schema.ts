/**
 * Centralized Schema.org JSON-LD definitions for TechIITFly
 * Single source of truth for Organization / ProfessionalService
 */

export const ORGANIZATION_ID = "https://www.techiitfly.com/#organization";

/**
 * Social and directory profiles for TechIITFly.
 * Add new profiles here to automatically update the Organization sameAs schema across the site.
 */
export const ORGANIZATION_SAME_AS: string[] = [
  "https://www.linkedin.com/company/techiitfly",
  "https://www.instagram.com/techiitfly/",
  "https://clutch.co/profile/techiitfly",
  "https://www.goodfirms.co/company/techiitfly",
  "https://www.designrush.com/agency/profile/techiitfly",
  "https://www.sortlist.com/agency/techiitfly",
  // Add additional sameAs profiles below:
  // "https://twitter.com/techiitfly",
  // "https://www.youtube.com/@techiitfly",
];

export const FOUNDERS_PERSON_IDS = {
  yashpal: "https://www.techiitfly.com/about#yashpal-baldaniya",
  rahul: "https://www.techiitfly.com/about#rahul-singh-kotiyal",
  aditya: "https://www.techiitfly.com/about#aditya-chavhan",
} as const;

/** Aditya's public profiles, used in the founder schema and on blog bylines. */
export const ADITYA_SAME_AS = [
  "https://www.linkedin.com/in/adityachavhan/",
  "https://medium.com/@adityachavhan1489",
  "https://www.quora.com/profile/Aditya-Chavhan-71",
] as const;

/**
 * Real people who write on the blog. The byline, the author box and the Article schema use this,
 * so Google can connect each article to the founder's profile on /about and to their public profiles.
 * Only add a person here with true details; never invent an author.
 */
export const BLOG_AUTHORS: Record<
  string,
  { id: string; url: string; photo: string; credential: string; bio: string; sameAs: readonly string[]; linkedin?: string }
> = {
  "Aditya Chavhan": {
    id: FOUNDERS_PERSON_IDS.aditya,
    url: FOUNDERS_PERSON_IDS.aditya,
    photo: "/images/founders/aditya-chavhan.webp",
    credential: "NIT Durgapur alumnus",
    bio: "Aditya is a co-founder of TechIITFly. He writes about websites and AI chatbots for small businesses, runs our website checks and studies, and is building TechIITFly's own AI chatbot in public.",
    sameAs: ADITYA_SAME_AS,
    linkedin: "https://www.linkedin.com/in/adityachavhan/",
  },
};

/**
 * Shared Organization schema (type: ProfessionalService)
 * Registered with stable @id: https://www.techiitfly.com/#organization
 */
export const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": ORGANIZATION_ID,
  name: "TechIITFly",
  alternateName: ["techiitfly.com", "Tech IIT Fly"],
  url: "https://www.techiitfly.com",
  logo: "https://www.techiitfly.com/icon.png",
  image: "https://www.techiitfly.com/og/home.png",
  description:
    "India-based remote engineering studio developing AI chatbots for business websites and serving clients worldwide. Chatbot pilots are scoped separately from website packages.",
  telephone: "+919373917738",
  email: "contact@techiitfly.com",
  priceRange: "From $499",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Pune",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  areaServed: ["United States", "United Kingdom", "Europe", "India", "Worldwide"],
  sameAs: ORGANIZATION_SAME_AS,
  knowsAbout: [
    "AI Chatbots",
    "Retrieval-Augmented Generation",
    "Multilingual Website Assistants",
    "Web Development",
    "Web Design",
    "Next.js",
    "React",
    "Mobile App Development",
    "Ecommerce Website Development",
    "Local SEO",
    "Website Speed Optimization",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Website Packages",
    itemListElement: [
      {
        "@type": "Offer",
        name: "Starter Website Package",
        price: "499",
        priceCurrency: "USD",
        description: "Up to 5 pages, mobile-friendly design, contact form, WhatsApp button, basic SEO, live in 7 days.",
      },
      {
        "@type": "Offer",
        name: "Business Website Package",
        price: "999",
        priceCurrency: "USD",
        description: "Up to 10 pages, custom design, CMS admin panel, Google Analytics & Maps, live in 7–10 days.",
      },
      {
        "@type": "Offer",
        name: "Premium / Ecommerce Website Package",
        price: "1999",
        priceCurrency: "USD",
        description: "15+ pages or full online store, payment gateway, advanced SEO, live in 14–21 days.",
      },
    ],
  },
  founder: [
    {
      "@type": "Person",
      "@id": FOUNDERS_PERSON_IDS.yashpal,
      name: "Yashpal Baldaniya",
      jobTitle: "Co-founder",
      worksFor: { "@id": ORGANIZATION_ID },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Indian Institute of Technology Bombay",
        sameAs: "https://www.iitb.ac.in/",
      },
    },
    {
      "@type": "Person",
      "@id": FOUNDERS_PERSON_IDS.rahul,
      name: "Rahul Singh Kotiyal",
      jobTitle: "Co-founder",
      worksFor: { "@id": ORGANIZATION_ID },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Indian Institute of Technology Bombay",
        sameAs: "https://www.iitb.ac.in/",
      },
    },
    {
      "@type": "Person",
      "@id": FOUNDERS_PERSON_IDS.aditya,
      name: "Aditya Chavhan",
      jobTitle: "Co-founder",
      worksFor: { "@id": ORGANIZATION_ID },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "National Institute of Technology Durgapur",
        sameAs: "https://nitdgp.ac.in/",
      },
      sameAs: [...ADITYA_SAME_AS],
    },
  ],
};

/**
 * WebSite schema: tells Google the site name shown in search results.
 */
export const WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.techiitfly.com/#website",
  name: "TechIITFly",
  alternateName: ["techiitfly.com", "Tech IIT Fly"],
  url: "https://www.techiitfly.com/",
  publisher: { "@id": ORGANIZATION_ID },
  inLanguage: "en",
};

/**
 * Returns a lightweight reference to the shared Organization for use in Service, BlogPosting, Product, etc.
 */
export function getOrganizationReference() {
  return {
    "@type": "ProfessionalService",
    "@id": ORGANIZATION_ID,
  };
}
