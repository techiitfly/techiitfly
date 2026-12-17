import css from "./CheckDraw.module.css";

/** A tick that draws itself once when it appears. Decorative: hidden from screen readers. */
export default function CheckDraw({ size = 18, circle = false, className }: { size?: number; circle?: boolean; className?: string }) {
  return (
    <svg
      className={`${css.svg}${className ? ` ${className}` : ""}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {circle && <circle className={css.circle} cx="12" cy="12" r="10.5" pathLength={1} />}
      <path className={css.tick} d={circle ? "M7.5 12.4l3 3 6-6.4" : "M5 12.5l4.5 4.5L19 7.5"} pathLength={1} />
    </svg>
  );
}
