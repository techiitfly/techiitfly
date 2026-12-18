import type { Metadata } from "next";
import IndustryLanding, { type IndustryLandingConfig } from "@/components/industry/IndustryLanding";
import { buildOpenGraph, buildTwitter } from "@/lib/metadata";

const path = "/websites-for-martial-arts-schools";
const title = "Martial Arts School Website Design | From $499 | TechIITFly";
const description =
  "Websites for martial arts schools, karate dojos and BJJ gyms in the US, UK and Europe, from $499. Class timetable, free trial sign-up and a clear way to enquire.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: buildOpenGraph({ title, description, path, image: "/og/websites.png", alt: "Websites for martial arts schools" }),
  twitter: buildTwitter({ title, description, image: "/og/websites.png" }),
};

const config: IndustryLandingConfig = {
  path,
  label: "MARTIAL ARTS SCHOOL WEBSITES",
  h1: "Websites for Martial Arts Schools",
  breadcrumbName: "Websites for Martial Arts Schools",
  intro:
    "Karate, taekwondo, judo, Brazilian jiu-jitsu, kickboxing or kung fu: a new student wants to know when the beginner class is and how to try one. We build martial arts school websites that make that easy on a phone.",
  serviceType: "Website design for martial arts schools",
  serviceDescription:
    "Website design and development for martial arts schools, dojos and academies: class timetable by age and level, trial class sign-up, instructor profiles and enquiry options.",
  whatsappText: "Hi TechIITFly, I'd like to discuss a website for my martial arts school.",
  features: [
    { title: "Timetable by age and level", desc: "Kids, teens, adults and beginners' classes as real text, by day and time, readable on a phone and searchable on Google." },
    { title: "Trial class sign-up", desc: "One clear button for a first or trial class on every page, with a short form that reaches your inbox." },
    { title: "Instructors and programs", desc: "Instructor profiles with rank and background, and a page for each program you teach, so a parent knows who is on the mat." },
  ],
  data: {
    heading: "What we found on 120 martial arts school websites",
    lead:
      "In December 2026 we ran an automatic check on the website links of 562 small class-based businesses in the US, taken from a public map. 120 of them were martial arts schools.",
    stats: [
      { value: "26 of 120", label: "website links (22%) did not open at all, even after a retry." },
      { value: "37%", label: "of the 81 home pages we could read had neither a form nor a clickable email link (30 pages)." },
      { value: "14%", label: "of those home pages said nothing about booking or a schedule (11 pages)." },
    ],
    note:
      "Of the four groups we checked, martial arts schools had the highest share of website links that did not open. This was an automatic check of home pages in seven regions, not a national survey, so read the numbers as a signal.",
  },
  checklistHeading: "What a martial arts school website should have",
  checklist: [
    { title: "A website link that works everywhere", text: "Tap the link on your map listing, Google Business Profile and social profiles. If the school moved to a new domain, old listings may still point to the old one." },
    { title: "A timetable a beginner can read", text: "Program, age group, level, day and time, as text. Mark which classes are open to beginners." },
    { title: "One obvious next step", text: "A trial class or a first-visit form at the top of the home page, not at the bottom of a long page." },
    { title: "A way to reach you on the home page", text: "A short form, a clickable email address and a tap-to-call number." },
    { title: "Who teaches", text: "Instructor names, rank, background and a real photo. Parents look for this before a first visit." },
    { title: "What a first class is like", text: "What to wear, what to bring, when to arrive and whether parents can watch." },
    { title: "Prices or how membership works", text: "If you do not publish fees, say how membership works and how to get the details." },
  ],
  related: [
    { href: "/blog/martial-arts-school-website-checklist", label: "Martial arts school website checklist" },
    { href: "/blog/small-business-website-check-562-sites", label: "562-website check" },
    { href: "/website-checker", label: "Free website checker" },
    { href: "/blog/signs-your-small-business-website-needs-a-redesign", label: "9 signs you need a redesign" },
    { href: "/websites-for-gyms", label: "Websites for gyms" },
    { href: "/industries", label: "All industries" },
  ],
  faqs: [
    { q: "How much does a martial arts school website cost?", a: "Our website packages start from $499 for a Starter site of up to 5 pages. A Business site of up to 10 pages with custom design and an admin panel starts from $999, and a Premium site with a store, online bookings or payments starts from $1,999. You get a fixed written quote after a free call." },
    { q: "Do you work with martial arts schools in the US and UK?", a: "Yes. We are a remote studio and work with small businesses in the US, UK, Europe and India. Calls are by video, and pages are written in US or UK English for students and parents in your area." },
    { q: "Can new students book a trial class online?", a: "Yes. A Starter or Business site includes a trial-class or enquiry form that reaches your inbox. Online bookings and payments are part of the Premium package. If you already use membership software, we can link to its sign-up page." },
    { q: "Can I update the timetable myself?", a: "Yes, with the Business package, which includes an admin panel for updating content such as the timetable. On a Starter site we can make the changes for you." },
    { q: "How long does it take to build?", a: "A Starter site of up to 5 pages goes live in about 7 days once we have your text, photos and logo. Larger sites take longer, and the timeline is written into your quote." },
    { q: "Our current website is old. Should we fix it or rebuild it?", a: "Start with our free website checker to see the basics, then book a free call. We will tell you honestly whether small fixes are enough or a rebuild makes more sense." },
  ],
};

export default function MartialArtsSchoolsPage() {
  return <IndustryLanding config={config} />;
}
