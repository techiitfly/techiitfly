"use client";

import type { BotPersona, BotPersonaId } from "./botPersonas";

interface BotCostumeSVGProps {
  persona: BotPersona;
  isEmoting?: boolean;
  isLightMode?: boolean;
  isHovered?: boolean;
  isCtaExcited?: boolean;
  isSleepy?: boolean;
  isJetBoosting?: boolean;
}

/**
 * Compact 3D Glossy Animated AI Robot Mascot that dynamically dresses up
 * for every techiitfly industry category and reacts to cursor, scroll, theme, hover & idle state.
 */
export function BotCostumeSVG({
  persona,
  isEmoting = false,
  isLightMode = false,
  isHovered = false,
  isCtaExcited = false,
  isSleepy = false,
  isJetBoosting = false,
}: BotCostumeSVGProps) {
  const id: BotPersonaId = persona.id;
  const isYoga = id === "yoga";
  const isGym = id === "gym";
  const isEcommerce = id === "ecommerce";
  const isDentist = id === "dentist";
  const isCoaching = id === "coaching";
  const fastAnim = isEmoting || isCtaExcited;

  return (
    <svg
      width="58"
      height="70"
      viewBox="0 0 116 136"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ overflow: "visible" }}
    >
      <defs>
        <linearGradient id={`headShell-${id}`} x1="25" y1="12" x2="88" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={isDentist ? "#f0fdff" : "#fff4dc"} />
          <stop offset="40%" stopColor={isDentist ? "#bae6fd" : persona.accentBright} />
          <stop offset="85%" stopColor={persona.accent} />
          <stop offset="100%" stopColor={persona.accentDark} />
        </linearGradient>

        <linearGradient id={`torsoShell-${id}`} x1="28" y1="54" x2="84" y2="98" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={isDentist ? "#ffffff" : "#fef2d6"} />
          <stop offset="45%" stopColor={isDentist ? "#e2e8f0" : persona.accentBright} />
          <stop offset="90%" stopColor={isDentist ? "#cbd5e1" : persona.accentDark} />
        </linearGradient>

        <linearGradient id={`visor-${id}`} x1="30" y1="20" x2="82" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#26211c" />
          <stop offset="55%" stopColor="#120f0c" />
          <stop offset="100%" stopColor="#070605" />
        </linearGradient>

        <linearGradient id={`limb-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={isDentist ? "#f1f5f9" : persona.accentBright} />
          <stop offset="70%" stopColor={persona.accent} />
          <stop offset="100%" stopColor={persona.accentDark} />
        </linearGradient>

        <linearGradient id={`boot-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3c3227" />
          <stop offset="60%" stopColor="#1e1812" />
          <stop offset="100%" stopColor="#0e0b08" />
        </linearGradient>

        <filter id="tfSoftGlow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>

        <filter id="tfDropShadow" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="4" stdDeviation="3" floodColor="#000000" floodOpacity="0.55" />
        </filter>
      </defs>

      {/* ─── 1. GROUND / JET / LOTUS AURA UNDER ROBOT ─── */}
      {isYoga ? (
        <g>
          {/* Floating Lotus Pedestal Aura */}
          <ellipse cx="58" cy="112" rx="30" ry="6" fill={persona.accent} opacity="0.24">
            <animate attributeName="rx" values="26;34;26" dur="2.6s" repeatCount="indefinite" />
          </ellipse>
          <path
            d="M46 112 Q58 100 70 112 Q58 117 46 112 Z"
            fill={persona.accentBright}
            opacity="0.85"
          />
          <path d="M38 112 Q48 104 56 113" stroke={persona.accentBright} strokeWidth="2.5" fill="none" />
          <path d="M78 112 Q68 104 60 113" stroke={persona.accentBright} strokeWidth="2.5" fill="none" />
        </g>
      ) : (
        <g className={isJetBoosting ? "jet-flames-group boost" : "jet-flames-group"} filter="url(#tfSoftGlow)">
          <path d="M 38 106 Q 44 124 46 128 Q 48 124 54 106 Z" fill={persona.accent} opacity="0.9">
            <animate
              attributeName="d"
              values="M 38 106 Q 44 120 46 126 Q 48 120 54 106 Z;M 38 106 Q 43 128 46 133 Q 49 128 54 106 Z;M 38 106 Q 44 120 46 126 Q 48 120 54 106 Z"
              dur="0.34s"
              repeatCount="indefinite"
            />
          </path>
          <path d="M 62 106 Q 68 124 70 128 Q 72 124 78 106 Z" fill={persona.accent} opacity="0.9">
            <animate
              attributeName="d"
              values="M 62 106 Q 67 128 70 133 Q 73 128 78 106 Z;M 62 106 Q 68 120 70 126 Q 72 120 78 106 Z;M 62 106 Q 67 128 70 133 Q 73 128 78 106 Z"
              dur="0.34s"
              repeatCount="indefinite"
            />
          </path>
        </g>
      )}

      {/* ─── 2. LEGS (Standing Boots OR Cross-Legged Yoga Padmasana) ─── */}
      {isYoga ? (
        <g filter="url(#tfDropShadow)">
          {/* Crossed Meditation Legs */}
          <path
            d="M 35 90 Q 48 104 72 95"
            stroke={`url(#limb-${id})`}
            strokeWidth="10"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 81 90 Q 68 104 44 95"
            stroke={`url(#limb-${id})`}
            strokeWidth="10"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      ) : (
        <g filter="url(#tfDropShadow)">
          <g className="leg-left">
            <rect x="40" y="88" width="12" height="14" rx="5" fill={`url(#limb-${id})`} />
            <rect x="36" y="98" width="19" height="10" rx="5" fill={`url(#boot-${id})`} stroke={persona.accent} strokeWidth="1.5" />
          </g>
          <g className="leg-right">
            <rect x="64" y="88" width="12" height="14" rx="5" fill={`url(#limb-${id})`} />
            <rect x="61" y="98" width="19" height="10" rx="5" fill={`url(#boot-${id})`} stroke={persona.accent} strokeWidth="1.5" />
          </g>
        </g>
      )}

      {/* ─── 3. ECOMMERCE MINI SHOPPING CART ("Cart me kuch fill kar raha he!") ─── */}
      {isEcommerce && (
        <g className="shop-cart" filter="url(#tfDropShadow)">
          {/* Cart Handle & Basket */}
          <path
            d="M -6 72 L 2 72 L 7 96 L 28 96 L 32 78 L 4 78"
            stroke="#34d399"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="rgba(16, 185, 129, 0.18)"
          />
          <line x1="12" y1="78" x2="13" y2="96" stroke="#34d399" strokeWidth="1.5" />
          <line x1="21" y1="78" x2="21" y2="96" stroke="#34d399" strokeWidth="1.5" />
          {/* Cart Wheels */}
          <circle cx="10" cy="101" r="3.5" fill="#fbbf24" stroke="#064e3b" strokeWidth="1.5" />
          <circle cx="25" cy="101" r="3.5" fill="#fbbf24" stroke="#064e3b" strokeWidth="1.5" />
          {/* Parcel already inside cart */}
          <rect x="13" y="83" width="10" height="10" rx="2" fill="#f59e0b" stroke="#fef3c7" strokeWidth="1" />
          {/* Animated Gift Box dropping into cart */}
          <g className={fastAnim ? "dropping-item fast" : "dropping-item"}>
            <rect x="12" y="54" width="11" height="11" rx="2.5" fill="#fbbf24" stroke="#ffffff" strokeWidth="1.2" />
            <line x1="17.5" y1="54" x2="17.5" y2="65" stroke="#ef4444" strokeWidth="1.8" />
            <line x1="12" y1="59.5" x2="23" y2="59.5" stroke="#ef4444" strokeWidth="1.8" />
          </g>
        </g>
      )}

      {/* ─── 4. LEFT & RIGHT ARMS + COSTUME PROPS ─── */}
      {isGym ? (
        /* GYM MODE: Lifting heavy barbell overhead / bicep curls! */
        <g className={fastAnim ? "gym-arms fast" : "gym-arms"} filter="url(#tfDropShadow)">
          <circle cx="28" cy="62" r="5" fill="#2a2117" stroke={persona.accentBright} strokeWidth="1.5" />
          <path d="M 27 62 Q 16 54 19 40" stroke={`url(#limb-${id})`} strokeWidth="8.5" strokeLinecap="round" fill="none" />
          <circle cx="88" cy="62" r="5" fill="#2a2117" stroke={persona.accentBright} strokeWidth="1.5" />
          <path d="M 89 62 Q 100 54 97 40" stroke={`url(#limb-${id})`} strokeWidth="8.5" strokeLinecap="round" fill="none" />
          {/* Barbell Bar + Heavy Plates */}
          <line x1="4" y1="38" x2="112" y2="38" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
          <rect x="4" y="27" width="8" height="22" rx="3" fill="#f97316" stroke="#fed7aa" strokeWidth="1.4" />
          <rect x="13" y="30" width="5" height="16" rx="2" fill="#ea580c" stroke="#fed7aa" strokeWidth="1" />
          <rect x="104" y="27" width="8" height="22" rx="3" fill="#f97316" stroke="#fed7aa" strokeWidth="1.4" />
          <rect x="98" y="30" width="5" height="16" rx="2" fill="#ea580c" stroke="#fed7aa" strokeWidth="1" />
          {/* Gripping Hands */}
          <circle cx="19" cy="38" r="5" fill={`url(#boot-${id})`} stroke={persona.accentBright} strokeWidth="1.5" />
          <circle cx="97" cy="38" r="5" fill={`url(#boot-${id})`} stroke={persona.accentBright} strokeWidth="1.5" />
        </g>
      ) : (
        <>
          {/* Left Arm */}
          <g filter="url(#tfDropShadow)">
            <circle cx="28" cy="63" r="5" fill="#2a2117" stroke={persona.accentBright} strokeWidth="1.5" />
            <path
              d={isEcommerce ? "M 26 64 Q 14 66 15 58" : isYoga ? "M 26 64 Q 18 76 34 83" : "M 26 64 Q 17 72 21 83"}
              stroke={`url(#limb-${id})`}
              strokeWidth="8.5"
              strokeLinecap="round"
              fill="none"
            />
            <circle
              cx={isEcommerce ? 15 : isYoga ? 35 : 21}
              cy={isEcommerce ? 57 : isYoga ? 83 : 84}
              r="5.2"
              fill={`url(#boot-${id})`}
              stroke={persona.accentBright}
              strokeWidth="1.5"
            />
          </g>

          {/* Right Arm (Waving / Holding Dental Tooth / Holding Book) */}
          <g className={fastAnim ? "waving-arm fast" : "waving-arm"} filter="url(#tfDropShadow)">
            <circle cx="88" cy="63" r="5" fill="#2a2117" stroke={persona.accentBright} strokeWidth="1.5" />
            <path
              d={isYoga ? "M 90 64 Q 98 76 82 83" : "M 90 62 Q 100 52 98 38"}
              stroke={`url(#limb-${id})`}
              strokeWidth="8.5"
              strokeLinecap="round"
              fill="none"
            />
            <circle
              cx={isYoga ? 81 : 98}
              cy={isYoga ? 83 : 36}
              r="5.8"
              fill={`url(#boot-${id})`}
              stroke={persona.accentBright}
              strokeWidth="1.5"
            />
            {/* Dentist holds sparkling tooth! */}
            {isDentist && (
              <g transform="translate(92, 16)">
                <path
                  d="M 4 2 C 1 2 0 5 1 9 C 2 13 3 16 4.5 16 C 5.5 16 6 13 7 13 C 8 13 8.5 16 9.5 16 C 11 16 12 13 13 9 C 14 5 13 2 10 2 C 8.5 2 7.8 3 7 3 C 6.2 3 5.5 2 4 2 Z"
                  fill="#ffffff"
                  stroke="#22d3ee"
                  strokeWidth="1.4"
                />
                <circle cx="13" cy="3" r="1.5" fill="#fef08a" />
              </g>
            )}
            {/* Coaching Tutor holds open book! */}
            {isCoaching && (
              <g transform="translate(88, 19)">
                <path d="M 0 4 Q 8 0 16 4 L 16 16 Q 8 12 0 16 Z" fill="#fef3c7" stroke="#6366f1" strokeWidth="1.4" />
                <line x1="8" y1="2" x2="8" y2="14" stroke="#6366f1" strokeWidth="1.4" />
              </g>
            )}
            {/* Default Tech/Ecommerce fingers */}
            {!isDentist && !isCoaching && !isYoga && (
              <>
                <line x1="94.5" y1="30" x2="92.5" y2="25.5" stroke={persona.accentBright} strokeWidth="2.2" strokeLinecap="round" />
                <line x1="98" y1="29" x2="98" y2="24" stroke={persona.accentBright} strokeWidth="2.2" strokeLinecap="round" />
                <line x1="101.5" y1="30.5" x2="103.5" y2="26" stroke={persona.accentBright} strokeWidth="2.2" strokeLinecap="round" />
              </>
            )}
          </g>
        </>
      )}

      {/* ─── 5. TORSO & CLOTHING ("KAPDE") ─── */}
      <g filter="url(#tfDropShadow)">
        <rect x="47" y="49" width="22" height="8" rx="4" fill="#2a2117" stroke={persona.accent} strokeWidth="1" />
        <rect
          x="31"
          y="54"
          width="54"
          height="38"
          rx="17"
          fill={`url(#torsoShell-${id})`}
          stroke={isDentist ? "#bae6fd" : "#fff3d6"}
          strokeWidth="1.3"
        />

        {/* DENTIST: Lab Coat Lapels + Stethoscope */}
        {isDentist && (
          <g>
            {/* Lab coat V-neck & center line */}
            <path d="M 46 54 L 58 72 L 70 54" fill="#0e7490" />
            <line x1="58" y1="72" x2="58" y2="92" stroke="#94a3b8" strokeWidth="1.5" />
            {/* Stethoscope tubing */}
            <path d="M 44 55 Q 42 75 58 78 Q 74 75 72 55" stroke="#0f172a" strokeWidth="3" fill="none" strokeLinecap="round" />
            <circle cx="58" cy="78" r="5" fill="#22d3ee" stroke="#0f172a" strokeWidth="1.8" />
          </g>
        )}

        {/* ECOMMERCE: Store Apron Pocket + Bag Badge */}
        {isEcommerce && (
          <g>
            <rect x="38" y="64" width="40" height="24" rx="10" fill="#065f46" stroke="#34d399" strokeWidth="1.4" />
            <text x="58" y="80" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fbbf24" fontFamily="sans-serif">
              $
            </text>
          </g>
        )}

        {/* GYM: Sporty Tank Straps + Flame Core */}
        {isGym && (
          <g>
            <path d="M 38 55 L 43 90 L 73 90 L 78 55" fill="#18181b" opacity="0.72" />
            <circle cx="58" cy="73" r="10.5" fill="#17120c" stroke="#fb923c" strokeWidth="1.8" />
            <text x="58" y="77" textAnchor="middle" fontSize="11" fontWeight="900" fill="#fb923c" fontFamily="sans-serif">
              ⚡
            </text>
          </g>
        )}

        {/* YOGA: Zen Sash Wrap */}
        {isYoga && (
          <g>
            <path d="M 35 60 Q 58 76 80 86" stroke="#0f766e" strokeWidth="8" strokeLinecap="round" opacity="0.85" />
            <circle cx="58" cy="73" r="9" fill="#112826" stroke="#5eead4" strokeWidth="1.6" />
            <circle cx="58" cy="73" r="4.5" fill="#5eead4" filter="url(#tfSoftGlow)" />
          </g>
        )}

        {/* COACHING: Tie & Scholar Vest */}
        {isCoaching && (
          <g>
            <path d="M 44 55 L 58 91 L 72 55" fill="#1e1b4b" />
            <path d="M 55 56 L 61 56 L 60 76 L 58 81 L 56 76 Z" fill="#fbbf24" />
          </g>
        )}

        {/* TECH: Classic Glowing Arc Core */}
        {id === "tech" && (
          <>
            <circle cx="58" cy="73" r="11" fill="#17120c" stroke="#754509" strokeWidth="1.5" />
            <circle cx="58" cy="73" r="7.5" fill="#fbbf24" filter="url(#tfSoftGlow)">
              <animate attributeName="opacity" values="0.78;1;0.78" dur="2s" repeatCount="indefinite" />
            </circle>
            <text x="58" y="77" textAnchor="middle" fontSize="10" fontWeight="800" fill="#17120c" fontFamily="system-ui, sans-serif">
              T
            </text>
          </>
        )}
      </g>

      {/* ─── 6. HEAD, VISOR, EXPRESSIVE EYES, SUNGLASSES & HEADGEAR ─── */}
      <g className={isSleepy ? "bot-head-group sleepy" : "bot-head-group"} filter="url(#tfDropShadow)">
        {/* Side Ear Pods */}
        <rect x="22" y="24" width="7" height="16" rx="3.5" fill={`url(#boot-${id})`} stroke={persona.accentBright} strokeWidth="1.5" />
        <rect x="87" y="24" width="7" height="16" rx="3.5" fill={`url(#boot-${id})`} stroke={persona.accentBright} strokeWidth="1.5" />

        {/* Main 3D Rounded Helmet */}
        <rect
          x="27"
          y="13"
          width="62"
          height="40"
          rx="18"
          fill={`url(#headShell-${id})`}
          stroke="#ffffff"
          strokeOpacity="0.65"
          strokeWidth="1.3"
        />

        {/* Glossy Dark Glass Visor */}
        <rect
          x="33"
          y="19"
          width="50"
          height="28"
          rx="12"
          fill={`url(#visor-${id})`}
          stroke={persona.accentBright}
          strokeWidth="1.5"
        />

        {/* Cursor-Tracking / Expressive Eyes */}
        <g className="bot-eyes-track">
          {isSleepy ? (
            /* Sleepy closed curved eyelids */
            <g>
              <path d="M 42 32 Q 47 36 52 32" stroke={persona.accentBright} strokeWidth="2.4" strokeLinecap="round" fill="none" />
              <path d="M 64 32 Q 69 36 74 32" stroke={persona.accentBright} strokeWidth="2.4" strokeLinecap="round" fill="none" />
            </g>
          ) : isHovered ? (
            /* Happy curved arc eyes ^ ^ + Rosy Blush Cheeks */
            <g>
              <path d="M 42 33 Q 47 26.5 52 33" stroke={persona.accentBright} strokeWidth="2.6" strokeLinecap="round" fill="none" />
              <path d="M 64 33 Q 69 26.5 74 33" stroke={persona.accentBright} strokeWidth="2.6" strokeLinecap="round" fill="none" />
              <ellipse cx="40" cy="38.5" rx="4.2" ry="2.2" fill="#fb7185" opacity="0.7" />
              <ellipse cx="76" cy="38.5" rx="4.2" ry="2.2" fill="#fb7185" opacity="0.7" />
            </g>
          ) : isCtaExcited ? (
            /* Starry Sparkle Eyes on CTA hover! */
            <g filter="url(#tfSoftGlow)">
              <path d="M 47 25 L 49 30 L 54 31.5 L 49 33 L 47 38 L 45 33 L 40 31.5 L 45 30 Z" fill="#fef08a" />
              <path d="M 69 25 L 71 30 L 76 31.5 L 71 33 L 69 38 L 67 33 L 62 31.5 L 67 30 Z" fill="#fef08a" />
            </g>
          ) : (
            /* Default Cursor-Tracking Glowing Blinking Eyes */
            <g>
              <ellipse cx="47" cy="31.5" rx="4.4" ry="5.8" fill={persona.accentBright} filter="url(#tfSoftGlow)">
                <animate
                  attributeName="ry"
                  values="5.8;5.8;0.6;5.8;5.8"
                  keyTimes="0;0.92;0.95;0.98;1"
                  dur="3.8s"
                  repeatCount="indefinite"
                />
              </ellipse>
              <circle cx="45.5" cy="29.5" r="1.4" fill="#ffffff" opacity="0.85" />

              <ellipse cx="69" cy="31.5" rx="4.4" ry="5.8" fill={persona.accentBright} filter="url(#tfSoftGlow)">
                <animate
                  attributeName="ry"
                  values="5.8;5.8;0.6;5.8;5.8"
                  keyTimes="0;0.92;0.95;0.98;1"
                  dur="3.8s"
                  repeatCount="indefinite"
                />
              </ellipse>
              <circle cx="67.5" cy="29.5" r="1.4" fill="#ffffff" opacity="0.85" />
            </g>
          )}
        </g>

        {/* LIGHT MODE: Cool Dark Sunglasses Reaction 😎 */}
        {isLightMode && !isSleepy && (
          <g className="bot-sunglasses">
            <rect x="37" y="25" width="19" height="12" rx="4" fill="#09090b" stroke="#fbbf24" strokeWidth="1.4" />
            <rect x="60" y="25" width="19" height="12" rx="4" fill="#09090b" stroke="#fbbf24" strokeWidth="1.4" />
            <line x1="56" y1="29.5" x2="60" y2="29.5" stroke="#fbbf24" strokeWidth="2" />
            {/* Sleek lens diagonal shine */}
            <line x1="40" y1="34" x2="46" y2="27" stroke="rgba(255,255,255,0.45)" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="63" y1="34" x2="69" y2="27" stroke="rgba(255,255,255,0.45)" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        )}

        {/* COACHING: Smart Professor Round Glasses over eyes! */}
        {isCoaching && !isLightMode && (
          <g>
            <circle cx="47" cy="31.5" r="7.2" stroke="#e0e7ff" strokeWidth="2" fill="none" />
            <circle cx="69" cy="31.5" r="7.2" stroke="#e0e7ff" strokeWidth="2" fill="none" />
            <line x1="54.2" y1="31.5" x2="61.8" y2="31.5" stroke="#e0e7ff" strokeWidth="2" />
          </g>
        )}

        {/* Friendly Smile */}
        <path
          d={isSleepy ? "M 54 41 Q 58 42.5 62 41" : "M 52 40.5 Q 58 44.5 64 40.5"}
          stroke={persona.accentBright}
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />

        {/* COSTUME HEADGEAR ON TOP OF HELMET */}
        {id === "tech" && (
          <>
            <line x1="58" y1="5" x2="58" y2="14" stroke={persona.accentBright} strokeWidth="3" strokeLinecap="round" />
            <circle cx="58" cy="5.5" r="4.5" fill="#fef08a" filter="url(#tfSoftGlow)">
              <animate attributeName="r" values="3.6;5;3.6" dur="1.5s" repeatCount="indefinite" />
            </circle>
          </>
        )}

        {isDentist && (
          <g>
            {/* Doctor Headband & Silver Reflector Mirror */}
            <rect x="27" y="13" width="62" height="5" rx="2.5" fill="#0f172a" />
            <circle cx="58" cy="11" r="7.5" fill="#e2e8f0" stroke="#22d3ee" strokeWidth="2" />
            <circle cx="58" cy="11" r="2.8" fill="#0891b2" />
          </g>
        )}

        {isEcommerce && (
          <g>
            {/* Shopper Visor Cap */}
            <path d="M 28 16 Q 58 2 88 16 Z" fill="#059669" stroke="#34d399" strokeWidth="1.4" />
            <path d="M 24 16 Q 58 12 92 17 L 88 20 Q 58 15 28 19 Z" fill="#10b981" />
          </g>
        )}

        {isGym && (
          <g>
            {/* Sporty Athletic Sweatband */}
            <rect x="26" y="13" width="64" height="7" rx="3.5" fill="#ef4444" stroke="#fed7aa" strokeWidth="1.2" />
            <line x1="30" y1="16.5" x2="86" y2="16.5" stroke="#ffffff" strokeWidth="1.6" strokeDasharray="6 4" />
          </g>
        )}

        {isYoga && (
          <g>
            {/* Glowing Lotus Crown Emblem */}
            <path d="M 58 4 Q 63 11 58 15 Q 53 11 58 4 Z" fill="#5eead4" filter="url(#tfSoftGlow)" />
            <path d="M 49 12 Q 54 8 58 15" stroke="#2dd4bf" strokeWidth="2.2" fill="none" strokeLinecap="round" />
            <path d="M 67 12 Q 62 8 58 15" stroke="#2dd4bf" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          </g>
        )}

        {isCoaching && (
          <g>
            {/* Graduation Mortarboard Cap + Golden Tassel */}
            <polygon points="58,0 92,10 58,19 24,10" fill="#1e1b4b" stroke="#818cf8" strokeWidth="1.6" />
            <rect x="43" y="13" width="30" height="6" rx="2" fill="#312e81" />
            <path d="M 84 12 L 86 24" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" />
            <circle cx="86" cy="25" r="2.2" fill="#fbbf24" />
          </g>
        )}
      </g>

      <style>{`
        .bot-eyes-track {
          transform: translate(var(--eye-x, 0px), var(--eye-y, 0px));
          transition: transform 0.08s ease-out;
        }
        .bot-head-group {
          transform-origin: 58px 50px;
          transition: transform 0.35s ease;
        }
        .bot-head-group.sleepy {
          animation: sleepyNod 3.2s ease-in-out infinite;
        }
        .jet-flames-group {
          transform-origin: 58px 106px;
          transition: transform 0.2s ease;
        }
        .jet-flames-group.boost {
          transform: scaleY(1.42) scaleX(1.12);
        }
        .waving-arm {
          transform-origin: 88px 63px;
          animation: waveArm 2s ease-in-out infinite;
        }
        .waving-arm.fast {
          animation-duration: 0.45s;
        }
        .gym-arms {
          transform-origin: 58px 62px;
          animation: liftBarbell 1.5s ease-in-out infinite;
        }
        .gym-arms.fast {
          animation-duration: 0.45s;
        }
        .dropping-item {
          animation: dropToCart 1.8s ease-in-out infinite;
        }
        .dropping-item.fast {
          animation-duration: 0.65s;
        }
        .leg-left {
          transform-origin: 46px 88px;
          animation: walkStepA 0.75s ease-in-out infinite;
        }
        .leg-right {
          transform-origin: 70px 88px;
          animation: walkStepB 0.75s ease-in-out infinite;
        }
        @keyframes sleepyNod {
          0%, 100% { transform: rotate(-4deg) translateY(1px); }
          50% { transform: rotate(6deg) translateY(3px); }
        }
        @keyframes waveArm {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-16deg); }
          75% { transform: rotate(12deg); }
        }
        @keyframes liftBarbell {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes dropToCart {
          0% { transform: translate(6px, -6px) scale(0.7); opacity: 0; }
          30% { opacity: 1; }
          80% { transform: translate(0px, 24px) scale(1); opacity: 1; }
          100% { transform: translate(0px, 28px) scale(0.85); opacity: 0; }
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

/** Builds the matching mini avatar HTML string injected into Shadow DOM's .head */
export function getMiniAvatarSvgHtml(persona: BotPersona): string {
  const topOrnament =
    persona.id === "dentist"
      ? `<circle cx="20" cy="6.5" r="3.5" fill="#e2e8f0" stroke="#22d3ee" stroke-width="1.3"/>`
      : persona.id === "coaching"
        ? `<polygon points="20,1 32,6 20,10 8,6" fill="#1e1b4b" stroke="#a5b4fc" stroke-width="1.2"/>`
        : persona.id === "gym"
          ? `<rect x="7" y="9" width="26" height="4" rx="2" fill="#ef4444"/>`
          : persona.id === "ecommerce"
            ? `<path d="M 8 10 Q 20 3 32 10 Z" fill="#10b981"/>`
            : persona.id === "yoga"
              ? `<path d="M 20 2 Q 23 7 20 10 Q 17 7 20 2 Z" fill="#5eead4"/>`
              : `<line x1="20" y1="3" x2="20" y2="9" stroke="${persona.accent}" stroke-width="2.4" stroke-linecap="round"/><circle cx="20" cy="3.5" r="2.6" fill="${persona.accentBright}"/>`;

  return `
    <svg width="28" height="28" viewBox="0 0 40 40" fill="none">
      <rect x="4" y="16" width="3.5" height="9" rx="1.75" fill="${persona.accent}"/>
      <rect x="32.5" y="16" width="3.5" height="9" rx="1.75" fill="${persona.accent}"/>
      <rect x="7" y="9" width="26" height="24" rx="9" fill="#262018" stroke="${persona.accentBright}" stroke-width="1.4"/>
      <rect x="10.5" y="13" width="19" height="14" rx="5.5" fill="#0d0b09" stroke="${persona.accent}" stroke-width="1"/>
      <ellipse cx="16" cy="19.5" rx="2.3" ry="2.8" fill="${persona.accentBright}">
        <animate attributeName="ry" values="2.8;2.8;0.3;2.8;2.8" keyTimes="0;0.92;0.95;0.98;1" dur="3.6s" repeatCount="indefinite"/>
      </ellipse>
      <ellipse cx="24" cy="19.5" rx="2.3" ry="2.8" fill="${persona.accentBright}">
        <animate attributeName="ry" values="2.8;2.8;0.3;2.8;2.8" keyTimes="0;0.92;0.95;0.98;1" dur="3.6s" repeatCount="indefinite"/>
      </ellipse>
      <path d="M17.5 23.5 Q20 25.5 22.5 23.5" stroke="${persona.accentBright}" stroke-width="1.4" stroke-linecap="round" fill="none"/>
      ${topOrnament}
    </svg>
  `;
}
