"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import {
  BOT_PERSONAS,
  getPersonaFromPath,
  getPageQuickPrompts,
  buildShadowWidgetCss,
  type BotPersonaId,
} from "./botPersonas";
import { BotCostumeSVG, getMiniAvatarSvgHtml } from "./BotCostumeSVG";

// Current chatbot backend address.
const DEFAULT_SRC = "https://api.20-207-206-183.sslip.io/widget.js";
const DEFAULT_BOT = "b_3IN9gIHVdIavk6fz";

const SECTION_REACTIONS: { selector: string; note: string }[] = [
  { selector: "#work", note: "Built in 7 days! 👀" },
  { selector: "#ai-chatbot", note: "That's me being built! 🤖" },
  { selector: "#services", note: "Websites, Apps & AI ⚡" },
  { selector: "#comparison", note: "Zero hidden fees 💰" },
  { selector: "#pricing", note: "Fixed transparent pricing 💰" },
  { selector: "#faq", note: "Any question? Ask me! 💬" },
  { selector: "footer", note: "Ready to launch in 7 days? 🚀" },
];

export default function ChatWidget() {
  const src = process.env.NEXT_PUBLIC_CHAT_WIDGET_SRC || DEFAULT_SRC;
  const bot = process.env.NEXT_PUBLIC_CHAT_BOT_ID || DEFAULT_BOT;
  const pathname = usePathname();

  const [isWidgetReady, setIsWidgetReady] = useState(false);
  const [isGreetingVisible, setIsGreetingVisible] = useState(false);
  const [isFlipping, setIsFlipping] = useState(false);
  const [isEmoting, setIsEmoting] = useState(false);
  const [isTransforming, setIsTransforming] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Interactive states
  const [isLightMode, setIsLightMode] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isCtaExcited, setIsCtaExcited] = useState(false);
  const [isSleepy, setIsSleepy] = useState(false);
  const [isJetBoosting, setIsJetBoosting] = useState(false);
  const [microNote, setMicroNote] = useState<string | null>(null);

  const [selectedPersonaId, setSelectedPersonaId] = useState<BotPersonaId>(() =>
    getPersonaFromPath(pathname)
  );
  const [hoverPreviewId, setHoverPreviewId] = useState<BotPersonaId | null>(null);

  const activePersonaId = hoverPreviewId || selectedPersonaId;
  const hasBottomPill = Boolean(pathname?.includes("dentist"));
  const persona = BOT_PERSONAS[activePersonaId];

  const wrapperRef = useRef<HTMLDivElement>(null);
  const mascotBtnRef = useRef<HTMLButtonElement>(null);
  const personaRef = useRef(persona);
  personaRef.current = persona;
  const prevPersonaIdRef = useRef<BotPersonaId>(activePersonaId);
  const microNoteTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const seenSectionsRef = useRef<Set<string>>(new Set());
  const isSleepyRef = useRef(false);
  isSleepyRef.current = isSleepy;

  const showMicroNote = useCallback((text: string, duration = 2600) => {
    setMicroNote(text);
    if (microNoteTimerRef.current) clearTimeout(microNoteTimerRef.current);
    microNoteTimerRef.current = setTimeout(() => {
      setMicroNote(null);
    }, duration);
  }, []);

  const triggerFlip = useCallback(() => {
    setIsFlipping((prev) => {
      if (prev) return prev;
      setTimeout(() => {
        setIsFlipping(false);
      }, 1200);
      return true;
    });
  }, []);

  const triggerEmote = useCallback(() => {
    setIsEmoting(true);
    setTimeout(() => {
      setIsEmoting(false);
    }, 1700);
  }, []);

  // Automatically switch costume when navigating to a new route
  useEffect(() => {
    const routePersona = getPersonaFromPath(pathname);
    setSelectedPersonaId(routePersona);
    setHoverPreviewId(null);
    seenSectionsRef.current.clear();
  }, [pathname]);

  // Costume Transformation Sparkle Poof when persona changes
  useEffect(() => {
    if (prevPersonaIdRef.current !== activePersonaId) {
      prevPersonaIdRef.current = activePersonaId;
      setIsTransforming(true);
      triggerEmote();
      const t = setTimeout(() => setIsTransforming(false), 950);
      return () => clearTimeout(t);
    }
  }, [activePersonaId, triggerEmote]);

  // Live hover preview on industry links + CTA excitement detection
  useEffect(() => {
    if (typeof window === "undefined") return;

    const isCtaElement = (el: HTMLElement | null) => {
      if (!el) return false;
      const linkOrBtn = el.closest("a, button") as HTMLElement | null;
      if (!linkOrBtn || wrapperRef.current?.contains(linkOrBtn)) return false;
      const href = (linkOrBtn.getAttribute("href") || "").toLowerCase();
      const txt = (linkOrBtn.textContent || "").toLowerCase();
      return (
        href.includes("cal.com") ||
        href.includes("wa.me") ||
        href.includes("/pricing") ||
        txt.includes("book") ||
        txt.includes("consultation")
      );
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (anchor) {
        const href = anchor.getAttribute("href") || "";
        const matched = getPersonaFromPath(href);
        if (matched !== "tech") {
          setHoverPreviewId(matched);
        }
      }
      if (isCtaElement(target)) {
        setIsCtaExcited(true);
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (anchor) {
        const href = anchor.getAttribute("href") || "";
        if (getPersonaFromPath(href) !== "tech") {
          setHoverPreviewId(null);
        }
      }
      if (isCtaElement(target)) {
        setIsCtaExcited(false);
      }
    };

    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);
    return () => {
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
    };
  }, []);

  // 60fps Cursor-Tracking Eyes (zero React re-renders via CSS custom properties)
  useEffect(() => {
    if (typeof window === "undefined") return;
    let rafId: number | null = null;

    const handleMouseMove = (e: MouseEvent) => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        if (!wrapperRef.current || !mascotBtnRef.current) return;
        const rect = mascotBtnRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height * 0.32;
        const dx = e.clientX - centerX;
        const dy = e.clientY - centerY;
        const dist = Math.hypot(dx, dy) || 1;
        const maxPull = Math.min(1, dist / 260);
        const eyeX = ((dx / dist) * 2.8 * maxPull).toFixed(2);
        const eyeY = ((dy / dist) * 2.0 * maxPull).toFixed(2);
        wrapperRef.current.style.setProperty("--eye-x", `${eyeX}px`);
        wrapperRef.current.style.setProperty("--eye-y", `${eyeY}px`);
      });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  // Idle "Sleepy (20s) -> Wake Up" Detection
  useEffect(() => {
    if (typeof window === "undefined") return;
    let idleTimer: ReturnType<typeof setTimeout>;

    const resetIdle = () => {
      if (isSleepyRef.current) {
        setIsSleepy(false);
        showMicroNote("Wide awake! ⚡", 1600);
      }
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        if (!isChatOpen) {
          setIsSleepy(true);
        }
      }, 20000);
    };

    resetIdle();
    window.addEventListener("mousemove", resetIdle, { passive: true });
    window.addEventListener("scroll", resetIdle, { passive: true });
    window.addEventListener("keydown", resetIdle, { passive: true });
    window.addEventListener("touchstart", resetIdle, { passive: true });

    return () => {
      clearTimeout(idleTimer);
      window.removeEventListener("mousemove", resetIdle);
      window.removeEventListener("scroll", resetIdle);
      window.removeEventListener("keydown", resetIdle);
      window.removeEventListener("touchstart", resetIdle);
    };
  }, [isChatOpen, showMicroNote]);

  // Scroll Velocity Jet-Boost + Section-Aware Smart Micro-Reactions
  useEffect(() => {
    if (typeof window === "undefined") return;
    let lastY = window.scrollY;
    let boostTimer: ReturnType<typeof setTimeout> | null = null;
    let throttleTimer: ReturnType<typeof setTimeout> | null = null;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = Math.abs(currentY - lastY);
      lastY = currentY;

      if (delta > 16) {
        setIsJetBoosting(true);
        if (boostTimer) clearTimeout(boostTimer);
        boostTimer = setTimeout(() => setIsJetBoosting(false), 450);
      }

      if (throttleTimer) return;
      throttleTimer = setTimeout(() => {
        throttleTimer = null;
        if (isChatOpen || isGreetingVisible || isSleepyRef.current) return;

        const midViewport = window.innerHeight * 0.55;
        for (const item of SECTION_REACTIONS) {
          if (seenSectionsRef.current.has(item.selector)) continue;
          const el = document.querySelector(item.selector);
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          if (rect.top <= midViewport && rect.bottom >= 140) {
            seenSectionsRef.current.add(item.selector);
            showMicroNote(item.note, 2600);
            break;
          }
        }
      }, 180);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (boostTimer) clearTimeout(boostTimer);
      if (throttleTimer) clearTimeout(throttleTimer);
    };
  }, [isChatOpen, isGreetingVisible, showMicroNote]);

  // Sync theme, avatar, CSS & page-aware quick-prompts inside Shadow DOM
  const syncShadowDomWithPersona = useCallback(
    (p: typeof persona) => {
      const host = document.querySelector<HTMLElement>("[data-chat-widget]");
      if (!host || !host.shadowRoot) return false;
      const sr = host.shadowRoot;

      const currentTheme = document.documentElement.getAttribute("data-theme") || "dark";
      setIsLightMode(currentTheme === "light");
      host.setAttribute("data-theme", currentTheme);
      host.setAttribute(
        "data-bottom-offset",
        window.location.pathname.includes("dentist") ? "true" : "false"
      );

      let styleEl = sr.getElementById("techiitfly-hide-native-bubble") as HTMLStyleElement | null;
      if (!styleEl) {
        styleEl = document.createElement("style");
        styleEl.id = "techiitfly-hide-native-bubble";
        sr.appendChild(styleEl);
      }
      styleEl.textContent = buildShadowWidgetCss(p);

      const head = sr.querySelector<HTMLElement>(".head");
      if (head) {
        let avatarWrap = sr.querySelector<HTMLElement>(".tf-head-avatar");
        if (!avatarWrap) {
          avatarWrap = document.createElement("div");
          avatarWrap.className = "tf-head-avatar";
          head.insertBefore(avatarWrap, head.firstChild);
        }
        avatarWrap.innerHTML = getMiniAvatarSvgHtml(p);
      }

      const form = sr.querySelector<HTMLElement>(".form");
      const input = sr.querySelector<HTMLTextAreaElement>("textarea");
      const sendBtn = sr.querySelector<HTMLButtonElement>(".send");
      if (form && form.parentNode && input && sendBtn) {
        let bar = sr.querySelector<HTMLElement>(".tf-quick-bar");
        if (!bar) {
          bar = document.createElement("div");
          bar.className = "tf-quick-bar";
          form.parentNode.insertBefore(bar, form);
        }
        bar.innerHTML = "";
        const prompts = getPageQuickPrompts(window.location.pathname, p);
        prompts.forEach((qp) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "tf-quick-chip";
          btn.textContent = qp.label;
          btn.addEventListener("click", () => {
            input.value = qp.text;
            input.dispatchEvent(new Event("input", { bubbles: true }));
            sendBtn.click();
          });
          bar!.appendChild(btn);
        });
      }

      return true;
    },
    []
  );

  // Connect to [data-chat-widget] Shadow DOM & watch Light/Dark theme changes
  useEffect(() => {
    if (typeof window === "undefined") return;

    let panelObserver: MutationObserver | null = null;
    let themeObserver: MutationObserver | null = null;

    const hookShadowWidget = () => {
      const host = document.querySelector<HTMLElement>("[data-chat-widget]");
      if (!host || !host.shadowRoot) return false;

      syncShadowDomWithPersona(personaRef.current);

      const sr = host.shadowRoot;
      const panel = sr.querySelector<HTMLElement>(".panel");
      if (panel && !panelObserver) {
        setIsChatOpen(panel.classList.contains("open"));
        panelObserver = new MutationObserver(() => {
          setIsChatOpen(panel.classList.contains("open"));
        });
        panelObserver.observe(panel, { attributes: true, attributeFilter: ["class"] });
      }

      if (!themeObserver) {
        themeObserver = new MutationObserver(() => syncShadowDomWithPersona(personaRef.current));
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
  }, [syncShadowDomWithPersona]);

  // Also watch Light/Dark theme before Shadow DOM mounts
  useEffect(() => {
    if (typeof window === "undefined") return;
    const updateTheme = () => {
      setIsLightMode(document.documentElement.getAttribute("data-theme") === "light");
    };
    updateTheme();
    const obs = new MutationObserver(updateTheme);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => obs.disconnect();
  }, []);

  // Click/tap anywhere outside the chat panel or mascot closes the chat (desktop, tablet, mobile)
  useEffect(() => {
    if (typeof window === "undefined" || !isChatOpen) return;

    const handleOutsideClick = (e: MouseEvent) => {
      const host = document.querySelector<HTMLElement>("[data-chat-widget]");
      const sr = host?.shadowRoot;
      const panel = sr?.querySelector<HTMLElement>(".panel");
      if (!panel || !panel.classList.contains("open")) return;

      const path = typeof e.composedPath === "function" ? e.composedPath() : [];
      const clickedInsidePanel = path.includes(panel);
      const clickedMascot = wrapperRef.current
        ? path.includes(wrapperRef.current) ||
          (e.target instanceof Node && wrapperRef.current.contains(e.target))
        : false;

      if (!clickedInsidePanel && !clickedMascot) {
        const shadowBubble = sr?.querySelector<HTMLElement>("button.bubble");
        shadowBubble?.click();
      }
    };

    document.addEventListener("click", handleOutsideClick, true);
    return () => {
      document.removeEventListener("click", handleOutsideClick, true);
    };
  }, [isChatOpen]);

  // Re-sync Shadow DOM when route, persona, or bottom offset changes
  useEffect(() => {
    if (isWidgetReady) {
      syncShadowDomWithPersona(persona);
    }
  }, [persona, hasBottomPill, pathname, isWidgetReady, syncShadowDomWithPersona]);

  // Proactive greeting speech bubble pops up after 1.5s on larger screens.
  // On phones it covers the page's own buttons, so it waits 15s and hides itself after 9s.
  useEffect(() => {
    const isPhone = typeof window !== "undefined" && window.matchMedia("(max-width: 640px)").matches;
    const timer = setTimeout(() => {
      const dismissed =
        typeof window !== "undefined" && sessionStorage.getItem("techiitfly_greeting_closed");
      if (!dismissed && !isChatOpen) {
        setIsGreetingVisible(true);
      }
    }, isPhone ? 15000 : 1500);

    return () => clearTimeout(timer);
  }, [isChatOpen]);

  useEffect(() => {
    if (!isGreetingVisible || typeof window === "undefined") return;
    if (!window.matchMedia("(max-width: 640px)").matches) return;
    const hide = setTimeout(() => setIsGreetingVisible(false), 9000);
    return () => clearTimeout(hide);
  }, [isGreetingVisible]);

  // Periodic playful flip every 14s when closed & awake
  useEffect(() => {
    const flipInterval = setInterval(() => {
      if (!isChatOpen && !isSleepyRef.current) {
        triggerFlip();
      }
    }, 14000);

    return () => clearInterval(flipInterval);
  }, [isChatOpen, triggerFlip]);

  // Open/toggle the REAL backend chat panel inside Shadow DOM
  const handleToggleRealChat = () => {
    triggerFlip();
    setIsGreetingVisible(false);
    setMicroNote(null);
    setIsSleepy(false);
    if (typeof window !== "undefined") {
      sessionStorage.setItem("techiitfly_greeting_closed", "true");
    }

    const host = document.querySelector<HTMLElement>("[data-chat-widget]");
    const shadowBubble = host?.shadowRoot?.querySelector<HTMLElement>("button.bubble");
    if (shadowBubble) {
      shadowBubble.click();
    }
  };

  const handleDoubleClickBot = (e: React.MouseEvent) => {
    e.stopPropagation();
    triggerFlip();
    triggerEmote();
    showMicroNote("High five! 🙌", 1800);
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

      {/* 2. Single Adaptive Interactive Spider-Bot UI */}
      {isWidgetReady && (
        <div
          ref={wrapperRef}
          className={`techiitfly-mascot-wrapper ${isChatOpen ? "chat-is-open" : ""} ${
            hasBottomPill ? "has-bottom-pill" : ""
          }`}
          style={
            {
              "--bot-accent": persona.accent,
              "--bot-accent-bright": persona.accentBright,
              "--bot-accent-dim": persona.accentDim,
              "--bot-accent-glow": persona.accentGlow,
            } as React.CSSProperties
          }
          aria-label="TechIITFly AI Chatbot"
        >
          {/* Scroll / Wake-Up / High-Five Micro-Reaction Pill */}
          {microNote && !isGreetingVisible && !isChatOpen && (
            <div className="micro-reaction-pill" onClick={handleToggleRealChat}>
              <span>{microNote}</span>
            </div>
          )}

          {/* Proactive Greeting Speech Bubble (Adapts to active category!) */}
          {isGreetingVisible && !isChatOpen && (
            <div className="mascot-speech-bubble" onClick={handleToggleRealChat}>
              <div className="bubble-header">
                <span className="bubble-bot-tag">
                  <span className="live-sparkle">{persona.emoji}</span> TechIITFly • {persona.badge}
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
                <strong>{persona.greetingTitle}</strong>
              </p>
              <p className="bubble-subtext">{persona.greetingSub}</p>
              <div className="bubble-action-row">
                <span className="bubble-click-pill">💬 Open Chat</span>
                <button
                  type="button"
                  className="bubble-action-flip"
                  onClick={(e) => {
                    e.stopPropagation();
                    triggerFlip();
                    triggerEmote();
                  }}
                  title="Do a backflip & emote!"
                >
                  🤸 Do a flip!
                </button>
              </div>
              <div className="bubble-tail" />
            </div>
          )}

          {/* Glowing vertical energy trail on the right edge for Spider-Man climb */}
          {!isChatOpen && !isSleepy && <div className="wall-climb-trail" aria-hidden="true" />}

          {/* Patrolling & Wall-Climbing Mascot */}
          <div className={`mascot-patrol-track ${isChatOpen || isSleepy ? "parked" : ""}`}>
            <button
              ref={mascotBtnRef}
              type="button"
              className="mascot-character-box"
              onClick={handleToggleRealChat}
              onDoubleClick={handleDoubleClickBot}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              aria-label={isChatOpen ? "Close chat" : "Open chat"}
              title={isChatOpen ? "Close chat" : "Click to chat with TechIITFly AI!"}
            >
              {/* Sleepy floating Zzz */}
              {isSleepy && !isChatOpen && (
                <div className="sleep-zzz" aria-hidden="true">
                  <span className="z-1">z</span>
                  <span className="z-2">Z</span>
                  <span className="z-3">z</span>
                </div>
              )}

              {/* Costume Transformation Poof Ring */}
              {isTransforming && <div className="transform-poof-ring" aria-hidden="true" />}

              {/* Celebratory Floating Emote Burst */}
              {isEmoting && (
                <div className="emote-burst" aria-hidden="true">
                  {persona.emoteIcons.map((ico, idx) => (
                    <span key={idx} className={`emote-particle p-${idx}`}>
                      {ico}
                    </span>
                  ))}
                </div>
              )}

              <div
                className={`mascot-anim-layer ${
                  isFlipping ? "acrobatic-flip" : "hover-floating"
                }`}
              >
                <div className="mascot-back-glow" />
                <div className="radar-aura aura-1" />

                <BotCostumeSVG
                  persona={persona}
                  isEmoting={isEmoting}
                  isLightMode={isLightMode}
                  isHovered={isHovered}
                  isCtaExcited={isCtaExcited}
                  isSleepy={isSleepy}
                  isJetBoosting={isJetBoosting}
                />

                <div className="mascot-online-badge">
                  <span className="mascot-online-dot" />
                  <span className="mascot-online-label">
                    {isChatOpen ? "OPEN" : isSleepy ? "SLEEP" : persona.actionLabel}
                  </span>
                </div>
              </div>

              {!isChatOpen && (
                <div className="mascot-tooltip">
                  <span>
                    {persona.emoji} {persona.shortLabel} • Click to Chat
                  </span>
                </div>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Scoped Styling for Adaptive & Interactive Spider-Bot */}
      <style jsx>{`
        .techiitfly-mascot-wrapper {
          --patrol-x: -88px;
          --climb-y: -142px;
          --eye-x: 0px;
          --eye-y: 0px;
          position: fixed;
          bottom: 10px;
          right: 14px;
          z-index: 2147483646;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          pointer-events: none;
        }

        .techiitfly-mascot-wrapper.has-bottom-pill {
          bottom: 68px;
        }

        /* ─── Scroll / Wake / High-Five Micro-Reaction Pill ─── */
        .micro-reaction-pill {
          pointer-events: auto;
          cursor: pointer;
          margin-right: 48px;
          margin-bottom: 8px;
          background: rgba(20, 17, 13, 0.94);
          backdrop-filter: blur(14px);
          border: 1.5px solid var(--bot-accent-glow);
          border-radius: 999px;
          padding: 6px 13px;
          color: #f5f0e8;
          font-family: var(--font-geist-sans), system-ui, sans-serif;
          font-size: 0.78rem;
          font-weight: 600;
          box-shadow: 0 10px 26px rgba(28, 18, 6, 0.55), 0 0 16px var(--bot-accent-dim);
          animation: bubbleBounceIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
          white-space: nowrap;
        }

        /* ─── Sleepy Zzz Animation ─── */
        .sleep-zzz {
          position: absolute;
          top: -12px;
          right: 4px;
          pointer-events: none;
          z-index: 12;
          font-family: var(--font-geist-mono), monospace;
          font-weight: 700;
          color: var(--bot-accent-bright);
        }

        .sleep-zzz span {
          position: absolute;
          opacity: 0;
          animation: zzzFloat 2.6s ease-in-out infinite;
        }

        .sleep-zzz .z-1 { font-size: 0.75rem; animation-delay: 0s; right: 0; }
        .sleep-zzz .z-2 { font-size: 0.8rem; animation-delay: 0.7s; right: -7px; }
        .sleep-zzz .z-3 { font-size: 0.95rem; animation-delay: 1.4s; right: -14px; }

        @keyframes zzzFloat {
          0% { opacity: 0; transform: translate(0, 4px) scale(0.7); }
          35% { opacity: 0.95; }
          100% { opacity: 0; transform: translate(8px, -22px) scale(1.1); }
        }

        /* ─── Transformation Poof Ring ─── */
        .transform-poof-ring {
          position: absolute;
          inset: -10px;
          border-radius: 50%;
          background: radial-gradient(circle, var(--bot-accent-bright) 0%, var(--bot-accent-dim) 45%, transparent 72%);
          pointer-events: none;
          z-index: 9;
          animation: poofBurst 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes poofBurst {
          0% { transform: scale(0.3); opacity: 0.95; }
          55% { transform: scale(1.45); opacity: 0.55; }
          100% { transform: scale(1.9); opacity: 0; }
        }

        /* ─── Spider-Bot Patrol Track & Right-Wall Climb ─── */
        .wall-climb-trail {
          position: fixed;
          right: 6px;
          bottom: 48px;
          width: 2px;
          height: 142px;
          background: linear-gradient(to top, transparent, var(--bot-accent-bright), transparent);
          border-radius: 2px;
          pointer-events: none;
          opacity: 0;
          animation: trailGlow 13s ease-in-out infinite;
        }

        @keyframes trailGlow {
          0%, 46%, 94%, 100% { opacity: 0; }
          54%, 82% { opacity: 0.75; }
        }

        .mascot-patrol-track {
          pointer-events: auto;
          position: relative;
          z-index: 2;
          transform-origin: center center;
          animation: spiderPatrolClimb 13s ease-in-out infinite;
        }

        .mascot-patrol-track:hover {
          animation-play-state: paused;
        }

        .mascot-patrol-track.parked {
          animation: none !important;
          transform: translate(0, 0) rotate(0deg) !important;
        }

        @keyframes spiderPatrolClimb {
          0% { transform: translate(0px, 0px) rotate(0deg) scale(1); }
          6% { transform: translate(-18px, -3px) rotate(-6deg) scale(1); }
          22% { transform: translate(var(--patrol-x), 0px) rotate(0deg) scale(1); }
          28% { transform: translate(var(--patrol-x), -4px) rotate(5deg) scale(1.03); }
          44% { transform: translate(0px, 0px) rotate(6deg) scale(1); }
          50% { transform: translate(4px, -4px) rotate(-90deg) scale(1); }
          68% { transform: translate(4px, var(--climb-y)) rotate(-90deg) scale(1); }
          74% { transform: translate(2px, var(--climb-y)) rotate(-78deg) scale(1.04); }
          87% { transform: translate(-14px, calc(var(--climb-y) * 0.45)) rotate(-240deg) scale(1.06); }
          94% { transform: translate(0px, 3px) rotate(-360deg) scale(1.06, 0.94); }
          100% { transform: translate(0px, 0px) rotate(-360deg) scale(1); }
        }

        /* ─── Emote Particle Burst ─── */
        .emote-burst {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 10;
        }

        .emote-particle {
          position: absolute;
          left: 50%;
          top: 20%;
          font-size: 0.95rem;
          animation: emoteFloat 1.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .emote-particle.p-0 { --tx: -28px; --ty: -46px; animation-delay: 0s; }
        .emote-particle.p-1 { --tx: 24px; --ty: -52px; animation-delay: 0.08s; }
        .emote-particle.p-2 { --tx: -12px; --ty: -62px; animation-delay: 0.14s; }
        .emote-particle.p-3 { --tx: 14px; --ty: -38px; animation-delay: 0.2s; }

        @keyframes emoteFloat {
          0% { opacity: 0; transform: translate(-50%, 0) scale(0.5); }
          25% { opacity: 1; transform: translate(calc(-50% + var(--tx) * 0.4), calc(var(--ty) * 0.4)) scale(1.15); }
          100% { opacity: 0; transform: translate(calc(-50% + var(--tx)), var(--ty)) scale(0.8); }
        }

        /* ─── Proactive Speech Bubble ─── */
        .mascot-speech-bubble {
          pointer-events: auto;
          position: relative;
          z-index: 1;
          width: 306px;
          max-width: calc(100vw - 84px);
          margin-right: 54px;
          margin-bottom: 12px;
          background: rgba(20, 17, 13, 0.96);
          backdrop-filter: blur(22px);
          -webkit-backdrop-filter: blur(22px);
          border: 1.5px solid var(--bot-accent-glow);
          border-radius: 20px;
          padding: 13px 15px 11px;
          box-shadow: 0 18px 44px -10px rgba(28, 18, 6, 0.78), 0 0 28px var(--bot-accent-dim);
          cursor: pointer;
          animation: bubbleBounceIn 0.45s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
          transition: transform 0.25s ease, border-color 0.25s ease;
        }

        .mascot-speech-bubble:hover {
          transform: translateY(-4px);
          border-color: var(--bot-accent-bright);
        }

        .bubble-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 6px;
        }

        .bubble-bot-tag {
          font-family: var(--font-geist-mono), monospace;
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--bot-accent-bright);
          text-transform: uppercase;
          letter-spacing: 0.08em;
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .live-sparkle {
          display: inline-block;
        }

        .bubble-close-btn {
          background: transparent;
          border: none;
          color: #a39e94;
          font-size: 0.85rem;
          cursor: pointer;
          width: 36px;
          height: 36px;
          margin: -7px -7px -7px 0;
          border-radius: 8px;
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
          font-size: 0.92rem;
          color: #f5f0e8;
          margin: 0 0 4px;
        }

        .bubble-subtext {
          font-family: var(--font-geist-sans), system-ui, sans-serif;
          font-size: 0.8rem;
          color: #b8b0a4;
          margin: 0 0 10px;
          line-height: 1.4;
        }

        .bubble-action-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 8px;
          border-top: 1px solid rgba(243, 238, 230, 0.08);
          gap: 6px;
        }

        .bubble-click-pill {
          background: var(--bot-accent-dim);
          color: var(--bot-accent-bright);
          border: 1px solid var(--bot-accent-glow);
          font-size: 0.75rem;
          font-weight: 600;
          padding: 3.5px 10px;
          border-radius: 12px;
          white-space: nowrap;
        }

        .bubble-action-flip {
          background: transparent;
          border: 0;
          font-size: 0.75rem;
          color: #b8b0a4;
          cursor: pointer;
          padding: 8px 8px;
          margin: -5px -2px;
          min-height: 34px;
          border-radius: 8px;
          transition: color 0.15s ease, background 0.15s ease;
          white-space: nowrap;
        }

        .bubble-action-flip:hover {
          color: var(--bot-accent-bright);
          background: var(--bot-accent-dim);
        }

        .bubble-tail {
          position: absolute;
          bottom: -7px;
          right: 26px;
          width: 14px;
          height: 14px;
          background: rgba(20, 17, 13, 0.96);
          border-right: 1.5px solid var(--bot-accent-glow);
          border-bottom: 1.5px solid var(--bot-accent-glow);
          transform: rotate(45deg);
        }

        /* ─── Mascot Robot Character Box ─── */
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
          background: radial-gradient(circle, var(--bot-accent-glow) 0%, var(--bot-accent-dim) 55%, transparent 75%);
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

        .acrobatic-flip {
          animation: acrobaticSomersault 1.15s cubic-bezier(0.25, 1, 0.35, 1) forwards !important;
        }

        @keyframes acrobaticSomersault {
          0% { transform: translateY(0) rotate(0deg) scale(1); }
          15% { transform: translateY(10px) rotate(15deg) scale(0.92, 1.08); }
          35% { transform: translateY(-42px) rotate(-140deg) scale(1.15); }
          65% { transform: translateY(-54px) rotate(-280deg) scale(1.1); }
          85% { transform: translateY(-6px) rotate(-360deg) scale(1.05); }
          92% { transform: translateY(4px) rotate(-360deg) scale(1.08, 0.94); }
          100% { transform: translateY(0) rotate(-360deg) scale(1); }
        }

        @keyframes mascotFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }

        .radar-aura {
          position: absolute;
          width: 56px;
          height: 56px;
          border-radius: 50%;
          border: 1.5px solid var(--bot-accent-glow);
          pointer-events: none;
          opacity: 0;
          top: 8px;
        }

        .aura-1 {
          animation: radarPulse 2.8s cubic-bezier(0.2, 0.8, 0.4, 1) infinite;
        }

        @keyframes radarPulse {
          0% { transform: scale(0.75); opacity: 0.75; }
          70% { opacity: 0.15; }
          100% { transform: scale(1.45); opacity: 0; }
        }

        .mascot-online-badge {
          position: absolute;
          bottom: -2px;
          background: linear-gradient(135deg, #241d14, #14100b);
          border: 1px solid var(--bot-accent-glow);
          border-radius: 999px;
          padding: 1.5px 6px;
          display: flex;
          align-items: center;
          gap: 3.5px;
          box-shadow: 0 3px 10px rgba(28, 18, 6, 0.6), 0 0 8px var(--bot-accent-dim);
          white-space: nowrap;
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
          font-size: 0.48rem;
          font-weight: 700;
          color: var(--bot-accent-bright);
          letter-spacing: 0.05em;
        }

        .mascot-tooltip {
          position: absolute;
          right: 72px;
          background: rgba(20, 17, 13, 0.96);
          backdrop-filter: blur(14px);
          border: 1px solid var(--bot-accent-glow);
          border-radius: 20px;
          padding: 5px 12px;
          color: #f5f0e8;
          font-family: var(--font-geist-sans), system-ui, sans-serif;
          font-size: 0.78rem;
          font-weight: 600;
          white-space: nowrap;
          box-shadow: 0 10px 28px rgba(28, 18, 6, 0.55);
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
            --patrol-x: -54px;
            --climb-y: -102px;
            bottom: 84px;
            right: 16px;
          }

          .mascot-patrol-track {
            animation: spiderPatrolClimbMobile 13s ease-in-out infinite;
          }

          @keyframes spiderPatrolClimbMobile {
            0% { transform: translate(0px, 0px) rotate(0deg) scale(1); }
            6% { transform: translate(-16px, -3px) rotate(-6deg) scale(1); }
            22% { transform: translate(var(--patrol-x), 0px) rotate(0deg) scale(1); }
            28% { transform: translate(var(--patrol-x), -4px) rotate(5deg) scale(1.03); }
            44% { transform: translate(0px, 0px) rotate(6deg) scale(1); }
            50% { transform: translate(-8px, -4px) rotate(-90deg) scale(1); }
            68% { transform: translate(-8px, var(--climb-y)) rotate(-90deg) scale(1); }
            74% { transform: translate(-10px, var(--climb-y)) rotate(-78deg) scale(1.04); }
            87% { transform: translate(-18px, calc(var(--climb-y) * 0.45)) rotate(-240deg) scale(1.06); }
            94% { transform: translate(0px, 3px) rotate(-360deg) scale(1.06, 0.94); }
            100% { transform: translate(0px, 0px) rotate(-360deg) scale(1); }
          }

          .wall-climb-trail {
            right: 8px;
            bottom: 118px;
            height: 102px;
          }

          .techiitfly-mascot-wrapper.chat-is-open {
            display: none !important;
          }

          .mascot-character-box {
            width: 56px;
            height: 68px;
          }

          .mascot-speech-bubble {
            width: calc(100vw - 78px);
            max-width: 265px;
            margin-right: 46px;
            padding: 11px 12px 10px;
          }

          .micro-reaction-pill {
            margin-right: 12px;
          }

          .mascot-tooltip {
            display: none !important;
          }
        }

        @keyframes bubbleBounceIn {
          0% { opacity: 0; transform: translateY(20px) scale(0.9); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }

        @media (prefers-reduced-motion: reduce) {
          .mascot-speech-bubble,
          .micro-reaction-pill,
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
