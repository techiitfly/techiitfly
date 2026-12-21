// Simulated market data for the trading simulator.
//
// Prices are generated, not real. The same seed and instrument always give the
// same chart, so a student can share a chart link and a friend trades the exact
// same candles. Times are written as if IST wall-clock time were UTC, so the
// chart shows 09:15 to 15:30 without any timezone formatting.

export type InstrumentId = "IDX" | "BANK" | "STK";

export interface Instrument {
  id: InstrumentId;
  name: string;
  short: string;
  /** Typical starting price; each chart starts within ±8% of it. */
  basePrice: number;
  /** Typical daily move as a fraction (0.01 = 1%). */
  dailyVol: number;
  tick: number;
}

export const INSTRUMENTS: Instrument[] = [
  { id: "IDX", name: "Practice Index", short: "PRAC-IDX", basePrice: 23400, dailyVol: 0.011, tick: 0.05 },
  { id: "BANK", name: "Practice Bank Index", short: "PRAC-BANK", basePrice: 50800, dailyVol: 0.015, tick: 0.05 },
  { id: "STK", name: "Practice Stock", short: "PRAC-STK", basePrice: 1460, dailyVol: 0.021, tick: 0.05 },
];

export function getInstrument(id: string | null | undefined): Instrument {
  return INSTRUMENTS.find((i) => i.id === id) ?? INSTRUMENTS[0];
}

export interface BaseBar {
  /** Seconds, IST wall time written as UTC. */
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  /** Index of the trading day, from 0. */
  day: number;
  /** 5-minute slot within the day, 0 = 09:15. */
  slot: number;
  /** 00:00 of the trading day, same clock as time. */
  dayStart: number;
}

export const BASE_MINUTES = 5;
export const SLOTS_PER_DAY = 75; // 09:15 to 15:30 in 5-minute bars
export const SESSION_OPEN_SEC = (9 * 60 + 15) * 60;
export const TOTAL_DAYS = 60;
export const HISTORY_DAYS = 20;
export const HISTORY_BARS = HISTORY_DAYS * SLOTS_PER_DAY;

export type Timeframe = 5 | 15 | 60 | 1440;
export const TIMEFRAMES: { value: Timeframe; label: string }[] = [
  { value: 5, label: "5m" },
  { value: 15, label: "15m" },
  { value: 60, label: "1H" },
  { value: 1440, label: "1D" },
];

/** Small fast seeded generator (mulberry32). */
export function makeRng(seed: number) {
  let a = seed >>> 0;
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  let spare: number | null = null;
  const gauss = () => {
    if (spare !== null) {
      const s = spare;
      spare = null;
      return s;
    }
    let u = 0;
    let v = 0;
    while (u === 0) u = next();
    while (v === 0) v = next();
    const r = Math.sqrt(-2 * Math.log(u));
    spare = r * Math.sin(2 * Math.PI * v);
    return r * Math.cos(2 * Math.PI * v);
  };
  return { next, gauss };
}

function hashString(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function randomSeed(): number {
  return 100000 + Math.floor(Math.random() * 900000);
}

function roundTick(p: number, tick: number) {
  return Math.round(p / tick) * tick;
}

/** Trading days (Mon–Fri) starting from a Monday picked by the seed. */
function tradingDayStarts(seed: number, count: number): number[] {
  // First Monday of 2026 is 5 Jan. Shift by up to 40 weeks so charts don't all share dates.
  const start = Date.UTC(2026, 0, 5) / 1000 + (seed % 40) * 7 * 86400;
  const days: number[] = [];
  let t = start;
  while (days.length < count) {
    const dow = new Date(t * 1000).getUTCDay();
    if (dow !== 0 && dow !== 6) days.push(t);
    t += 86400;
  }
  return days;
}

type Regime = "up" | "down" | "range";

/**
 * Generates TOTAL_DAYS of 5-minute bars. The process switches between up-trends,
 * down-trends and ranges, has volatility that clusters (busy days follow busy days),
 * busier opens and closes, and overnight gaps.
 */
export function generateBars(seed: number, inst: Instrument): BaseBar[] {
  const rng = makeRng(seed ^ hashString(inst.id));
  const dayStarts = tradingDayStarts(seed, TOTAL_DAYS);
  // Scaled down because clustering, gaps and trends add to the plain per-bar volatility.
  const barVol = (0.6 * inst.dailyVol) / Math.sqrt(SLOTS_PER_DAY);

  let price = inst.basePrice * (1 + (rng.next() - 0.5) * 0.16);
  let anchor = price;
  let variance = barVol * barVol;
  const longVar = barVol * barVol;

  const pickRegime = (): Regime => {
    const r = rng.next();
    return r < 0.36 ? "up" : r < 0.72 ? "down" : "range";
  };
  let regime: Regime = pickRegime();
  let regimeLeft = 60 + Math.floor(rng.next() * 260);
  let drift = 0;
  const setDrift = () => {
    // Per-bar drift as a share of bar volatility: enough to make visible trends, not a free lunch.
    const strength = 0.03 + rng.next() * 0.06;
    drift = regime === "up" ? strength * barVol : regime === "down" ? -strength * barVol : 0;
    anchor = price;
  };
  setDrift();

  const baseVolume = inst.id === "STK" ? 42000 : inst.id === "BANK" ? 9000 : 15000;
  const bars: BaseBar[] = [];

  for (let d = 0; d < TOTAL_DAYS; d++) {
    // Overnight gap.
    if (d > 0) {
      const gap = rng.gauss() * inst.dailyVol * 0.35 + (rng.next() < 0.06 ? rng.gauss() * inst.dailyVol * 1.2 : 0);
      price *= 1 + gap;
    }
    for (let s = 0; s < SLOTS_PER_DAY; s++) {
      if (--regimeLeft <= 0) {
        regime = pickRegime();
        regimeLeft = 60 + Math.floor(rng.next() * 260);
        setDrift();
      }
      // Busier at the open and near the close (U shape).
      const x = s / (SLOTS_PER_DAY - 1);
      const intraday = 0.75 + 1.1 * Math.pow(2 * x - 1, 4) + (s < 3 ? 0.6 : 0);

      const sigma = Math.sqrt(variance) * intraday;
      let mu = drift;
      if (regime === "range") mu = -0.02 * Math.log(price / anchor);

      const open = price;
      let hi = open;
      let lo = open;
      let p = open;
      const steps = 6;
      let ret = 0;
      for (let k = 0; k < steps; k++) {
        const r = mu / steps + (sigma / Math.sqrt(steps)) * rng.gauss();
        p *= 1 + r;
        ret += r;
        if (p > hi) hi = p;
        if (p < lo) lo = p;
      }
      // A bit of extra wick beyond the path.
      hi *= 1 + Math.abs(rng.gauss()) * sigma * 0.25;
      lo *= 1 - Math.abs(rng.gauss()) * sigma * 0.25;
      price = p;

      // GARCH-style update so quiet and busy stretches cluster.
      variance = 0.02 * longVar + 0.12 * ret * ret + 0.86 * variance;
      variance = Math.min(Math.max(variance, longVar * 0.25), longVar * 6);

      const vol = Math.max(
        1,
        Math.round(baseVolume * intraday * (1 + 6 * Math.abs(ret) / barVol) * Math.exp(rng.gauss() * 0.35))
      );

      const o = roundTick(open, inst.tick);
      const c = roundTick(price, inst.tick);
      const h = Math.max(roundTick(hi, inst.tick), o, c);
      const l = Math.min(roundTick(lo, inst.tick), o, c);
      bars.push({
        time: dayStarts[d] + SESSION_OPEN_SEC + s * BASE_MINUTES * 60,
        open: o,
        high: h,
        low: l,
        close: c,
        volume: vol,
        day: d,
        slot: s,
        dayStart: dayStarts[d],
      });
    }
  }
  return bars;
}

export interface Candle {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  dayStart: number;
}

/** Start time of the display candle that a 5-minute bar belongs to. */
export function bucketTime(bar: Pick<BaseBar, "slot" | "dayStart">, tf: Timeframe): number {
  if (tf === 1440) return bar.dayStart;
  const per = tf / BASE_MINUTES;
  return bar.dayStart + SESSION_OPEN_SEC + Math.floor(bar.slot / per) * tf * 60;
}

/** Same as bucketTime, but from a timestamp of any 5-minute bar. */
export function bucketTimeFromTime(time: number, tf: Timeframe): number {
  const dayStart = Math.floor(time / 86400) * 86400;
  const slot = Math.round((time - dayStart - SESSION_OPEN_SEC) / (BASE_MINUTES * 60));
  return bucketTime({ dayStart, slot: Math.max(0, slot) }, tf);
}

/** Builds display candles from the first `count` base bars. The last candle may still be forming. */
export function aggregate(bars: BaseBar[], count: number, tf: Timeframe): Candle[] {
  const out: Candle[] = [];
  for (let i = 0; i < count && i < bars.length; i++) {
    pushBar(out, bars[i], tf);
  }
  return out;
}

/** Adds one base bar to a candle list in place. Returns true if it started a new candle. */
export function pushBar(out: Candle[], b: BaseBar, tf: Timeframe): boolean {
  const t = bucketTime(b, tf);
  const last = out[out.length - 1];
  if (last && last.time === t) {
    last.high = Math.max(last.high, b.high);
    last.low = Math.min(last.low, b.low);
    last.close = b.close;
    last.volume += b.volume;
    return false;
  }
  out.push({ time: t, open: b.open, high: b.high, low: b.low, close: b.close, volume: b.volume, dayStart: b.dayStart });
  return true;
}

/** Index of the last base bar that belongs to the same display candle as bar `i`. */
export function lastIndexOfCandle(bars: BaseBar[], i: number, tf: Timeframe): number {
  const t = bucketTime(bars[i], tf);
  let j = i;
  while (j + 1 < bars.length && bucketTime(bars[j + 1], tf) === t) j++;
  return j;
}
