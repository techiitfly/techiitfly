export interface Industry {
  id: string;
  name: string;
  href: string;
  description: string;
  badge?: string;
  icon?: string;
}

export const INDUSTRIES: Industry[] = [
  {
    id: "ecommerce-stores",
    name: "Ecommerce & Online Stores",
    href: "/websites-for-ecommerce",
    description:
      "High-converting online stores with payment gateways, admin inventory dashboards, speed hardening, and advanced SEO.",
    badge: "🛍️ Ecommerce & Stores",
    icon: "🛍️",
  },
  {
    id: "yoga-wellness",
    name: "Yoga & Wellness",
    href: "/websites-for-yoga-schools",
    description:
      "Websites for yoga schools, retreat centres, and teachers with schedule showcases and direct WhatsApp lead capture.",
    badge: "🪷 Yoga & Wellness",
    icon: "🪷",
  },
  {
    id: "dentists-clinics",
    name: "Dentists & Clinics",
    href: "/websites-for-dentists",
    description:
      "Treatment showcases, clinic timings, local SEO, and 1-tap WhatsApp appointment bookings for dental practices.",
    badge: "🦷 Dentists & Clinics",
    icon: "🦷",
  },
  {
    id: "gyms-fitness",
    name: "Gyms & Fitness Centers",
    href: "/websites-for-gyms",
    description:
      "Membership plans, trainer showcases, class schedules, virtual gym tours, and 1-tap WhatsApp free trial bookings.",
    badge: "🏋️ Gyms & Fitness",
    icon: "🏋️",
  },
  {
    id: "coaching-classes",
    name: "Coaching Classes",
    href: "/websites-for-coaching-classes",
    description:
      "Batch timetables, faculty profiles, transparent fee structures, and quick admission inquiry forms for institutes.",
    badge: "🎓 Coaching & Tutors",
    icon: "🎓",
  },
  {
    id: "dance-studios",
    name: "Dance Studios",
    href: "/websites-for-dance-studios",
    description:
      "Class schedule by age and level, trial class sign-up, teacher profiles and recital information for dance studios and schools.",
    badge: "💃 Dance Studios",
    icon: "💃",
  },
  {
    id: "martial-arts-schools",
    name: "Martial Arts Schools",
    href: "/websites-for-martial-arts-schools",
    description:
      "Timetable by age and level, trial class sign-up and instructor profiles for karate, taekwondo, judo and BJJ schools.",
    badge: "🥋 Martial Arts",
    icon: "🥋",
  },
  {
    id: "salons",
    name: "Salons & Barber Shops",
    href: "/websites-for-salons",
    description:
      "Service prices, tap-to-call, opening hours and a booking button for hair salons, nail salons, barber shops and spas.",
    badge: "💇 Salons & Barbers",
    icon: "💇",
  },
];
