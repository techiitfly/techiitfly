"use client";

import css from "./RollingNumber.module.css";

const DIGITS = "0123456789".split("");

/**
 * Odometer-style number: each digit rolls to its new value.
 * Screen readers get the plain text; the rolling digits are hidden from them.
 * Motion is turned off by the global prefers-reduced-motion rule.
 */
export default function RollingNumber({ text }: { text: string }) {
  const chars = text.split("");
  const n = chars.length;
  return (
    <span className={css.wrap}>
      <span className={css.sr}>{text}</span>
      <span className={css.digits} aria-hidden="true">
        {chars.map((ch, i) => {
          // Key from the right so units, tens, hundreds keep their slot when the number grows.
          const place = n - i;
          if (!/\d/.test(ch)) {
            return (
              <span key={`s${place}`} className={css.static}>
                {ch}
              </span>
            );
          }
          return (
            <span key={`d${place}`} className={css.slot}>
              <span className={css.strip} style={{ transform: `translateY(${-Number(ch) * 10}%)` }}>
                {DIGITS.map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
