import type { Metadata } from "next";
import IndustryLanding, { type IndustryLandingConfig } from "@/components/industry/IndustryLanding";
import { buildOpenGraph, buildTwitter } from "@/lib/metadata";

const path = "/websites-for-salons";
const title = "Salon & Barber Shop Website Design | From $499 | TechIITFly";
const description =
  "Salon website design for hair and nail salons, barber shops and spas in the US and UK, from $499. Prices, tap-to-call, opening hours and a booking button.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: buildOpenGraph({ title, description, path, image: "/og/websites.png", alt: "Websites for hair salons, nail salons, barber shops and spas" }),
  twitter: buildTwitter({ title, description, image: "/og/websites.png" }),
};

const config: IndustryLandingConfig = {
  path,
  label: "SALON WEBSITE DESIGN",
  h1: "Websites for Salons, Barber Shops & Spas",
  breadcrumbName: "Websites for Salons",
  intro:
    "A new client looking at your salon on a phone wants three answers: what it costs, when you're open and how to book. We design salon websites that answer all three on the home page, for independent hair and nail salons, barber shops, and beauty and spa businesses in the US and UK.",
  serviceType: "Website design for hair salons, nail salons, barber shops and spas",
  serviceDescription:
    "Salon website design for independent hair salons, nail salons, barber shops, beauty and spa businesses: service prices, tap-to-call, opening hours, a booking button linked to the salon's booking tool, photos of real work and a map link.",
  whatsappText: "Hi TechIITFly, I'd like to discuss a website for my salon.",
  features: [
    { title: "Prices clients can find", desc: "Your service menu as real text, with a price or a 'from' price for each cut, color, set or treatment. If a price depends on hair length or a consultation, the page says so." },
    { title: "Tap to call, tap to book", desc: "A phone number that dials when tapped, and a booking button on every page that opens your Vagaro, Square Appointments or other booking link. Bookings or payments built into the site itself are part of Premium." },
    { title: "Hours, map and your own work", desc: "Opening hours on the home page, your address with a map link and parking notes, and photos of your own cuts, colors and nails instead of stock images." },
  ],
  data: {
    heading: "What we found on 1,397 US salon websites",
    lead:
      "In December 2026 we checked the websites of 1,397 independent hair salons, nail salons, barber shops and beauty businesses in 11 US cities, taken from OpenStreetMap, a public map. Chains, franchises, salon-suite buildings and links that only went to a social, Google or booking-app page were left out. We could analyze 1,050 of the home pages.",
    stats: [
      { value: "1 in 6", label: "website links on the map didn't work for a visitor: 233 of 1,397 (17%)." },
      { value: "52%", label: "of the 1,050 home pages had no tap-to-call link (544 pages)." },
      { value: "58%", label: "showed no prices and no link to a price list or service menu (606 pages)." },
      { value: "57%", label: "of the 815 home pages (78%) that mentioned online booking or loaded a booking tool showed no prices and no link to a price list or service menu (464 pages)." },
      { value: "44%", label: "showed no opening hours we could find (464 of 1,050 pages)." },
    ],
    note:
      "We checked home pages only, so a salon with no prices on its home page may have them on another page. New York and Seattle make up 62% of the websites, and we don't name any salon. Read the numbers as a signal, not a national survey.",
    source: { href: "/blog/us-salon-website-check-1397-sites", title: "We checked 1,397 US salon websites" },
  },
  checklistHeading: "What a salon website should have",
  checklist: [
    { title: "Prices or 'from' prices for each service", text: "A short list of what a cut, a color, a set of nails or a facial costs, or a clear link to your full service menu. Someone comparing three salons on a phone often won't start a booking just to see a price." },
    { title: "A phone number that dials when tapped", text: "A proper tap-to-call link is one line of code. Some phones turn a plain number into a link on their own, but you can't count on it." },
    { title: "Opening hours on the home page", text: "Days and times as text, and holiday hours when they change. 'Are you open on Sunday?' should take one line to answer." },
    { title: "One clear booking button", text: "The same button on every page, opening your salon's own page in the booking tool you already use. If you take walk-ins, say so next to it." },
    { title: "Photos of real work", text: "Your own cuts, colors, nails and chairs, taken in your salon, with your clients' permission. A new client wants to see what you do, not a stock photo." },
    { title: "Address, map link and parking", text: "The full address with a link that opens in a map app, where to park, and anything that helps a first-time client find the door, such as a floor number or a side entrance." },
    { title: "Reviews you collected yourself", text: "Short quotes from real clients who agreed to be quoted, or a link to your Google reviews. Never copied from another site, edited or made up." },
    { title: "A website link on your map listings that works", text: "Tap 'Website' on your own listings, including your Google Business Profile. In our check, 1 in 6 salon website links on OpenStreetMap didn't work, and some old salon domains now show spam. If you change your web address, keep renewing the old domain and point it to the new site." },
  ],
  related: [
    { href: "/blog/us-salon-website-check-1397-sites", label: "1,397 US salon website check" },
    { href: "/website-checker", label: "Free website checker" },
    { href: "/blog/small-business-website-cost", label: "Small business website cost" },
    { href: "/blog/signs-your-small-business-website-needs-a-redesign", label: "9 signs you need a redesign" },
    { href: "/websites-for-yoga-schools", label: "Websites for yoga schools" },
    { href: "/industries", label: "All industries" },
  ],
  faqs: [
    { q: "How much does a salon website cost?", a: "Our website packages start from $499 for a Starter site of up to 5 pages, which can link to the booking tool you already use. A Business site of up to 10 pages with a custom design and an admin panel starts from $999, and a Premium site with bookings or payments built in starts from $1,999. You get a fixed written quote after a free call." },
    { q: "Do you design websites for nail salons, barber shops and spas too?", a: "Yes. We build websites for independent hair salons, nail salons, barber shops, lash and brow studios, and beauty and spa businesses. We are a remote studio working with small businesses in the US, UK, Europe and India, so calls happen by video and your pages are written in US or UK English." },
    { q: "Can clients book appointments through my salon website?", a: "Yes. If you already take bookings in a tool such as Vagaro or Square Appointments, we add a booking button on every page that opens your own booking page. That fits a Starter or Business site. If you want bookings or payments built into the website itself, that is the Premium package, from $1,999." },
    { q: "Should a salon show prices on its website?", a: "In most cases, yes, even if it's only a 'from' price for each service. In our December 2026 check of US salon websites, 58% of the home pages we could analyze showed no prices and no link to a price list or service menu. If a price depends on hair length or a consultation, the page can say so next to a starting price." },
    { q: "Is a salon website template or a free website builder good enough?", a: "Sometimes. A solo stylist with a full book may do fine with a simple builder site or a booking page that works. Our Starter package, from $499, uses a template-based design set up with your prices, hours, photos and booking link. The Business package, from $999, adds a custom design and an admin panel, which suits salons with a long service menu or several stylists." },
    { q: "What should a salon website include?", a: "Prices or 'from' prices for each service, a phone number clients can tap to call, your opening hours, one clear booking button, photos of your own work, and your address with a map link. In our check of 1,050 US salon home pages, 52% had no tap-to-call link and 44% showed no opening hours we could find." },
    { q: "Can I update my prices and opening hours myself?", a: "Yes, with the Business package, which includes an admin panel for changing content such as your service menu, prices and hours. On a Starter site, we make the changes for you: free for 7 days after launch, then through our monthly maintenance plan." },
  ],
};

export default function SalonsPage() {
  return <IndustryLanding config={config} />;
}
