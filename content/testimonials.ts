export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  business: string;
  photo?: string;
  url?: string;
  video?: string;
}

// Leave empty until real client reviews are confirmed.
// The Testimonials component automatically hides when this array is empty.
export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Live demo: a visitor talks to the YogaGarhi AI chatbot by voice and gets spoken answers on the site.",
    name: "YogaGarhi",
    role: "Live demo",
    business: "YogaGarhi",
    video: "/testimonials/yogagarhi-voice-demo.mp4",
  },
  {
    quote: "Before the chatbot, engagement on our website was low. Now we are getting more impressions, and visitors are interacting with the chatbot. Our experience has been very good.",
    name: "Team YogaGarhi",
    role: "Yoga teacher training",
    business: "YogaGarhi",
  },
  {
    quote: "Live demo: a visitor talks to the Mathsy AI chatbot by voice and gets spoken answers on the site.",
    name: "Mathsy",
    role: "Live demo",
    business: "Mathsy",
    video: "/testimonials/mathsy-voice-demo.mp4",
  },
  {
    quote: "Before the chatbot, people had to dig through our site to find information. They would contact us on WhatsApp just to get basic answers, and then disconnect. Since we added the chatbot, we only receive genuine leads, and our conversion rate has gone up by 80%.",
    name: "Team Mathsy",
    role: "Online maths & science tuition",
    business: "Mathsy",
  },
];
