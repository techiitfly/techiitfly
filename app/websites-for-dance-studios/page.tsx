import type { Metadata } from "next";
import IndustryLanding, { type IndustryLandingConfig } from "@/components/industry/IndustryLanding";
import { buildOpenGraph, buildTwitter } from "@/lib/metadata";

const path = "/websites-for-dance-studios";
const title = "Dance Studio Website Design | From $499 | TechIITFly";
const description =
  "Websites for dance studios and dance schools in the US, UK and Europe, from $499. Class schedule by age and level, trial sign-up and a clear way to enquire.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: buildOpenGraph({ title, description, path, image: "/og/websites.png", alt: "Websites for dance studios and dance schools" }),
  twitter: buildTwitter({ title, description, image: "/og/websites.png" }),
};

const config: IndustryLandingConfig = {
  path,
  label: "DANCE STUDIO WEBSITES",
  h1: "Websites for Dance Studios & Dance Schools",
  breadcrumbName: "Websites for Dance Studios",
  intro:
    "A parent looking for a dance class wants three answers fast: which class fits my child's age, when is it, and how do I sign up. We build dance studio websites that answer all three on a phone.",
  serviceType: "Website design for dance studios and dance schools",
  serviceDescription:
    "Website design and development for dance studios and dance schools: class schedule by age and level, trial class sign-up, teacher profiles and enquiry options.",
  whatsappText: "Hi TechIITFly, I'd like to discuss a website for my dance studio.",
  features: [
    { title: "Schedule by age and level", desc: "A timetable as real text, sorted by age group, style and level, so it is readable on a phone and searchable on Google. No schedule hidden inside a picture or a PDF." },
    { title: "Trial class and registration", desc: "A clear button for a trial class or new-season registration on every page, with a short form that reaches your inbox." },
    { title: "Styles, teachers and recitals", desc: "A page for each style you teach, teacher profiles, and one place for recital dates, dress code and term information." },
  ],
  data: {
    heading: "What we found on 146 dance studio websites",
    lead:
      "In December 2026 we ran an automatic check on the website links of 562 small class-based businesses in the US, taken from a public map. 146 of them were dance studios and dance schools.",
    stats: [
      { value: "16 of 146", label: "website links (11%) did not open at all, even after a retry." },
      { value: "44%", label: "of the 124 home pages we could read had neither a form nor a clickable email link (54 pages)." },
      { value: "30%", label: "of those home pages said nothing about booking or a schedule (37 pages)." },
    ],
    note:
      "Of the four groups we checked, dance studios most often had no form and no email link on the home page. This was an automatic check of home pages in seven regions, not a national survey, so read the numbers as a signal.",
  },
  checklistHeading: "What a dance studio website should have",
  checklist: [
    { title: "A schedule a parent can read in ten seconds", text: "Age group, style, level, day and time, as text. If the schedule changes each season, it has to be easy for you to update." },
    { title: "One obvious next step", text: "Trial class, registration or enquiry. Pick the one that matters most this season and put it at the top of the home page." },
    { title: "A way to reach you on the home page", text: "A short form, a clickable email address and a tap-to-call number. Many families will not hunt for a contact page." },
    { title: "Prices or how pricing works", text: "If you do not publish fees, say how tuition is worked out and how to get the fee sheet." },
    { title: "Location, parking and studio photos", text: "Address with a map link, where to park, and real photos of the rooms and classes." },
    { title: "Recital and term information", text: "Dates, costume and dress-code notes, and studio policies in one place that current families can find." },
    { title: "A working link everywhere you are listed", text: "Check the website link on your map listing, Google Business Profile and social profiles. Old listings often still point to an old address." },
  ],
  related: [
    { href: "/blog/dance-studio-website-checklist", label: "Dance studio website checklist" },
    { href: "/blog/small-business-website-check-562-sites", label: "562-website check" },
    { href: "/website-checker", label: "Free website checker" },
    { href: "/blog/signs-your-small-business-website-needs-a-redesign", label: "9 signs you need a redesign" },
    { href: "/websites-for-yoga-schools", label: "Websites for yoga schools" },
    { href: "/industries", label: "All industries" },
  ],
  faqs: [
    { q: "How much does a dance studio website cost?", a: "Our website packages start from $499 for a Starter site of up to 5 pages. A Business site of up to 10 pages with custom design and an admin panel starts from $999, and a Premium site with a store, online bookings or payments starts from $1,999. You get a fixed written quote after a free call." },
    { q: "Do you work with dance studios in the US and UK?", a: "Yes. We are a remote studio and work with small businesses in the US, UK, Europe and India. Calls are by video, and pages are written in US or UK English for families in your area." },
    { q: "Can parents register or book a trial class online?", a: "Yes. A Starter or Business site includes an enquiry or trial-class form that reaches your inbox. Online bookings and payments are part of the Premium package. If you already use a class management system, we can link to its registration page." },
    { q: "Can I update the class schedule myself?", a: "Yes, with the Business package, which includes an admin panel for updating content such as the schedule. On a Starter site we can make the changes for you." },
    { q: "How long does it take to build?", a: "A Starter site of up to 5 pages goes live in about 7 days once we have your text, photos and logo. Larger sites take longer, and the timeline is written into your quote." },
    { q: "We already have a website. Can you redesign it?", a: "Yes. Start with our free website checker to see the basics, then book a free call. We will tell you honestly whether small fixes are enough or a rebuild makes more sense." },
  ],
};

export default function DanceStudiosPage() {
  return <IndustryLanding config={config} />;
}
