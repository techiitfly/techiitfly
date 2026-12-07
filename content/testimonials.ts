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
];
