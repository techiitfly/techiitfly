export const SITE_LAST_UPDATED = "October 2026";
export const SITE_LAST_UPDATED_ISO = "2026-10-10";

export const PAGE_DATES: Record<string, { display: string; iso: string }> = {
  "/": { display: "December 2026", iso: "2026-12-08" },
  "/ai-chatbot-development": { display: "December 2026", iso: "2026-12-05" },
  "/pricing": { display: "December 2026", iso: "2026-12-15" },
  "/industries": { display: "October 2026", iso: "2026-10-28" },
  "/mathsy-meet": { display: "October 2026", iso: "2026-10-10" },
  "/xray": { display: "October 2026", iso: "2026-10-10" },
  "/website-development": { display: "December 2026", iso: "2026-12-15" },
  "/website-cost-calculator": { display: "December 2026", iso: "2026-12-18" },
  "/website-checker": { display: "December 2026", iso: "2026-12-15" },
  "/website-development-pune": { display: "December 2026", iso: "2026-12-05" },
  "/websites-for-yoga-schools": { display: "December 2026", iso: "2026-12-15" },
  "/websites-for-coaching-classes": { display: "December 2026", iso: "2026-12-09" },
  "/small-business-website-guide": { display: "December 2026", iso: "2026-12-09" },
  "/ai-chatbot-guide": { display: "December 2026", iso: "2026-12-09" },
  "/outsource-website-development-india": { display: "December 2026", iso: "2026-12-15" },
  "/websites-for-gyms": { display: "December 2026", iso: "2026-12-15" },
  "/websites-for-dentists": { display: "December 2026", iso: "2026-12-15" },
  "/websites-for-dance-studios": { display: "December 2026", iso: "2026-12-12" },
  "/websites-for-martial-arts-schools": { display: "December 2026", iso: "2026-12-12" },
  "/websites-for-salons": { display: "December 2026", iso: "2026-12-22" },
  "/website-cost-india": { display: "December 2026", iso: "2026-12-15" },
  "/website-maintenance-services": { display: "December 2026", iso: "2026-12-15" },
  "/websites-for-ecommerce": { display: "December 2026", iso: "2026-12-04" },
  "/ecommerce-website-development-pune": { display: "November 2026", iso: "2026-11-12" },
  "/about": { display: "December 2026", iso: "2026-12-05" },
  "/blog": { display: "December 2026", iso: "2026-12-05" },
  "/blog/website-maintenance-checklist": { display: "December 2026", iso: "2026-12-05" },
  "/blog/questions-to-ask-before-hiring-a-website-developer": { display: "November 2026", iso: "2026-11-13" },
  "/contact": { display: "October 2026", iso: "2026-10-10" },
  "/terms": { display: "October 2026", iso: "2026-10-10" },
  "/privacy": { display: "December 2026", iso: "2026-12-03" },
  "/refund-policy": { display: "October 2026", iso: "2026-10-10" },
  "/delivery-policy": { display: "October 2026", iso: "2026-10-10" },
  "/work/yogagarhi": { display: "October 2026", iso: "2026-10-23" },
  "/work/yogicpath": { display: "October 2026", iso: "2026-10-23" },
  "/work/mathsy": { display: "October 2026", iso: "2026-10-23" },
};

export function getPageDate(path: string) {
  return PAGE_DATES[path] || { display: SITE_LAST_UPDATED, iso: SITE_LAST_UPDATED_ISO };
}
