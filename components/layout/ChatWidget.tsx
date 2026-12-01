"use client";

import { useState, useEffect, useCallback } from "react";
import Script from "next/script";

// Current chatbot address (Tailscale Funnel, permanent).
const DEFAULT_SRC = "https://adityas-macbook-air.tail388943.ts.net/api/widget.js";
const DEFAULT_BOT = "b_JThbSVCK8rnk98Y_";

const QUICK_PROMPTS = [
  { label: "⚡ 7-Day Site", text: "Tell me about your 7-day website delivery and pricing." },
  { label: "🤖 AI Bot", text: "How does your custom AI chatbot work for my business?" },
  { label: "💰 Pricing", text: "What is the starting cost for a business website?" },
  { label: "📞 Free Call", text: "How can I book a free 15-minute consultation?" },
];

const SHADOW_WIDGET_CSS = `
  /* 1. Completely hide native green circle launcher */
  .bubble {
    display: none !important;
    visibility: hidden !important;
    pointer-events: none !important;
  }

  /* 2. Theme Tokens (Default: Dark Obsidian + Luminous Amber Gold) */
  :host {
    --tf-bg: #110f0c;
    --tf-surface: rgba(31, 26, 20, 0.92);
    --tf-surface-2: #262018;
    --tf-head-bg: linear-gradient(135deg, #2b2115 0%, #19140e 55%, #120f0b 100%);
    --tf-border: rgba(245, 158, 11, 0.34);
    --tf-border-subtle: rgba(243, 238, 230, 0.09);
    --tf-text: #f5f0e8;
    --tf-muted: #a89f93;
    --tf-accent: #f59e0b;
    --tf-accent-bright: #fbbf24;
    --tf-accent-grad: linear-gradient(135deg, #fbbf24 0%, #f59e0b 55%, #d97706 100%);
    --tf-accent-dim: rgba(245, 158, 11, 0.14);
    --tf-user-text: #110d07;
    --tf-grid-dot: rgba(245, 158, 11, 0.08);
    --tf-msgs-bg:
      radial-gradient(circle at 90% 8%, rgba(245, 158, 11, 0.1), transparent 42%),
      radial-gradient(circle at 12% 88%, rgba(251, 191, 36, 0.06), transparent 40%),
      radial-gradient(var(--tf-grid-dot) 1px, transparent 1px) 0 0 / 18px 18px,
      #100e0b;
    --tf-shadow:
      0 28px 70px -12px rgba(0, 0, 0, 0.88),
      0 0 0 1px rgba(255, 255, 255, 0.04) inset,
      0 0 42px rgba(245, 158, 11, 0.16);
    --tf-scroll-thumb: rgba(245, 158, 11, 0.3);
    --c: #f59e0b !important;
  }

  :host([data-theme="light"]) {
    --tf-bg: #fcf9f4;
    --tf-surface: #ffffff;
    --tf-surface-2: #f4eee4;
    --tf-head-bg: linear-gradient(135deg, #221b13 0%, #15110c 100%);
    --tf-border: rgba(180, 83, 9, 0.28);
    --tf-border-subtle: #e6dfd4;
    --tf-text: #161512;
    --tf-muted: #6b6357;
    --tf-accent: #b45309;
    --tf-accent-bright: #d97706;
    --tf-accent-grad: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
    --tf-user-text: #ffffff;
    --tf-grid-dot: rgba(180, 83, 9, 0.07);
    --tf-msgs-bg:
      radial-gradient(circle at 90% 8%, rgba(245, 158, 11, 0.08), transparent 45%),
      radial-gradient(var(--tf-grid-dot) 1px, transparent 1px) 0 0 / 18px 18px,
      #faf6ef;
    --tf-shadow: 0 24px 60px -12px rgba(26, 24, 20, 0.24), 0 0 32px rgba(180, 83, 9, 0.12);
    --tf-scroll-thumb: rgba(180, 83, 9, 0.25);
    --c: #d97706 !important;
  }

  /* 3. Futuristic Chat Panel Container */
  .panel {
    bottom: 102px !important;
    right: 18px !important;
    width: 400px !important;
    max-width: calc(100vw - 32px) !important;
    height: min(605px, calc(100vh - 126px)) !important;
    max-height: calc(100vh - 126px) !important;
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

  /* Animated glowing energy beam at the very top of the panel */
  .panel::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent 0%, #f59e0b 35%, #fef08a 50%, #f59e0b 65%, transparent 100%);
    background-size: 200% 100%;
    animation: tfEnergyBeam 4s linear infinite;
    z-index: 5;
  }

  @keyframes tfEnergyBeam {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }

  /* 4. Robot Command Header */
  .head {
    background: var(--tf-head-bg) !important;
    color: #f5f0e8 !important;
    padding: 15px 12px 14px 14px !important;
    border-bottom: 1px solid rgba(245, 158, 11, 0.22) !important;
    gap: 11px !important;
    position: relative;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
  }

  .tf-head-avatar {
    position: relative;
    width: 42px;
    height: 42px;
    border-radius: 14px;
    background: radial-gradient(circle at 30% 25%, #3a2d1d, #18130d);
    border: 1.5px solid rgba(251, 191, 36, 0.55);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    box-shadow:
      0 4px 14px rgba(0, 0, 0, 0.45),
      0 0 16px rgba(245, 158, 11, 0.25),
      inset 0 1px 1px rgba(255, 255, 255, 0.18);
  }

  .head .t b {
    font-size: 15.5px !important;
    font-weight: 700 !important;
    letter-spacing: -0.015em !important;
    color: #f8f4ec !important;
    display: flex !important;
    align-items: center !important;
    gap: 7px !important;
  }

  .head .t b::after {
    content: "AI BOT";
    font-size: 9.5px;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: #110d07;
    background: linear-gradient(135deg, #fbbf24, #f59e0b);
    padding: 2px 6px;
    border-radius: 6px;
    box-shadow: 0 2px 8px rgba(245, 158, 11, 0.35);
  }

  .head .t small {
    font-size: 11.5px !important;
    color: #bfb6aa !important;
    opacity: 1 !important;
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
    margin-top: 3px !important;
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
  }

  /* SINGLE pulsing emerald online dot */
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
    background: rgba(243, 238, 230, 0.08) !important;
    border: 1px solid rgba(243, 238, 230, 0.12) !important;
    color: #ece6dc !important;
    border-radius: 10px !important;
    padding: 6.5px !important;
    opacity: 1 !important;
    transition: all 0.18s ease !important;
    flex-shrink: 0 !important;
    backdrop-filter: blur(8px);
  }

  .icon:hover {
    background: rgba(245, 158, 11, 0.22) !important;
    border-color: rgba(251, 191, 36, 0.6) !important;
    color: #fbbf24 !important;
    transform: translateY(-1px);
  }

  .icon.on {
    background: rgba(245, 158, 11, 0.24) !important;
    border-color: #f59e0b !important;
    color: #fbbf24 !important;
  }

  /* 5. Messages Area & Futuristic Cards */
  .msgs {
    background: var(--tf-msgs-bg) !important;
    padding: 16px 15px !important;
    gap: 12px !important;
  }

  .msgs::-webkit-scrollbar {
    width: 5px;
  }
  .msgs::-webkit-scrollbar-track {
    background: transparent;
  }
  .msgs::-webkit-scrollbar-thumb {
    background: var(--tf-scroll-thumb);
    border-radius: 4px;
  }

  @keyframes tfMsgIn {
    0% { opacity: 0; transform: translateY(10px) scale(0.97); }
    100% { opacity: 1; transform: translateY(0) scale(1); }
  }

  .m {
    max-width: 86% !important;
    padding: 11px 14px !important;
    border-radius: 17px !important;
    font-size: 13.8px !important;
    line-height: 1.52 !important;
    animation: tfMsgIn 0.24s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .m.bot {
    background: var(--tf-surface) !important;
    border: 1px solid var(--tf-border-subtle) !important;
    border-left: 3px solid var(--tf-accent) !important;
    color: var(--tf-text) !important;
    border-bottom-left-radius: 5px !important;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.05);
  }

  .m.bot strong {
    color: var(--tf-accent-bright);
  }

  .m.bot a {
    color: var(--tf-accent-bright) !important;
    text-decoration: underline !important;
    text-underline-offset: 3px;
  }

  .m.me {
    background: var(--tf-accent-grad) !important;
    color: var(--tf-user-text) !important;
    font-weight: 500 !important;
    border-bottom-right-radius: 5px !important;
    box-shadow:
      0 8px 20px rgba(245, 158, 11, 0.28),
      inset 0 1px 1px rgba(255, 255, 255, 0.38);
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
    box-shadow: 0 0 6px rgba(245, 158, 11, 0.5);
  }

  .rt {
    margin: -6px 0 2px !important;
    gap: 4px !important;
  }

  .rt button {
    border: 1px solid transparent !important;
    border-radius: 8px !important;
    padding: 2px 7px !important;
    opacity: 0.55 !important;
    transition: all 0.15s ease;
  }

  .rt button:hover {
    opacity: 1 !important;
    background: var(--tf-surface-2) !important;
    border-color: var(--tf-border) !important;
  }

  .rt button.on {
    opacity: 1 !important;
    background: var(--tf-accent-dim) !important;
    border-color: var(--tf-accent) !important;
  }

  /* 6. Quick Prompt Suggestion Chips */
  .tf-quick-bar {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    padding: 8px 12px 7px;
    background: var(--tf-bg);
    border-top: 1px solid var(--tf-border-subtle);
    flex-shrink: 0;
  }

  .tf-quick-chip {
    flex: 0 0 auto;
    background: var(--tf-accent-dim);
    border: 1px solid var(--tf-border);
    color: var(--tf-accent-bright);
    border-radius: 999px;
    padding: 4.5px 10px;
    font-size: 11.5px;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
    transition: all 0.18s ease;
  }

  .tf-quick-chip:hover {
    background: var(--tf-accent-grad);
    color: #110d07;
    border-color: var(--tf-accent-bright);
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(245, 158, 11, 0.28);
  }

  /* 7. Note & Futuristic Input Dock */
  .note {
    background: var(--tf-bg) !important;
    color: var(--tf-accent-bright) !important;
    font-size: 11.5px !important;
    padding: 5px 14px 2px !important;
  }

  .form {
    background: var(--tf-bg) !important;
    border-top: 1px solid var(--tf-border-subtle) !important;
    padding: 10px 12px !important;
    gap: 8px !important;
  }

  textarea {
    background: var(--tf-surface) !important;
    border: 1.5px solid var(--tf-border-subtle) !important;
    color: var(--tf-text) !important;
    border-radius: 15px !important;
    padding: 10px 13px !important;
    font-size: 14px !important;
    resize: none !important;
    scrollbar-width: none !important;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
  }

  textarea::-webkit-scrollbar {
    display: none;
  }

  textarea::placeholder {
    color: var(--tf-muted) !important;
  }

  textarea:focus {
    border-color: var(--tf-accent) !important;
    box-shadow: 0 0 0 3px var(--tf-accent-dim) !important;
  }

  .mic, .lang {
    background: var(--tf-surface) !important;
    border: 1.5px solid var(--tf-border-subtle) !important;
    color: var(--tf-accent-bright) !important;
    border-radius: 13px !important;
    transition: all 0.18s ease !important;
  }

  .mic:hover, .lang:hover {
    border-color: var(--tf-accent) !important;
    background: var(--tf-accent-dim) !important;
    transform: translateY(-1px);
  }

  .mic.on {
    background: #dc2626 !important;
    border-color: #ef4444 !important;
    color: #fff !important;
  }

  .send {
    background: var(--tf-accent-grad) !important;
    color: #110d07 !important;
    border-radius: 13px !important;
    box-shadow: 0 4px 16px rgba(245, 158, 11, 0.35), inset 0 1px 1px rgba(255, 255, 255, 0.35);
    transition: transform 0.18s ease, box-shadow 0.18s ease, opacity 0.18s ease !important;
  }

  .send:not(:disabled):hover {
    transform: scale(1.06);
    box-shadow: 0 6px 22px rgba(245, 158, 11, 0.5);
  }

  .send:disabled {
    background: var(--tf-surface-2) !important;
    color: var(--tf-muted) !important;
    box-shadow: none !important;
    opacity: 0.55 !important;
  }

  /* 8. Footer Branding */
  .brand {
    background: var(--tf-bg) !important;
    color: var(--tf-muted) !important;
    font-size: 11px !important;
    padding: 0 0 9px !important;
  }

  .brand a {
    color: var(--tf-accent-bright) !important;
    font-weight: 600 !important;
  }

  /* 9. Tablet Responsive (641px - 1024px) */
  @media (max-width: 1024px) and (min-width: 641px) {
    .panel {
      width: min(404px, calc(100vw - 32px)) !important;
      height: min(585px, calc(100vh - 126px)) !important;
      max-height: calc(100vh - 126px) !important;
      bottom: 100px !important;
      right: 16px !important;
    }
  }

  /* 10. Mobile Responsive (<= 640px) — Full Native App Sheet */
  @media (max-width: 640px) {
    .panel {
      top: 0 !important;
      bottom: 0 !important;
      left: 0 !important;
      right: 0 !important;
      width: 100vw !important;
      max-width: 100vw !important;
      height: 100dvh !important;
      max-height: 100dvh !important;
      border-radius: 0 !important;
      border: 0 !important;
    }

    .head {
      padding: max(14px, env(safe-area-inset-top)) 10px 12px 12px !important;
      gap: 8px !important;
    }

    .head .t small {
      font-size: 10.5px !important;
      gap: 5px !important;
    }

    .icon {
      padding: 5.5px !important;
    }

    textarea {
      font-size: 16px !important;
    }

    .brand {
      padding-bottom: max(10px, env(safe-area-inset-bottom)) !important;
    }
  }
`;

export default function ChatWidget() {
  const src = process.env.NEXT_PUBLIC_CHAT_WIDGET_SRC || DEFAULT_SRC;
  const bot = process.env.NEXT_PUBLIC_CHAT_BOT_ID || DEFAULT_BOT;

  const [isWidgetReady, setIsWidgetReady] = useState(false);
  const [isGreetingVisible, setIsGreetingVisible] = useState(false);
  const [isFlipping, setIsFlipping] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const triggerFlip = useCallback(() => {
    setIsFlipping((prev) => {
      if (prev) return prev;
      setTimeout(() => {
        setIsFlipping(false);
      }, 1200);
      return true;
    });
  }, []);

  // 1. Connect to [data-chat-widget] Shadow DOM, apply 3D luxury theme,
  //    sync light/dark mode, inject header blinking mini-robot & quick-prompt chips.
  useEffect(() => {
    if (typeof window === "undefined") return;

    let panelObserver: MutationObserver | null = null;
    let themeObserver: MutationObserver | null = null;

    const syncThemeToHost = (host: HTMLElement) => {
      const currentTheme = document.documentElement.getAttribute("data-theme") || "dark";
      host.setAttribute("data-theme", currentTheme);
    };

    const enhanceShadowUI = (host: HTMLElement, sr: ShadowRoot) => {
      syncThemeToHost(host);

      let styleEl = sr.getElementById("techiitfly-hide-native-bubble") as HTMLStyleElement | null;
      if (!styleEl) {
        styleEl = document.createElement("style");
        styleEl.id = "techiitfly-hide-native-bubble";
        sr.appendChild(styleEl);
      }
      if (styleEl.textContent !== SHADOW_WIDGET_CSS) {
        styleEl.textContent = SHADOW_WIDGET_CSS;
      }

      // Inject 3D mini blinking Robot Avatar inside .head (NO duplicate green dot!)
      const head = sr.querySelector<HTMLElement>(".head");
      if (head && !sr.querySelector(".tf-head-avatar")) {
        const avatarWrap = document.createElement("div");
        avatarWrap.className = "tf-head-avatar";
        avatarWrap.innerHTML = `
          <svg width="28" height="28" viewBox="0 0 40 40" fill="none">
            <defs>
              <linearGradient id="tfMiniBody" x1="6" y1="8" x2="34" y2="34" gradientUnits="userSpaceOnUse">
                <stop stop-color="#f5e6c8"/>
                <stop offset="0.5" stop-color="#d4b483"/>
                <stop offset="1" stop-color="#8a6838"/>
              </linearGradient>
              <linearGradient id="tfMiniVisor" x1="10" y1="13" x2="30" y2="27" gradientUnits="userSpaceOnUse">
                <stop stop-color="#1e1b18"/>
                <stop offset="1" stop-color="#090807"/>
              </linearGradient>
            </defs>
            <!-- Antenna -->
            <line x1="20" y1="3" x2="20" y2="9" stroke="#f59e0b" stroke-width="2.4" stroke-linecap="round"/>
            <circle cx="20" cy="3.5" r="2.6" fill="#fef08a">
              <animate attributeName="opacity" values="0.65;1;0.65" dur="1.6s" repeatCount="indefinite"/>
            </circle>
            <!-- Side ear pods -->
            <rect x="4" y="16" width="3.5" height="9" rx="1.75" fill="#f59e0b"/>
            <rect x="32.5" y="16" width="3.5" height="9" rx="1.75" fill="#f59e0b"/>
            <!-- 3D Rounded Head -->
            <rect x="7" y="9" width="26" height="24" rx="9" fill="url(#tfMiniBody)" stroke="#fbbf24" stroke-width="1.2"/>
            <!-- Glossy Visor -->
            <rect x="10.5" y="13" width="19" height="14" rx="5.5" fill="url(#tfMiniVisor)" stroke="#f59e0b" stroke-width="1"/>
            <!-- Visor Shine -->
            <path d="M12.5 15.5 Q16 14 21 14.5" stroke="rgba(255,255,255,0.35)" stroke-width="1.3" stroke-linecap="round"/>
            <!-- Blinking Glowing Eyes -->
            <ellipse cx="16" cy="19.5" rx="2.3" ry="2.8" fill="#fbbf24">
              <animate attributeName="ry" values="2.8;2.8;0.3;2.8;2.8" keyTimes="0;0.92;0.95;0.98;1" dur="3.6s" repeatCount="indefinite"/>
            </ellipse>
            <ellipse cx="24" cy="19.5" rx="2.3" ry="2.8" fill="#fbbf24">
              <animate attributeName="ry" values="2.8;2.8;0.3;2.8;2.8" keyTimes="0;0.92;0.95;0.98;1" dur="3.6s" repeatCount="indefinite"/>
            </ellipse>
            <!-- Cute Happy Smile -->
            <path d="M17.5 23.5 Q20 25.5 22.5 23.5" stroke="#fbbf24" stroke-width="1.4" stroke-linecap="round" fill="none"/>
          </svg>
        `;
        head.insertBefore(avatarWrap, head.firstChild);
      }

      // Inject quick-prompt chips right above .form (uses real backend send!)
      const form = sr.querySelector<HTMLElement>(".form");
      const input = sr.querySelector<HTMLTextAreaElement>("textarea");
      const sendBtn = sr.querySelector<HTMLButtonElement>(".send");
      if (form && form.parentNode && input && sendBtn && !sr.querySelector(".tf-quick-bar")) {
        const bar = document.createElement("div");
        bar.className = "tf-quick-bar";
        QUICK_PROMPTS.forEach((p) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "tf-quick-chip";
          btn.textContent = p.label;
          btn.addEventListener("click", () => {
            input.value = p.text;
            input.dispatchEvent(new Event("input", { bubbles: true }));
            sendBtn.click();
          });
          bar.appendChild(btn);
        });
        form.parentNode.insertBefore(bar, form);
      }
    };

    const hookShadowWidget = () => {
      const host = document.querySelector<HTMLElement>("[data-chat-widget]");
      if (!host || !host.shadowRoot) return false;

      const sr = host.shadowRoot;
      enhanceShadowUI(host, sr);

      const panel = sr.querySelector<HTMLElement>(".panel");
      if (panel && !panelObserver) {
        setIsChatOpen(panel.classList.contains("open"));
        panelObserver = new MutationObserver(() => {
          setIsChatOpen(panel.classList.contains("open"));
        });
        panelObserver.observe(panel, { attributes: true, attributeFilter: ["class"] });
      }

      if (!themeObserver) {
        themeObserver = new MutationObserver(() => syncThemeToHost(host));
        themeObserver.observe(document.documentElement, {
          attributes: true,
          attributeFilter: ["data-theme"],
        });
      }

      setIsWidgetReady(true);
      return true;
    };

    hookShadowWidget();
    const interval = setInterval(() => {
      if (hookShadowWidget()) {
        clearInterval(interval);
      }
    }, 250);

    const bodyObserver = new MutationObserver(() => {
      hookShadowWidget();
    });
    bodyObserver.observe(document.body, { childList: true, subtree: false });

    return () => {
      clearInterval(interval);
      bodyObserver.disconnect();
      panelObserver?.disconnect();
      themeObserver?.disconnect();
    };
  }, []);

  // 2. Proactive greeting speech bubble pops up after 1.5s (only if chat is closed)
  useEffect(() => {
    const timer = setTimeout(() => {
      const dismissed =
        typeof window !== "undefined" && sessionStorage.getItem("techiitfly_greeting_closed");
      if (!dismissed && !isChatOpen) {
        setIsGreetingVisible(true);
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, [isChatOpen]);

  // 3. Periodic extra playful flip every 14s when closed (between patrols)
  useEffect(() => {
    const flipInterval = setInterval(() => {
      if (!isChatOpen) {
        triggerFlip();
      }
    }, 14000);

    return () => clearInterval(flipInterval);
  }, [isChatOpen, triggerFlip]);

  // 4. Open/toggle the REAL backend chat panel inside Shadow DOM
  const handleToggleRealChat = () => {
    triggerFlip();
    setIsGreetingVisible(false);
    if (typeof window !== "undefined") {
      sessionStorage.setItem("techiitfly_greeting_closed", "true");
    }

    const host = document.querySelector<HTMLElement>("[data-chat-widget]");
    const shadowBubble = host?.shadowRoot?.querySelector<HTMLElement>("button.bubble");
    if (shadowBubble) {
      shadowBubble.click();
    }
  };

  const handleDismissGreeting = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsGreetingVisible(false);
    if (typeof window !== "undefined") {
      sessionStorage.setItem("techiitfly_greeting_closed", "true");
    }
  };

  return (
    <>
      {/* 1. Underlying Real Existing Chatbot Backend Script — 100% untouched */}
      <Script src={src} data-bot={bot} data-mobile-bottom="88" strategy="lazyOnload" />

      {/* 2. Single Compact 3D Animated Spider-Bot Mascot UI replacing the green circle */}
      {isWidgetReady && (
        <div
          className={`techiitfly-mascot-wrapper ${isChatOpen ? "chat-is-open" : ""}`}
          aria-label="techiitfly AI Chatbot"
        >
          {/* Proactive Speech Bubble (Greeting on Landing) */}
          {isGreetingVisible && !isChatOpen && (
            <div className="mascot-speech-bubble" onClick={handleToggleRealChat}>
              <div className="bubble-header">
                <span className="bubble-bot-tag">
                  <span className="live-sparkle">✨</span> techiitfly AI
                </span>
                <button
                  type="button"
                  className="bubble-close-btn"
                  onClick={handleDismissGreeting}
                  aria-label="Dismiss greeting"
                >
                  ✕
                </button>
              </div>
              <p className="bubble-text">
                <strong>Hi there! 👋</strong> Need any help?
              </p>
              <p className="bubble-subtext">
                Looking for a 7-day website, pricing, or custom AI chatbot? Click me to chat!
              </p>
              <div className="bubble-action-row">
                <span className="bubble-click-pill">💬 Open Chat</span>
                <span
                  className="bubble-action-flip"
                  onClick={(e) => {
                    e.stopPropagation();
                    triggerFlip();
                  }}
                  title="Watch acrobatics!"
                >
                  🤸 Do a flip!
                </span>
              </div>
              <div className="bubble-tail" />
            </div>
          )}

          {/* Glowing vertical energy trail on the right edge for Spider-Man climb */}
          {!isChatOpen && <div className="wall-climb-trail" aria-hidden="true" />}

          {/* 3. Compact Patrolling & Wall-Climbing Mini-Bot Track */}
          <div className={`mascot-patrol-track ${isChatOpen ? "parked" : ""}`}>
            <button
              type="button"
              className="mascot-character-box"
              onClick={handleToggleRealChat}
              aria-label={isChatOpen ? "Close chat" : "Open chat"}
              title={isChatOpen ? "Close chat" : "Click to chat with techiitfly AI!"}
            >
              {/* Inner animation wrapper for on-click somersault flip */}
              <div className={`mascot-anim-layer ${isFlipping ? "acrobatic-flip" : "hover-floating"}`}>
                <div className="mascot-back-glow" />
                <div className="radar-aura aura-1" />

                {/* Compact Full-Body 3D Glossy Robot SVG */}
                <AcrobaticRobotSVG />

                {/* Compact Live Pill Badge */}
                <div className="mascot-online-badge">
                  <span className="mascot-online-dot" />
                  <span className="mascot-online-label">{isChatOpen ? "OPEN" : "ASK AI"}</span>
                </div>
              </div>

              {/* Hover Tooltip (Desktop) */}
              {!isChatOpen && (
                <div className="mascot-tooltip">
                  <span>✨ Chat with AI</span>
                </div>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Scoped Styling for the 3D Mascot Robot & Speech Bubble */}
      <style jsx>{`
        /* ─── Spider-Bot Patrol Track & Right-Wall Climb ─── */
        .techiitfly-mascot-wrapper {
          --patrol-x: -115px;
          --climb-y: -145px;
          position: fixed;
          bottom: 10px;
          right: 14px;
          z-index: 2147483646;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          pointer-events: none;
        }

        .wall-climb-trail {
          position: fixed;
          right: 6px;
          bottom: 48px;
          width: 2px;
          height: 145px;
          background: linear-gradient(to top, transparent, rgba(251, 191, 36, 0.55), transparent);
          border-radius: 2px;
          pointer-events: none;
          opacity: 0;
          animation: trailGlow 13s ease-in-out infinite;
        }

        @keyframes trailGlow {
          0%, 46%, 94%, 100% {
            opacity: 0;
          }
          54%, 82% {
            opacity: 0.75;
          }
        }

        .mascot-patrol-track {
          pointer-events: auto;
          position: relative;
          z-index: 2;
          transform-origin: center center;
          animation: spiderPatrolClimb 13s ease-in-out infinite;
        }

        /* Pause cleanly on hover so clicking is effortless */
        .mascot-patrol-track:hover {
          animation-play-state: paused;
        }

        /* When chat panel is open, park neatly below the chat panel */
        .mascot-patrol-track.parked {
          animation: none !important;
          transform: translate(0, 0) rotate(0deg) !important;
        }

        @keyframes spiderPatrolClimb {
          /* 1. Start in bottom-right corner */
          0% {
            transform: translate(0px, 0px) rotate(0deg) scale(1);
          }
          /* 2. Walk Left across bottom-right zone */
          6% {
            transform: translate(-18px, -3px) rotate(-6deg) scale(1);
          }
          22% {
            transform: translate(var(--patrol-x), 0px) rotate(0deg) scale(1);
          }
          /* 3. Pause & playful bounce on the left */
          28% {
            transform: translate(var(--patrol-x), -4px) rotate(5deg) scale(1.03);
          }
          /* 4. Walk Right back to the screen edge */
          44% {
            transform: translate(0px, 0px) rotate(6deg) scale(1);
          }
          /* 5. Latch onto Right Screen Wall (Spider-Man rotation!) */
          50% {
            transform: translate(4px, -4px) rotate(-90deg) scale(1);
          }
          /* 6. Climb vertically UP the right side of the screen! */
          68% {
            transform: translate(4px, var(--climb-y)) rotate(-90deg) scale(1);
          }
          /* 7. Peek out from the wall at the top */
          74% {
            transform: translate(2px, var(--climb-y)) rotate(-78deg) scale(1.04);
          }
          /* 8. Acrobatic Spider-Man somersault dive back down! */
          87% {
            transform: translate(-14px, calc(var(--climb-y) * 0.45)) rotate(-240deg) scale(1.06);
          }
          /* 9. Cushion landing at bottom-right */
          94% {
            transform: translate(0px, 3px) rotate(-360deg) scale(1.06, 0.94);
          }
          100% {
            transform: translate(0px, 0px) rotate(-360deg) scale(1);
          }
        }

        /* ─── Proactive Speech Bubble ─── */
        .mascot-speech-bubble {
          pointer-events: auto;
          position: relative;
          z-index: 1;
          width: 300px;
          max-width: calc(100vw - 84px);
          margin-right: 54px;
          margin-bottom: 12px;
          background: rgba(20, 17, 13, 0.96);
          backdrop-filter: blur(22px);
          -webkit-backdrop-filter: blur(22px);
          border: 1.5px solid rgba(251, 191, 36, 0.45);
          border-radius: 20px;
          padding: 14px 16px 12px;
          box-shadow:
            0 18px 44px -10px rgba(0, 0, 0, 0.78),
            0 0 28px rgba(245, 158, 11, 0.22);
          cursor: pointer;
          animation: bubbleBounceIn 0.45s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
          transition: transform 0.25s ease, border-color 0.25s ease;
        }

        .mascot-speech-bubble:hover {
          transform: translateY(-4px);
          border-color: #fbbf24;
        }

        .bubble-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 6px;
        }

        .bubble-bot-tag {
          font-family: var(--font-geist-mono), monospace;
          font-size: 0.68rem;
          font-weight: 700;
          color: #fbbf24;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .live-sparkle {
          display: inline-block;
          animation: sparkleSpin 3s linear infinite;
        }

        .bubble-close-btn {
          background: transparent;
          border: none;
          color: #a39e94;
          font-size: 0.85rem;
          cursor: pointer;
          width: 22px;
          height: 22px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .bubble-close-btn:hover {
          background: rgba(243, 238, 230, 0.12);
          color: #f3eee6;
        }

        .bubble-text {
          font-family: var(--font-geist-sans), system-ui, sans-serif;
          font-size: 0.95rem;
          color: #f5f0e8;
          margin: 0 0 4px;
        }

        .bubble-subtext {
          font-family: var(--font-geist-sans), system-ui, sans-serif;
          font-size: 0.82rem;
          color: #b8b0a4;
          margin: 0 0 10px;
          line-height: 1.42;
        }

        .bubble-action-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 8px;
          border-top: 1px solid rgba(243, 238, 230, 0.08);
        }

        .bubble-click-pill {
          background: linear-gradient(135deg, rgba(251, 191, 36, 0.2), rgba(245, 158, 11, 0.14));
          color: #fbbf24;
          border: 1px solid rgba(251, 191, 36, 0.4);
          font-size: 0.76rem;
          font-weight: 600;
          padding: 3.5px 11px;
          border-radius: 12px;
        }

        .bubble-action-flip {
          font-size: 0.76rem;
          color: #a39e94;
          cursor: pointer;
          padding: 3px 8px;
          border-radius: 8px;
          transition: color 0.15s ease, background 0.15s ease;
        }

        .bubble-action-flip:hover {
          color: #fbbf24;
          background: rgba(245, 158, 11, 0.12);
        }

        .bubble-tail {
          position: absolute;
          bottom: -7px;
          right: 36px;
          width: 14px;
          height: 14px;
          background: rgba(20, 17, 13, 0.96);
          border-right: 1.5px solid rgba(251, 191, 36, 0.45);
          border-bottom: 1.5px solid rgba(251, 191, 36, 0.45);
          transform: rotate(45deg);
        }

        /* ─── Mascot Robot Character Box (Compact Size) ─── */
        .mascot-character-box {
          pointer-events: auto;
          position: relative;
          background: transparent;
          border: 0;
          padding: 0;
          cursor: pointer;
          width: 64px;
          height: 76px;
          display: flex;
          align-items: center;
          justify-content: center;
          user-select: none;
          transform-origin: center center;
          outline: none;
        }

        .mascot-anim-layer {
          position: relative;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          transform-origin: center center;
          pointer-events: none;
        }

        .mascot-back-glow {
          position: absolute;
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(251, 191, 36, 0.34) 0%, rgba(245, 158, 11, 0.08) 55%, transparent 75%);
          filter: blur(7px);
          top: 10px;
          pointer-events: none;
        }

        .hover-floating {
          animation: mascotFloat 2.6s ease-in-out infinite;
        }

        .mascot-character-box:hover .mascot-anim-layer:not(.acrobatic-flip) {
          transform: translateY(-4px) scale(1.08);
        }

        /* ─── Acrobatic Backflip ("Ulti Chhlang / Somersault") Animation ─── */
        .acrobatic-flip {
          animation: acrobaticSomersault 1.15s cubic-bezier(0.25, 1, 0.35, 1) forwards !important;
        }

        @keyframes acrobaticSomersault {
          0% {
            transform: translateY(0) rotate(0deg) scale(1);
          }
          15% {
            transform: translateY(10px) rotate(15deg) scale(0.92, 1.08);
          }
          35% {
            transform: translateY(-42px) rotate(-140deg) scale(1.15);
          }
          65% {
            transform: translateY(-54px) rotate(-280deg) scale(1.1);
          }
          85% {
            transform: translateY(-6px) rotate(-360deg) scale(1.05);
          }
          92% {
            transform: translateY(4px) rotate(-360deg) scale(1.08, 0.94);
          }
          100% {
            transform: translateY(0) rotate(-360deg) scale(1);
          }
        }

        @keyframes mascotFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-5px);
          }
        }

        /* Radar Auras */
        .radar-aura {
          position: absolute;
          width: 56px;
          height: 56px;
          border-radius: 50%;
          border: 1.5px solid rgba(251, 191, 36, 0.42);
          pointer-events: none;
          opacity: 0;
          top: 8px;
        }

        .aura-1 {
          animation: radarPulse 2.8s cubic-bezier(0.2, 0.8, 0.4, 1) infinite;
        }

        @keyframes radarPulse {
          0% {
            transform: scale(0.75);
            opacity: 0.75;
          }
          70% {
            opacity: 0.15;
          }
          100% {
            transform: scale(1.45);
            opacity: 0;
          }
        }

        /* Online Badge */
        .mascot-online-badge {
          position: absolute;
          bottom: -2px;
          background: linear-gradient(135deg, #241d14, #14100b);
          border: 1px solid rgba(251, 191, 36, 0.55);
          border-radius: 999px;
          padding: 1.5px 6px;
          display: flex;
          align-items: center;
          gap: 3.5px;
          box-shadow: 0 3px 10px rgba(0, 0, 0, 0.6), 0 0 8px rgba(245, 158, 11, 0.25);
        }

        .mascot-online-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #22c55e;
          box-shadow: 0 0 5px #22c55e;
        }

        .mascot-online-label {
          font-family: var(--font-geist-mono), monospace;
          font-size: 0.5rem;
          font-weight: 700;
          color: #fbbf24;
          letter-spacing: 0.05em;
        }

        /* Hover Tooltip */
        .mascot-tooltip {
          position: absolute;
          right: 72px;
          background: rgba(20, 17, 13, 0.96);
          backdrop-filter: blur(14px);
          border: 1px solid rgba(251, 191, 36, 0.4);
          border-radius: 20px;
          padding: 5px 12px;
          color: #f5f0e8;
          font-family: var(--font-geist-sans), system-ui, sans-serif;
          font-size: 0.78rem;
          font-weight: 600;
          white-space: nowrap;
          box-shadow: 0 10px 28px rgba(0, 0, 0, 0.55);
          opacity: 0;
          transform: translateX(10px);
          pointer-events: none;
          transition: all 0.25s ease;
        }

        .mascot-character-box:hover .mascot-tooltip {
          opacity: 1;
          transform: translateX(0);
        }

        /* ─── Tablet & Mobile Responsiveness ─── */
        @media (max-width: 1024px) {
          .techiitfly-mascot-wrapper {
            right: 12px;
          }
        }

        @media (max-width: 640px) {
          .techiitfly-mascot-wrapper {
            --patrol-x: -72px;
            --climb-y: -110px;
            bottom: 84px;
            right: 10px;
          }

          .wall-climb-trail {
            bottom: 118px;
            height: 110px;
          }

          .techiitfly-mascot-wrapper.chat-is-open {
            display: none !important;
          }

          .mascot-character-box {
            width: 56px;
            height: 68px;
          }

          .mascot-speech-bubble {
            width: calc(100vw - 74px);
            max-width: 260px;
            margin-right: 46px;
            padding: 11px 13px 10px;
          }

          .mascot-tooltip {
            display: none !important;
          }
        }

        @keyframes bubbleBounceIn {
          0% {
            opacity: 0;
            transform: translateY(20px) scale(0.9);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes sparkleSpin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .mascot-speech-bubble,
          .mascot-patrol-track,
          .wall-climb-trail,
          .mascot-character-box,
          .mascot-anim-layer,
          .radar-aura {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </>
  );
}

// ──────────────────────────────────────────────────────────────────────────
// 3D Glossy Pixar/Astro-Style Full-Body AI Robot Mascot (Arms, Legs & Jets)
// ──────────────────────────────────────────────────────────────────────────

function AcrobaticRobotSVG() {
  return (
    <svg
      width="56"
      height="68"
      viewBox="0 0 110 132"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ overflow: "visible" }}
    >
      <defs>
        {/* 3D Metallic Champagne-Gold & Titanium Shell Gradients */}
        <linearGradient id="headShell3D" x1="25" y1="12" x2="85" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fff3d6" />
          <stop offset="35%" stopColor="#f2c97d" />
          <stop offset="75%" stopColor="#c7831e" />
          <stop offset="100%" stopColor="#754509" />
        </linearGradient>

        <linearGradient id="torsoShell3D" x1="28" y1="54" x2="82" y2="98" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fce8be" />
          <stop offset="40%" stopColor="#e5a93b" />
          <stop offset="85%" stopColor="#a86410" />
          <stop offset="100%" stopColor="#5e3404" />
        </linearGradient>

        <linearGradient id="visorGlass3D" x1="30" y1="20" x2="80" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#26211b" />
          <stop offset="50%" stopColor="#120f0c" />
          <stop offset="100%" stopColor="#070605" />
        </linearGradient>

        <linearGradient id="limb3D" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f7d58b" />
          <stop offset="60%" stopColor="#c97f19" />
          <stop offset="100%" stopColor="#6b3e07" />
        </linearGradient>

        <linearGradient id="boot3D" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3d3226" />
          <stop offset="50%" stopColor="#1f1912" />
          <stop offset="100%" stopColor="#0f0c09" />
        </linearGradient>

        <radialGradient id="eyeGlowGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="55%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#d97706" />
        </radialGradient>

        <filter id="softGlow3D" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>

        <filter id="jetFlameGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>

        <filter id="dropShadow3D" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="3" floodColor="#000000" floodOpacity="0.55" />
        </filter>
      </defs>

      {/* ─── 1. LAYERED PLASMA JET FLAMES UNDER BOOTS ─── */}
      <g filter="url(#jetFlameGlow)">
        {/* Left Boot Flame */}
        <path d="M 36 106 Q 42 124 44 128 Q 46 124 52 106 Z" fill="#f59e0b" opacity="0.92">
          <animate
            attributeName="d"
            values="
              M 36 106 Q 42 120 44 126 Q 46 120 52 106 Z;
              M 36 106 Q 41 128 44 133 Q 47 128 52 106 Z;
              M 36 106 Q 42 120 44 126 Q 46 120 52 106 Z
            "
            dur="0.32s"
            repeatCount="indefinite"
          />
        </path>
        <ellipse cx="44" cy="114" rx="3.2" ry="6.5" fill="#fef08a" />

        {/* Right Boot Flame */}
        <path d="M 58 106 Q 64 124 66 128 Q 68 124 74 106 Z" fill="#f59e0b" opacity="0.92">
          <animate
            attributeName="d"
            values="
              M 58 106 Q 63 128 66 133 Q 69 128 74 106 Z;
              M 58 106 Q 64 120 66 126 Q 68 120 74 106 Z;
              M 58 106 Q 63 128 66 133 Q 69 128 74 106 Z
            "
            dur="0.32s"
            repeatCount="indefinite"
          />
        </path>
        <ellipse cx="66" cy="114" rx="3.2" ry="6.5" fill="#fef08a" />
      </g>

      {/* ─── 2. 3D LEGS & THRUSTER BOOTS ("PER") WITH WALKING/CLIMBING MOTION ─── */}
      <g filter="url(#dropShadow3D)">
        {/* Left Leg + Boot */}
        <g className="leg-left">
          <rect x="38" y="88" width="12" height="14" rx="5" fill="url(#limb3D)" stroke="#754509" strokeWidth="1" />
          <rect x="34" y="98" width="19" height="10" rx="5" fill="url(#boot3D)" stroke="#f59e0b" strokeWidth="1.5" />
          <ellipse cx="43.5" cy="100" rx="6" ry="1.5" fill="rgba(255,255,255,0.22)" />
        </g>

        {/* Right Leg + Boot */}
        <g className="leg-right">
          <rect x="60" y="88" width="12" height="14" rx="5" fill="url(#limb3D)" stroke="#754509" strokeWidth="1" />
          <rect x="57" y="98" width="19" height="10" rx="5" fill="url(#boot3D)" stroke="#f59e0b" strokeWidth="1.5" />
          <ellipse cx="66.5" cy="100" rx="6" ry="1.5" fill="rgba(255,255,255,0.22)" />
        </g>
      </g>

      {/* ─── 3. 3D ARTICULATED ARMS & HANDS ("HATH") ─── */}
      {/* Left Arm (Resting gracefully at side with glowing shoulder joint) */}
      <g filter="url(#dropShadow3D)">
        <circle cx="26" cy="63" r="5" fill="#2a2117" stroke="#fbbf24" strokeWidth="1.5" />
        <path
          d="M 24 64 Q 15 72 19 83"
          stroke="url(#limb3D)"
          strokeWidth="8.5"
          strokeLinecap="round"
          fill="none"
        />
        {/* Cute 3D Rounded Hand */}
        <circle cx="19" cy="84" r="5.5" fill="url(#boot3D)" stroke="#fbbf24" strokeWidth="1.5" />
        <circle cx="19" cy="84" r="2.2" fill="#fbbf24" />
      </g>

      {/* Right Arm (ANIMATED WAVING 👋) */}
      <g className="waving-arm" filter="url(#dropShadow3D)">
        <circle cx="84" cy="63" r="5" fill="#2a2117" stroke="#fbbf24" strokeWidth="1.5" />
        <path
          d="M 86 62 Q 96 52 94 38"
          stroke="url(#limb3D)"
          strokeWidth="8.5"
          strokeLinecap="round"
          fill="none"
        />
        {/* Cute Waving Hand with Glowing Palm Core */}
        <circle cx="94" cy="36" r="6" fill="url(#boot3D)" stroke="#fbbf24" strokeWidth="1.5" />
        <circle cx="94" cy="36" r="2.5" fill="#fef08a" filter="url(#softGlow3D)" />
        {/* Friendly Rounded Fingers */}
        <line x1="90.5" y1="30" x2="88.5" y2="25.5" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="94" y1="29" x2="94" y2="24" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="97.5" y1="30.5" x2="99.5" y2="26" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* ─── 4. CHUBBY 3D TORSO CHASSIS + ARC CORE ─── */}
      <g filter="url(#dropShadow3D)">
        {/* Neck Collar */}
        <rect x="44" y="49" width="22" height="8" rx="4" fill="#2a2117" stroke="#c7831e" strokeWidth="1" />
        {/* Rounded Chest Shell */}
        <rect
          x="28"
          y="54"
          width="54"
          height="38"
          rx="17"
          fill="url(#torsoShell3D)"
          stroke="#fff3d6"
          strokeWidth="1.2"
        />
        {/* Top Chest Specular Highlight */}
        <path
          d="M 38 58 Q 55 55 72 58"
          stroke="rgba(255, 255, 255, 0.55)"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
        {/* Dark Chest Core Housing */}
        <circle cx="55" cy="73" r="11.5" fill="#17120c" stroke="#754509" strokeWidth="1.5" />
        <circle cx="55" cy="73" r="8" fill="#fbbf24" filter="url(#softGlow3D)">
          <animate attributeName="opacity" values="0.78;1;0.78" dur="2s" repeatCount="indefinite" />
        </circle>
        <text
          x="55"
          y="77"
          textAnchor="middle"
          fontSize="10"
          fontWeight="800"
          fill="#17120c"
          fontFamily="system-ui, sans-serif"
        >
          T
        </text>
      </g>

      {/* ─── 5. CUTE 3D ROBOT HEAD & GLOSSY VISOR ─── */}
      <g filter="url(#dropShadow3D)">
        {/* Glowing Antenna Beacon */}
        <line x1="55" y1="5" x2="55" y2="15" stroke="#fbbf24" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="55" cy="5.5" r="4.8" fill="#fef08a" filter="url(#softGlow3D)">
          <animate attributeName="r" values="3.8;5.4;3.8" dur="1.6s" repeatCount="indefinite" />
        </circle>

        {/* Side 3D Headphone Ear Pods */}
        <rect x="19" y="24" width="7" height="16" rx="3.5" fill="url(#boot3D)" stroke="#fbbf24" strokeWidth="1.5" />
        <rect x="84" y="24" width="7" height="16" rx="3.5" fill="url(#boot3D)" stroke="#fbbf24" strokeWidth="1.5" />

        {/* Main 3D Rounded Helmet */}
        <rect
          x="24"
          y="13"
          width="62"
          height="40"
          rx="18"
          fill="url(#headShell3D)"
          stroke="#fff3d6"
          strokeWidth="1.4"
        />

        {/* Helmet Forehead Gloss Highlight */}
        <path
          d="M 35 17 Q 55 14 75 17"
          stroke="rgba(255, 255, 255, 0.65)"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Glossy Dark Glass Visor Screen */}
        <rect
          x="30"
          y="19"
          width="50"
          height="28"
          rx="12"
          fill="url(#visorGlass3D)"
          stroke="#fbbf24"
          strokeWidth="1.5"
        />

        {/* Diagonal Glass Visor Shine */}
        <path
          d="M 35 23 Q 46 21 58 22"
          stroke="rgba(255, 255, 255, 0.25)"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />

        {/* Big Cute Expressive Glowing Eyes with Eye-Shine & Blink */}
        <g>
          {/* Left Eye */}
          <ellipse cx="44" cy="31.5" rx="4.5" ry="6" fill="url(#eyeGlowGrad)" filter="url(#softGlow3D)">
            <animate
              attributeName="ry"
              values="6;6;0.6;6;6"
              keyTimes="0;0.92;0.95;0.98;1"
              dur="3.8s"
              repeatCount="indefinite"
            />
          </ellipse>
          <circle cx="42.5" cy="29.5" r="1.4" fill="#ffffff" opacity="0.85" />

          {/* Right Eye */}
          <ellipse cx="66" cy="31.5" rx="4.5" ry="6" fill="url(#eyeGlowGrad)" filter="url(#softGlow3D)">
            <animate
              attributeName="ry"
              values="6;6;0.6;6;6"
              keyTimes="0;0.92;0.95;0.98;1"
              dur="3.8s"
              repeatCount="indefinite"
            />
          </ellipse>
          <circle cx="64.5" cy="29.5" r="1.4" fill="#ffffff" opacity="0.85" />
        </g>

        {/* Friendly Glowing Smile */}
        <path
          d="M 49 40.5 Q 55 44.5 61 40.5"
          stroke="#fbbf24"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      <style>{`
        .waving-arm {
          transform-origin: 84px 63px;
          animation: waveArm 2s ease-in-out infinite;
        }

        .leg-left {
          transform-origin: 44px 88px;
          animation: walkStepA 0.75s ease-in-out infinite;
        }

        .leg-right {
          transform-origin: 66px 88px;
          animation: walkStepB 0.75s ease-in-out infinite;
        }

        @keyframes waveArm {
          0%, 100% {
            transform: rotate(0deg);
          }
          25% {
            transform: rotate(-16deg);
          }
          75% {
            transform: rotate(12deg);
          }
        }

        @keyframes walkStepA {
          0%, 100% { transform: rotate(-10deg) translateY(0); }
          50% { transform: rotate(10deg) translateY(-2px); }
        }

        @keyframes walkStepB {
          0%, 100% { transform: rotate(10deg) translateY(-2px); }
          50% { transform: rotate(-10deg) translateY(0); }
        }
      `}</style>
    </svg>
  );
}
