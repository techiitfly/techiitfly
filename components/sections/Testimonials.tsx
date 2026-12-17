"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { TESTIMONIALS, type Testimonial } from "@/content/testimonials";
import { SITE } from "@/content/site";

const AUTO_ADVANCE_MS = 6000;
const SWIPE_THRESHOLD_PX = 40;

// One slide per testimonial. Fixed-height track, so the page length does not grow with more entries.
// Auto-advances right to left, pauses on hover, focus, touch and while a video plays,
// and does not auto-advance when the visitor prefers reduced motion.
export default function Testimonials({ only }: { only?: string[] } = {}) {
  const items = only ? TESTIMONIALS.filter((t) => only.includes(t.business)) : TESTIMONIALS;
  const count = items.length;

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const regionRef = useRef<HTMLElement>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const goTo = useCallback(
    (n: number) => setIndex(((n % count) + count) % count),
    [count]
  );
  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  // Auto-advance
  useEffect(() => {
    if (count < 2 || paused || reduceMotion) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), AUTO_ADVANCE_MS);
    return () => window.clearInterval(id);
  }, [count, paused, reduceMotion]);

  // Stop any playing video when the slide changes
  useEffect(() => {
    regionRef.current?.querySelectorAll("video").forEach((v) => v.pause());
  }, [index]);

  if (count === 0) return null;

  const pauseFor = (on: boolean) => setPaused(on);

  return (
    <section
      id="testimonials"
      className="tcar"
      aria-label="Testimonials"
      style={{ position: "relative", background: "var(--bg)", padding: "80px 24px", borderTop: "1px solid var(--border)" }}
    >
      <style>{`
        .tcar-inner { max-width: 1140px; margin: 0 auto; }
        .tcar-viewport { overflow: hidden; border-radius: var(--radius-md); }
        .tcar-track { display: flex; transition: transform 600ms cubic-bezier(.22,.61,.36,1); will-change: transform; }
        .tcar-slide { flex: 0 0 100%; min-width: 0; padding: 0 2px; }
        .tcar-slide > .tcar-card { transition: transform 600ms cubic-bezier(.22,.61,.36,1), opacity 600ms ease, filter 600ms ease; }
        .tcar-slide[aria-hidden="true"] > .tcar-card { transform: scale(0.92); opacity: 0.35; filter: blur(2px); }
        .tcar-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 32px; min-height: 300px; box-sizing: border-box; display: flex; flex-direction: column; justify-content: center; }
        .tcar-split { display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); gap: 36px; align-items: center; }
        .tcar-video { width: 100%; aspect-ratio: 16 / 9; height: auto; border-radius: var(--radius-md); border: 1px solid var(--border); background: #000; object-fit: cover; }
        .tcar-quote { font-family: var(--font-geist-sans); font-size: 1.05rem; line-height: 1.65; color: var(--text); margin: 0 0 18px; }
        .tcar-quote--plain { font-style: italic; }
        @supports not (hanging-punctuation: first) { .tcar-quote--plain { text-indent: -0.42em; } }
        .tcar-controls { display: flex; align-items: center; justify-content: center; gap: 16px; margin-top: 24px; }
        .tcar-btn { width: 40px; height: 40px; border-radius: 999px; border: 1px solid var(--border); background: var(--surface); color: var(--text); cursor: pointer; display: inline-flex; align-items: center; justify-content: center; font-size: 18px; line-height: 1; }
        .tcar-btn:focus-visible, .tcar-dot:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
        .tcar-dots { display: flex; gap: 8px; align-items: center; }
        .tcar-dot { width: 8px; height: 8px; border-radius: 999px; border: 0; padding: 0; background: var(--border); cursor: pointer; transition: width 300ms ease, background 300ms ease; }
        .tcar-dot[aria-current="true"] { width: 24px; background: var(--accent); }
        .tcar-count { font-family: var(--font-geist-mono); font-size: 0.78rem; color: var(--muted); min-width: 48px; text-align: center; }
        @media (max-width: 760px) {
          .tcar { padding: 56px 16px !important; }
          .tcar-card { padding: 20px; min-height: 0; }
          .tcar-split { grid-template-columns: 1fr; gap: 20px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .tcar-track, .tcar-dot, .tcar-slide > .tcar-card { transition: none !important; }
        }
      `}</style>

      <div className="tcar-inner">
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <p className="section-label" style={{ marginBottom: "12px", display: "inline-block" }}>
            REVIEWS
          </p>
          <h2
            style={{
              fontFamily: "var(--font-instrument-serif)",
              fontSize: "clamp(2.2rem, 4vw, 3.4rem)",
              fontWeight: 400,
              lineHeight: 1.15,
              color: "var(--text)",
              marginBottom: "12px",
            }}
          >
            What our clients say
          </h2>
          {SITE.googleReviewsUrl && (
            <p style={{ marginTop: "12px" }}>
              <a
                href={SITE.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.85rem", color: "var(--accent)", textDecoration: "none" }}
              >
                Read all reviews on Google →
              </a>
            </p>
          )}
        </div>

        <section
          ref={regionRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Client testimonials"
          onMouseEnter={() => pauseFor(true)}
          onMouseLeave={() => pauseFor(false)}
          onFocus={() => pauseFor(true)}
          onBlur={() => pauseFor(false)}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
            pauseFor(true);
          }}
          onTouchEnd={(e) => {
            const start = touchStartX.current;
            const end = e.changedTouches[0]?.clientX;
            touchStartX.current = null;
            pauseFor(false);
            if (start == null || end == null) return;
            const dx = end - start;
            if (dx <= -SWIPE_THRESHOLD_PX) next();
            else if (dx >= SWIPE_THRESHOLD_PX) prev();
          }}
        >
          <div className="tcar-viewport">
            <div
              className="tcar-track"
              style={{
                transform: `translateX(-${index * 100}%)`,
                transitionDuration: reduceMotion ? "0ms" : undefined,
              }}
            >
              {items.map((t, i) => (
                <div
                  key={i}
                  className="tcar-slide"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${count}`}
                  aria-hidden={i !== index}
                >
                  <Slide t={t} />
                </div>
              ))}
            </div>
          </div>

          {count > 1 && (
            <div className="tcar-controls">
              <button type="button" className="tcar-btn" onClick={prev} aria-label="Previous testimonial">
                ‹
              </button>
              <div className="tcar-dots" role="tablist" aria-label="Choose a testimonial">
                {items.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    className="tcar-dot"
                    onClick={() => goTo(i)}
                    aria-label={`Show testimonial ${i + 1}`}
                    aria-current={i === index ? "true" : undefined}
                  />
                ))}
              </div>
              <span className="tcar-count" aria-live="polite">
                {index + 1} / {count}
              </span>
              <button type="button" className="tcar-btn" onClick={next} aria-label="Next testimonial">
                ›
              </button>
            </div>
          )}
        </section>
      </div>
    </section>
  );
}

function Slide({ t }: { t: Testimonial }) {
  const attribution = (
    <>
      <div style={{ fontFamily: "var(--font-geist-sans)", fontSize: "0.92rem", fontWeight: 600, color: "var(--text)" }}>
        {t.url ? (
          <a href={t.url} target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textDecoration: "underline" }}>
            {t.name}
          </a>
        ) : (
          t.name
        )}
      </div>
      <div style={{ fontFamily: "var(--font-geist-mono)", fontSize: "0.76rem", color: "var(--muted)" }}>
        {t.role} · {t.business}
      </div>
    </>
  );

  if (t.video) {
    return (
      <div className="tcar-card">
        <div className="tcar-split">
          <video
            className="tcar-video"
            src={t.video}
            poster={t.video.replace(/\.mp4$/, ".jpg")}
            controls
            playsInline
            preload="metadata"
          />
          <div>
            <p className="tcar-quote">{t.quote}</p>
            {attribution}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="tcar-card">
      <p className="tcar-quote tcar-quote--plain">&ldquo;{t.quote}&rdquo;</p>
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        {t.photo && (
          <div
            style={{
              position: "relative",
              width: "44px",
              height: "44px",
              borderRadius: "50%",
              overflow: "hidden",
              border: "1px solid var(--border)",
              flexShrink: 0,
            }}
          >
            <Image src={t.photo} alt={t.name} fill style={{ objectFit: "cover" }} />
          </div>
        )}
        <div>{attribution}</div>
      </div>
    </div>
  );
}
