export type BotPersonaId = "tech" | "dentist" | "ecommerce" | "gym" | "yoga" | "coaching";

export interface BotPersona {
  id: BotPersonaId;
  shortLabel: string;
  emoji: string;
  badge: string;
  actionLabel: string;
  accent: string;
  accentBright: string;
  accentDark: string;
  accentDim: string;
  accentGlow: string;
  headGrad: string;
  userText: string;
  greetingTitle: string;
  greetingSub: string;
  emoteIcons: string[];
  quickPrompts: { label: string; text: string }[];
}

export const BOT_PERSONAS: Record<BotPersonaId, BotPersona> = {
  tech: {
    id: "tech",
    shortLabel: "Spider-Bot",
    emoji: "⚡",
    badge: "AI BOT",
    actionLabel: "ASK AI",
    accent: "#f59e0b",
    accentBright: "#fbbf24",
    accentDark: "#d97706",
    accentDim: "rgba(245, 158, 11, 0.15)",
    accentGlow: "rgba(245, 158, 11, 0.34)",
    headGrad: "linear-gradient(135deg, #2b2115 0%, #19140e 55%, #120f0b 100%)",
    userText: "#110d07",
    greetingTitle: "Hi there! 👋 Need any help?",
    greetingSub:
      "Looking for a 7-day website, pricing, or custom AI chatbot? Click me to chat!",
    emoteIcons: ["⚡", "🤖", "✨", "🚀"],
    quickPrompts: [
      { label: "⚡ 7-Day Site", text: "Tell me about your 7-day website delivery and pricing." },
      { label: "🤖 AI Bot", text: "How does your custom AI chatbot work for my business?" },
      { label: "💰 Pricing", text: "What is the starting cost for a business website?" },
      { label: "📞 Free Call", text: "How can I book a free 15-minute consultation?" },
    ],
  },
  dentist: {
    id: "dentist",
    shortLabel: "Doctor",
    emoji: "🩺",
    badge: "DR. BOT",
    actionLabel: "DENTAL AI",
    accent: "#06b6d4",
    accentBright: "#22d3ee",
    accentDark: "#0891b2",
    accentDim: "rgba(6, 182, 212, 0.15)",
    accentGlow: "rgba(6, 182, 212, 0.35)",
    headGrad: "linear-gradient(135deg, #0e2933 0%, #0b1c24 55%, #091318 100%)",
    userText: "#05161a",
    greetingTitle: "Dr. Bot at your clinic! 🩺",
    greetingSub:
      "Want a dental website with treatment pages, clinic timings & 1-tap WhatsApp patient bookings?",
    emoteIcons: ["🦷", "🩺", "✨", "💊"],
    quickPrompts: [
      { label: "🦷 Dental Cost", text: "How much does a dental clinic website cost?" },
      { label: "📲 Bookings", text: "How does WhatsApp patient appointment booking work?" },
      { label: "📍 Clinic SEO", text: "Will this help our dental clinic rank on Google Maps?" },
      { label: "📞 Free Call", text: "How can I book a free 15-minute consultation?" },
    ],
  },
  ecommerce: {
    id: "ecommerce",
    shortLabel: "Shopper",
    emoji: "🛒",
    badge: "SHOP BOT",
    actionLabel: "STORE AI",
    accent: "#10b981",
    accentBright: "#34d399",
    accentDark: "#059669",
    accentDim: "rgba(16, 185, 129, 0.15)",
    accentGlow: "rgba(16, 185, 129, 0.35)",
    headGrad: "linear-gradient(135deg, #0e2920 0%, #0a1d16 55%, #08130f 100%)",
    userText: "#04160f",
    greetingTitle: "Filling carts & boosting sales! 🛒",
    greetingSub:
      "Want an online store with Stripe, Apple Pay, cards, or UPI, an inventory dashboard, and blazing fast speed?",
    emoteIcons: ["🛍️", "📦", "💳", "✨"],
    quickPrompts: [
      { label: "🛍️ Store Cost", text: "What is the cost of building an ecommerce online store?" },
      { label: "💳 Payments", text: "Do you integrate Stripe, Apple Pay, PayPal, and Razorpay/UPI?" },
      { label: "📦 Admin Panel", text: "Will I get an admin dashboard to manage orders and products?" },
      { label: "📞 Free Call", text: "How can I book a free 15-minute consultation?" },
    ],
  },
  gym: {
    id: "gym",
    shortLabel: "Gym",
    emoji: "🏋️",
    badge: "FIT BOT",
    actionLabel: "GYM AI",
    accent: "#f97316",
    accentBright: "#fb923c",
    accentDark: "#ea580c",
    accentDim: "rgba(249, 115, 22, 0.16)",
    accentGlow: "rgba(249, 115, 22, 0.38)",
    headGrad: "linear-gradient(135deg, #33190c 0%, #211109 55%, #140b07 100%)",
    userText: "#160902",
    greetingTitle: "Pump up your gym leads! 💪",
    greetingSub:
      "Looking for membership pricing tables, workout schedules & 1-tap free trial pass bookings?",
    emoteIcons: ["💪", "🏋️", "🔥", "⚡"],
    quickPrompts: [
      { label: "🏋️ Gym Cost", text: "How much does a gym or fitness center website cost?" },
      { label: "🎟️ Trial Pass", text: "How do 1-tap WhatsApp free trial bookings work?" },
      { label: "📅 Timetable", text: "Can members view morning and evening workout schedules?" },
      { label: "📞 Free Call", text: "How can I book a free 15-minute consultation?" },
    ],
  },
  yoga: {
    id: "yoga",
    shortLabel: "Yoga",
    emoji: "🪷",
    badge: "ZEN BOT",
    actionLabel: "YOGA AI",
    accent: "#2dd4bf",
    accentBright: "#5eead4",
    accentDark: "#0d9488",
    accentDim: "rgba(45, 212, 191, 0.15)",
    accentGlow: "rgba(45, 212, 191, 0.34)",
    headGrad: "linear-gradient(135deg, #102a27 0%, #0b1d1b 55%, #081312 100%)",
    userText: "#041614",
    greetingTitle: "Namaste! 🪷 Zen mode active.",
    greetingSub:
      "Want a serene yoga school or retreat website that brings global bookings in 7 days?",
    emoteIcons: ["🪷", "🧘", "🌿", "✨"],
    quickPrompts: [
      { label: "🪷 Yoga Cost", text: "How much does a yoga school or retreat website cost?" },
      { label: "🌍 Global Leads", text: "How do international students book yoga TTC courses?" },
      { label: "📅 Schedules", text: "Can we show TTC batches and retreat dates clearly?" },
      { label: "📞 Free Call", text: "How can I book a free 15-minute consultation?" },
    ],
  },
  coaching: {
    id: "coaching",
    shortLabel: "Tutor",
    emoji: "🎓",
    badge: "PROF. BOT",
    actionLabel: "TUTOR AI",
    accent: "#818cf8",
    accentBright: "#a5b4fc",
    accentDark: "#6366f1",
    accentDim: "rgba(129, 140, 248, 0.16)",
    accentGlow: "rgba(129, 140, 248, 0.36)",
    headGrad: "linear-gradient(135deg, #1b1d38 0%, #131426 55%, #0d0e1a 100%)",
    userText: "#0c0d1f",
    greetingTitle: "Class is in session! 🎓",
    greetingSub:
      "Need a coaching institute website with batch timings, fee structures & admission leads?",
    emoteIcons: ["🎓", "📚", "⭐", "✏️"],
    quickPrompts: [
      { label: "🎓 Institute Cost", text: "How much does a coaching institute website cost?" },
      { label: "📋 Batches", text: "Can we display batch timetables and fee tables cleanly?" },
      { label: "👨‍🏫 Mathsy Meet", text: "Tell me about Mathsy Meet for online coaching classes." },
      { label: "📞 Free Call", text: "How can I book a free 15-minute consultation?" },
    ],
  },
};

export const PERSONA_LIST: BotPersona[] = [
  BOT_PERSONAS.tech,
  BOT_PERSONAS.dentist,
  BOT_PERSONAS.ecommerce,
  BOT_PERSONAS.gym,
  BOT_PERSONAS.yoga,
  BOT_PERSONAS.coaching,
];

/** Automatically detects which industry/category persona fits the current route */
export function getPersonaFromPath(pathname: string | null): BotPersonaId {
  if (!pathname) return "tech";
  const p = pathname.toLowerCase();
  if (p.includes("dentist")) return "dentist";
  if (p.includes("ecommerce")) return "ecommerce";
  if (p.includes("gym")) return "gym";
  if (p.includes("yoga")) return "yoga";
  if (p.includes("coaching")) return "coaching";
  return "tech";
}

/** Returns page-aware quick-prompt chips for specific non-industry routes, else falls back to persona prompts */
export function getPageQuickPrompts(
  pathname: string | null,
  persona: BotPersona
): { label: string; text: string }[] {
  if (!pathname || persona.id !== "tech") return persona.quickPrompts;
  const p = pathname.toLowerCase();

  if (p.startsWith("/pricing")) {
    return [
      { label: "⚡ Starter vs Business", text: "What is the difference between Starter and Business website packages?" },
      { label: "💰 Hidden fees?", text: "Are there any hidden charges or monthly lock-in fees?" },
      { label: "⏱️ 7-day timeline", text: "How does your 7-day website delivery guarantee work?" },
      { label: "📞 Free Call", text: "How can I book a free 15-minute consultation?" },
    ];
  }
  if (p.includes("/work/mathsy")) {
    return [
      { label: "📐 How Mathsy works", text: "Tell me more about how you built the Mathsy 4-portal platform." },
      { label: "🏫 Build similar", text: "Can you build a custom learning or coaching portal for my academy?" },
      { label: "💰 Platform cost", text: "How much does a custom multi-portal platform cost?" },
      { label: "📞 Free Call", text: "How can I book a free 15-minute consultation?" },
    ];
  }
  if (p.includes("/work/yoga") || p.includes("/work/yogic")) {
    return [
      { label: "🪷 Build similar site", text: "Can you build a high-converting website like this for my business?" },
      { label: "⏱️ Timeline", text: "How fast can a website like this go live?" },
      { label: "📲 WhatsApp leads", text: "How do direct WhatsApp booking buttons boost conversions?" },
      { label: "📞 Free Call", text: "How can I book a free 15-minute consultation?" },
    ];
  }
  if (p.startsWith("/mathsy-meet")) {
    return [
      { label: "🎥 Meet features", text: "What makes Mathsy Meet great for online math and science teachers?" },
      { label: "📱 Tablet pairing", text: "How does iPad or Android tablet stylus pairing work in Mathsy Meet?" },
      { label: "💳 Meet pricing", text: "What are the pricing plans for Mathsy Meet?" },
      { label: "📞 Book Demo", text: "How can I book a demo call for Mathsy Meet?" },
    ];
  }
  if (p.startsWith("/blog")) {
    return [
      { label: "🤖 AI Chatbot Series", text: "Tell me about your 45-day AI chatbot build-in-public series." },
      { label: "⚡ 7-Day Websites", text: "How do you launch custom websites in just 7 days?" },
      { label: "💰 Starting Cost", text: "What is the starting price for a business website?" },
      { label: "📞 Free Call", text: "How can I book a free 15-minute consultation?" },
    ];
  }
  return persona.quickPrompts;
}

/** Builds the Shadow DOM CSS customized dynamically to the active persona */
export function buildShadowWidgetCss(persona: BotPersona): string {
  return `
    /* 1. Completely hide native green circle launcher */
    .bubble {
      display: none !important;
      visibility: hidden !important;
      pointer-events: none !important;
    }

    /* 2. Dynamic Category Theme Tokens */
    :host {
      --tf-bg: #110f0c;
      --tf-surface: rgba(31, 26, 20, 0.92);
      --tf-surface-2: #262018;
      --tf-head-bg: ${persona.headGrad};
      --tf-border: ${persona.accentGlow};
      --tf-border-subtle: rgba(243, 238, 230, 0.09);
      --tf-text: #f5f0e8;
      --tf-muted: #a89f93;
      --tf-accent: ${persona.accent};
      --tf-accent-bright: ${persona.accentBright};
      --tf-accent-grad: linear-gradient(135deg, ${persona.accentBright} 0%, ${persona.accent} 55%, ${persona.accentDark} 100%);
      --tf-accent-dim: ${persona.accentDim};
      --tf-user-text: ${persona.userText};
      --tf-grid-dot: ${persona.accentDim};
      --tf-msgs-bg:
        radial-gradient(circle at 90% 8%, ${persona.accentDim}, transparent 42%),
        radial-gradient(circle at 12% 88%, ${persona.accentDim}, transparent 40%),
        radial-gradient(var(--tf-grid-dot) 1px, transparent 1px) 0 0 / 18px 18px,
        #100e0b;
      --tf-shadow:
        0 28px 70px -12px rgba(0, 0, 0, 0.88),
        0 0 0 1px rgba(255, 255, 255, 0.04) inset,
        0 0 42px ${persona.accentDim};
      --tf-scroll-thumb: ${persona.accentGlow};
      --c: ${persona.accent} !important;
    }

    :host([data-theme="light"]) {
      --tf-bg: #fcfaf6;
      --tf-surface: #ffffff;
      --tf-surface-2: #f4efe6;
      --tf-head-bg: linear-gradient(135deg, #ffffff 0%, #fcf6ea 58%, #f6ebd6 100%);
      --tf-head-text: #161512;
      --tf-head-sub: #5f574b;
      --tf-head-btn-bg: rgba(22, 21, 18, 0.055);
      --tf-head-btn-border: rgba(22, 21, 18, 0.1);
      --tf-head-btn-color: #2f2a23;
      --tf-border: ${persona.accentGlow};
      --tf-border-subtle: rgba(26, 24, 20, 0.09);
      --tf-text: #161512;
      --tf-muted: #6b6357;
      --tf-accent: ${persona.accentDark};
      --tf-accent-bright: ${persona.accent};
      --tf-accent-grad: linear-gradient(135deg, ${persona.accent} 0%, ${persona.accentDark} 100%);
      --tf-accent-dim: ${persona.accentDim};
      --tf-user-text: #ffffff;
      --tf-grid-dot: rgba(26, 24, 20, 0.06);
      --tf-msgs-bg:
        radial-gradient(circle at 90% 8%, ${persona.accentDim}, transparent 42%),
        radial-gradient(circle at 8% 85%, ${persona.accentDim}, transparent 40%),
        radial-gradient(var(--tf-grid-dot) 1px, transparent 1px) 0 0 / 18px 18px,
        #faf6ee;
      --tf-shadow: 0 24px 64px -10px rgba(26, 24, 20, 0.22), 0 0 0 1px rgba(26, 24, 20, 0.06), 0 0 28px ${persona.accentDim};
      --tf-scroll-thumb: ${persona.accentGlow};
      --c: ${persona.accentDark} !important;
    }

    /* 3. Futuristic Chat Panel Container */
    .panel {
      bottom: 102px !important;
      right: 18px !important;
      width: 400px !important;
      max-width: calc(100vw - 32px) !important;
      height: min(605px, calc(100svh - 126px)) !important;
      max-height: calc(100svh - 126px) !important;
      background: var(--tf-bg) !important;
      border: 1.5px solid var(--tf-border) !important;
      border-radius: 24px !important;
      box-shadow: var(--tf-shadow) !important;
      transform: translateY(18px) scale(0.96) !important;
      transition: opacity 0.28s cubic-bezier(0.16, 1, 0.3, 1),
                  transform 0.28s cubic-bezier(0.16, 1, 0.3, 1) !important;
    }

    .panel.left {
      left: 20px !important;
      right: auto !important;
    }

    .panel.open {
      opacity: 1 !important;
      transform: translateY(0) scale(1) !important;
    }

    .panel::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 2.5px;
      background: linear-gradient(90deg, transparent 0%, ${persona.accent} 35%, ${persona.accentBright} 50%, ${persona.accent} 65%, transparent 100%);
      background-size: 200% 100%;
      animation: tfEnergyBeam 4s linear infinite;
      z-index: 5;
    }

    @keyframes tfEnergyBeam {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }

    /* 4. Header */
    .head {
      background: var(--tf-head-bg) !important;
      color: var(--tf-head-text, #f5f0e8) !important;
      padding: 13px 12px 12px 14px !important;
      border-bottom: 1px solid var(--tf-border-subtle) !important;
      gap: 10px !important;
      position: relative;
      box-shadow: 0 6px 20px rgba(28, 18, 6, 0.12);
    }

    :host([data-theme="light"]) .head {
      box-shadow: 0 4px 16px -4px rgba(26, 24, 20, 0.08) !important;
    }

    .tf-head-avatar {
      position: relative;
      width: 40px;
      height: 40px;
      border-radius: 13px;
      background: radial-gradient(circle at 30% 25%, #2b241d, #13100c);
      border: 1.5px solid ${persona.accentBright};
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      box-shadow:
        0 4px 14px rgba(0, 0, 0, 0.35),
        0 0 14px ${persona.accentDim},
        inset 0 1px 1px rgba(255, 255, 255, 0.18);
    }

    .head .t b {
      font-size: 14.5px !important;
      font-weight: 700 !important;
      letter-spacing: -0.015em !important;
      color: var(--tf-head-text, #f8f4ec) !important;
      display: flex !important;
      align-items: center !important;
      gap: 6px !important;
    }

    .head .t b::after {
      content: "${persona.badge}";
      font-size: 9px;
      font-weight: 700;
      letter-spacing: 0.08em;
      color: ${persona.userText};
      background: ${persona.accentBright};
      padding: 2px 6px;
      border-radius: 999px;
      box-shadow: 0 2px 8px ${persona.accentDim};
    }

    :host([data-theme="light"]) .head .t b::after {
      background: var(--tf-accent-grad);
      color: #ffffff;
    }

    .head .t small {
      font-size: 12px !important;
      color: var(--tf-head-sub, #bfb6aa) !important;
      opacity: 1 !important;
      display: flex !important;
      align-items: center !important;
      gap: 6px !important;
      margin-top: 2px !important;
      white-space: nowrap !important;
      overflow: hidden !important;
      text-overflow: ellipsis !important;
    }

    /* SINGLE pulsing green dot */
    .head .t small::before {
      content: "";
      display: inline-block;
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #22c55e;
      box-shadow: 0 0 0 2px rgba(34, 197, 94, 0.25), 0 0 8px #22c55e;
      flex-shrink: 0;
      animation: tfOnlinePulse 2s ease-in-out infinite;
    }

    @keyframes tfOnlinePulse {
      0%, 100% { box-shadow: 0 0 0 2px rgba(34, 197, 94, 0.25), 0 0 8px #22c55e; }
      50% { box-shadow: 0 0 0 4px rgba(34, 197, 94, 0.1), 0 0 12px #22c55e; }
    }

    .icon {
      background: var(--tf-head-btn-bg, rgba(243, 238, 230, 0.08)) !important;
      border: 1px solid var(--tf-head-btn-border, rgba(243, 238, 230, 0.12)) !important;
      color: var(--tf-head-btn-color, #ece6dc) !important;
      border-radius: 10px !important;
      padding: 6px !important;
      opacity: 1 !important;
      transition: all 0.18s ease !important;
      flex-shrink: 0 !important;
      backdrop-filter: blur(8px);
    }

    .icon:hover {
      background: ${persona.accentDim} !important;
      border-color: ${persona.accentBright} !important;
      color: ${persona.accentBright} !important;
      transform: translateY(-1px);
    }

    .icon.on {
      background: ${persona.accentDim} !important;
      border-color: ${persona.accent} !important;
      color: ${persona.accentBright} !important;
    }

    /* 5. Messages Area */
    .msgs {
      background: var(--tf-msgs-bg) !important;
      padding: 16px 15px !important;
      gap: 12px !important;
    }

    .msgs::-webkit-scrollbar { width: 5px; }
    .msgs::-webkit-scrollbar-track { background: transparent; }
    .msgs::-webkit-scrollbar-thumb { background: var(--tf-scroll-thumb); border-radius: 4px; }

    @keyframes tfMsgIn {
      0% { opacity: 0; transform: translateY(10px) scale(0.97); }
      100% { opacity: 1; transform: translateY(0) scale(1); }
    }

    .m {
      max-width: 85% !important;
      padding: 10px 14px !important;
      border-radius: 18px !important;
      font-size: 13.6px !important;
      line-height: 1.52 !important;
      animation: tfMsgIn 0.24s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .m.bot {
      background: var(--tf-surface) !important;
      border: 1px solid var(--tf-border-subtle) !important;
      color: var(--tf-text) !important;
      border-bottom-left-radius: 5px !important;
      box-shadow: 0 4px 16px rgba(28, 18, 6, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.05);
    }

    :host([data-theme="light"]) .m.bot {
      box-shadow: 0 3px 14px rgba(26, 24, 20, 0.06), 0 1px 2px rgba(26, 24, 20, 0.04) !important;
    }

    .m.bot strong { color: var(--tf-accent-bright); }
    .m.bot a { color: var(--tf-accent-bright) !important; text-decoration: underline !important; text-underline-offset: 3px; }

    .m.me {
      background: var(--tf-accent-grad) !important;
      color: var(--tf-user-text) !important;
      font-weight: 500 !important;
      border-bottom-right-radius: 5px !important;
      box-shadow: 0 6px 18px ${persona.accentDim}, inset 0 1px 1px rgba(255, 255, 255, 0.3);
    }

    .m.err {
      background: rgba(220, 38, 38, 0.12) !important;
      border: 1px solid rgba(248, 113, 113, 0.35) !important;
      color: #fca5a5 !important;
      border-bottom-left-radius: 5px !important;
    }

    :host([data-theme="light"]) .m.err {
      background: #fef2f2 !important;
      color: #b91c1c !important;
    }

    .dots i {
      background: var(--tf-accent-bright) !important;
      box-shadow: 0 0 6px ${persona.accentGlow};
    }

    .rt { margin: -6px 0 2px !important; gap: 4px !important; }
    .rt button { border: 1px solid transparent !important; border-radius: 8px !important; padding: 2px 7px !important; opacity: 0.55 !important; transition: all 0.15s ease; }
    .rt button:hover { opacity: 1 !important; background: var(--tf-surface-2) !important; border-color: var(--tf-border) !important; }
    .rt button.on { opacity: 1 !important; background: var(--tf-accent-dim) !important; border-color: var(--tf-accent) !important; }

    /* 6. Quick Prompt Suggestion Chips */
    .tf-quick-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      padding: 8px 12px 6px;
      background: var(--tf-bg);
      border-top: 1px solid var(--tf-border-subtle);
      flex-shrink: 0;
    }

    .tf-quick-chip {
      flex: 0 0 auto;
      background: var(--tf-surface);
      border: 1px solid var(--tf-border-subtle);
      color: var(--tf-text);
      border-radius: 999px;
      padding: 5px 11px;
      font-size: 11.5px;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      box-shadow: 0 1px 4px rgba(28, 18, 6, 0.06);
      transition: all 0.18s ease;
    }

    .tf-quick-chip:hover {
      background: var(--tf-accent-grad);
      color: ${persona.userText};
      border-color: var(--tf-accent-bright);
      transform: translateY(-1px);
      box-shadow: 0 4px 12px ${persona.accentDim};
    }

    /* 7. Note & Floating Capsule Composer Dock */
    .note { background: var(--tf-bg) !important; color: var(--tf-accent-bright) !important; font-size: 11.5px !important; padding: 5px 14px 2px !important; }

    .form {
      background: var(--tf-surface) !important;
      border: 1.5px solid var(--tf-border-subtle) !important;
      border-radius: 18px !important;
      margin: 4px 10px 6px !important;
      padding: 5px 6px 5px 12px !important;
      gap: 6px !important;
      align-items: center !important;
      box-shadow: 0 4px 16px rgba(28, 18, 6, 0.06) !important;
      transition: border-color 0.2s ease, box-shadow 0.2s ease !important;
    }

    .form:focus-within {
      border-color: var(--tf-accent) !important;
      box-shadow: 0 0 0 3px var(--tf-accent-dim), 0 6px 20px rgba(28, 18, 6, 0.08) !important;
    }

    textarea {
      background: transparent !important;
      border: 0 !important;
      box-shadow: none !important;
      color: var(--tf-text) !important;
      border-radius: 0 !important;
      padding: 7px 2px !important;
      min-height: 36px !important;
      font-size: 14px !important;
      resize: none !important;
      scrollbar-width: none !important;
    }

    textarea::-webkit-scrollbar { display: none; }
    textarea::placeholder { color: var(--tf-muted) !important; }
    textarea:focus { border: 0 !important; box-shadow: none !important; }

    .mic, .lang {
      width: 36px !important;
      height: 36px !important;
      min-width: 36px !important;
      background: var(--tf-surface-2) !important;
      border: 1px solid var(--tf-border-subtle) !important;
      color: var(--tf-accent-bright) !important;
      border-radius: 12px !important;
      transition: all 0.18s ease !important;
    }

    .mic:hover, .lang:hover { border-color: var(--tf-accent) !important; background: var(--tf-accent-dim) !important; transform: translateY(-1px); }
    .mic.on { background: #dc2626 !important; border-color: #ef4444 !important; color: #fff !important; }

    .send {
      width: 36px !important;
      height: 36px !important;
      background: var(--tf-accent-grad) !important;
      color: ${persona.userText} !important;
      border-radius: 12px !important;
      box-shadow: 0 4px 14px ${persona.accentDim}, inset 0 1px 1px rgba(255, 255, 255, 0.35);
      transition: transform 0.18s ease, box-shadow 0.18s ease, opacity 0.18s ease !important;
    }

    :host([data-theme="light"]) .send {
      color: #ffffff !important;
    }

    .send:not(:disabled):hover { transform: scale(1.06); box-shadow: 0 6px 20px ${persona.accentGlow}; }
    .send:disabled { background: var(--tf-surface-2) !important; color: var(--tf-muted) !important; box-shadow: none !important; opacity: 0.6 !important; }

    .brand { background: var(--tf-bg) !important; color: var(--tf-muted) !important; font-size: 10.5px !important; padding: 0 0 8px !important; opacity: 0.82; }
    .brand a { color: var(--tf-accent-bright) !important; font-weight: 600 !important; }

    /* 8. Tablet Responsive */
    @media (max-width: 1024px) and (min-width: 641px) {
      .panel {
        width: min(404px, calc(100vw - 32px)) !important;
        height: min(585px, calc(100svh - 126px)) !important;
        max-height: calc(100svh - 126px) !important;
        bottom: 100px !important;
        right: 16px !important;
      }
    }

    @media (min-width: 641px) {
      :host([data-bottom-offset="true"]) .panel {
        bottom: 154px !important;
        height: min(555px, calc(100svh - 176px)) !important;
        max-height: calc(100svh - 176px) !important;
      }
    }

    /* 9. Mobile Responsive — sleek compact floating card, lifted clear of bottom edge */
    @media (max-width: 640px) {
      .panel {
        top: auto !important;
        bottom: max(76px, calc(env(safe-area-inset-bottom) + 72px)) !important;
        left: 12px !important;
        right: 12px !important;
        width: auto !important;
        max-width: 388px !important;
        margin-left: auto !important;
        margin-right: auto !important;
        height: min(495px, 64dvh) !important;
        max-height: calc(100dvh - 140px) !important;
        border-radius: 24px !important;
        border: 1.5px solid var(--tf-border) !important;
        box-shadow: var(--tf-shadow) !important;
      }

      .head { padding: 11px 10px 10px 12px !important; gap: 7px !important; }
      .tf-head-avatar { width: 34px !important; height: 34px !important; border-radius: 11px !important; }
      .head .t b { font-size: 13.5px !important; gap: 5px !important; }
      .head .t b::after { font-size: 8.5px !important; padding: 1.5px 5.5px !important; }
      .head .t small { font-size: 10.2px !important; gap: 4.5px !important; }
      .icon { padding: 5px !important; border-radius: 9px !important; }
      .msgs { padding: 12px 11px 10px !important; gap: 9px !important; }
      .m { padding: 9.5px 12.5px !important; font-size: 13.2px !important; max-width: 85% !important; }
      .tf-quick-bar {
        flex-wrap: nowrap !important;
        overflow-x: auto !important;
        scrollbar-width: none !important;
        -webkit-overflow-scrolling: touch;
        padding: 7px 11px 5px !important;
        gap: 6px !important;
      }
      .tf-quick-bar::-webkit-scrollbar { display: none; }
      .tf-quick-chip { font-size: 12px !important; padding: 5px 10px !important; }
      .form { margin: 4px 10px 6px !important; padding: 4px 6px 4px 12px !important; border-radius: 16px !important; }
      textarea { font-size: 16px !important; padding: 6px 2px !important; min-height: 34px !important; }
      .mic, .lang, .send { width: 34px !important; height: 34px !important; min-width: 34px !important; border-radius: 11px !important; }
      .brand { padding: 0 0 8px !important; font-size: 12px !important; }
    }

    @media (max-width: 380px) {
      .panel { left: 10px !important; right: 10px !important; }
      .head { padding: 10px 8px 9px 10px !important; gap: 5.5px !important; }
      .tf-head-avatar { width: 32px !important; height: 32px !important; }
      .head .t small { font-size: 9.2px !important; gap: 4px !important; }
      .head .t small::before { width: 6px; height: 6px; }
      .icon { padding: 4.5px !important; }
    }
  `;
}
