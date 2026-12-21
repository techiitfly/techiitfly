// Paper-trading broker for the trading simulator.
//
// Rules, kept simple and stated on the page:
// - One net position per chart. Buying while short reduces or flips the short.
// - Market orders fill at the last price (the close of the latest 5-minute bar).
// - Limit orders fill when a later bar touches the price (at the open if the bar gaps past it).
// - Stop-loss and target are checked on every 5-minute bar after entry, against its high and low.
//   If one bar touches both, the stop-loss is counted first. A gap past the stop fills at the open.
// - No leverage: the position value can't be larger than account equity.
// - A flat charge per executed order.

export type Side = "buy" | "sell";
export type ExitReason = "manual" | "sl" | "tp" | "end" | "flip";
export type FillReason = "market" | "limit" | "sl" | "tp" | "close" | "end";

export interface BarLike {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
}

export interface PendingOrder {
  id: number;
  side: Side;
  qty: number;
  price: number;
  sl: number | null;
  tp: number | null;
  placedAt: number;
}

export interface Position {
  direction: "long" | "short";
  qty: number; // positive long, negative short
  avg: number;
  sl: number | null;
  tp: number | null;
  openedAt: number;
  entryQty: number;
  entryValue: number;
  exitQty: number;
  exitValue: number;
  realized: number;
  charges: number;
  maxQty: number;
  /** Money at risk when the first stop-loss was set; null if no stop was ever set. */
  initialRisk: number | null;
  initialRiskPct: number | null;
}

export interface Fill {
  id: number;
  time: number;
  side: Side;
  qty: number;
  price: number;
  reason: FillReason;
}

export interface ClosedTrade {
  id: number;
  direction: "long" | "short";
  qty: number;
  entryTime: number;
  entryPrice: number;
  exitTime: number;
  exitPrice: number;
  gross: number;
  charges: number;
  pnl: number;
  exitReason: ExitReason;
  hadStop: boolean;
  initialRisk: number | null;
  riskPct: number | null;
  r: number | null;
  bars: number;
}

export type Result = { ok: true; message?: string } | { ok: false; error: string };

export interface BrokerOptions {
  startingCapital: number;
  chargePerOrder: number;
}

export class Broker {
  readonly opts: BrokerOptions;
  cash: number;
  position: Position | null = null;
  pending: PendingOrder[] = [];
  trades: ClosedTrade[] = [];
  fills: Fill[] = [];
  totalCharges = 0;
  lastPrice = 0;
  lastTime = 0;
  barCount = 0;
  peakEquity: number;
  maxDrawdown = 0;
  maxDrawdownPct = 0;
  equityCurve: { time: number; equity: number }[] = [];
  private nextId = 1;
  private openedAtBar = 0;

  constructor(opts: BrokerOptions) {
    this.opts = opts;
    this.cash = opts.startingCapital;
    this.peakEquity = opts.startingCapital;
  }

  get unrealized(): number {
    const p = this.position;
    if (!p) return 0;
    return (this.lastPrice - p.avg) * p.qty;
  }

  get equity(): number {
    return this.cash + this.unrealized;
  }

  /** Sets the current price without checking orders, e.g. for the last history bar. */
  seed(bar: BarLike) {
    this.lastPrice = bar.close;
    this.lastTime = bar.time;
  }

  /** Processes a new 5-minute bar: pending orders, then stop-loss and target, then marks to the close. */
  onBar(bar: BarLike): Fill[] {
    const before = this.fills.length;
    this.barCount++;
    const hadPosition = this.position !== null;

    // Stops and targets of a position that was open before this bar.
    if (hadPosition) this.checkBracket(bar);

    // Pending limit orders.
    for (const o of [...this.pending]) {
      let fillPrice: number | null = null;
      if (o.side === "buy") {
        if (bar.open <= o.price) fillPrice = bar.open;
        else if (bar.low <= o.price) fillPrice = o.price;
      } else {
        if (bar.open >= o.price) fillPrice = bar.open;
        else if (bar.high >= o.price) fillPrice = o.price;
      }
      if (fillPrice === null) continue;
      this.pending = this.pending.filter((x) => x.id !== o.id);
      const value = Math.abs(this.projectedQty(o.side, o.qty)) * fillPrice;
      if (value > this.equity + 1e-6) continue; // not enough funds any more: order lapses
      this.execute(o.side, o.qty, fillPrice, bar.time, "limit", o.sl, o.tp);
    }

    this.lastPrice = bar.close;
    this.lastTime = bar.time;
    this.trackEquity(bar.time);
    return this.fills.slice(before);
  }

  private checkBracket(bar: BarLike) {
    const p = this.position;
    if (!p) return;
    const long = p.qty > 0;
    const qty = Math.abs(p.qty);
    const exitSide: Side = long ? "sell" : "buy";
    if (p.sl !== null) {
      const gapped = long ? bar.open <= p.sl : bar.open >= p.sl;
      const touched = long ? bar.low <= p.sl : bar.high >= p.sl;
      if (gapped || touched) {
        this.execute(exitSide, qty, gapped ? bar.open : p.sl, bar.time, "sl", null, null, "sl");
        return;
      }
    }
    if (p.tp !== null) {
      const gapped = long ? bar.open >= p.tp : bar.open <= p.tp;
      const touched = long ? bar.high >= p.tp : bar.low <= p.tp;
      if (gapped || touched) {
        this.execute(exitSide, qty, gapped ? bar.open : p.tp, bar.time, "tp", null, null, "tp");
      }
    }
  }

  private projectedQty(side: Side, qty: number): number {
    const cur = this.position?.qty ?? 0;
    return cur + (side === "buy" ? qty : -qty);
  }

  /** Checks a stop-loss and target against an entry price. */
  validateBracket(side: Side, entry: number, sl: number | null, tp: number | null): string | null {
    if (sl !== null && (!(sl > 0) || (side === "buy" ? sl >= entry : sl <= entry))) {
      return side === "buy" ? "For a buy, the stop-loss must be below the entry price." : "For a sell, the stop-loss must be above the entry price.";
    }
    if (tp !== null && (!(tp > 0) || (side === "buy" ? tp <= entry : tp >= entry))) {
      return side === "buy" ? "For a buy, the target must be above the entry price." : "For a sell, the target must be below the entry price.";
    }
    return null;
  }

  private checkFunds(side: Side, qty: number, price: number): string | null {
    if (!Number.isFinite(qty) || qty <= 0 || Math.floor(qty) !== qty) return "Enter a whole quantity of 1 or more.";
    const value = Math.abs(this.projectedQty(side, qty)) * price;
    if (value > this.equity + 1e-6) {
      const max = Math.floor(this.equity / price);
      return `Not enough virtual funds. At this price you can hold up to ${max} units.`;
    }
    return null;
  }

  marketOrder(side: Side, qty: number, sl: number | null, tp: number | null): Result {
    if (!this.lastPrice) return { ok: false, error: "The chart is still loading." };
    const funds = this.checkFunds(side, qty, this.lastPrice);
    if (funds) return { ok: false, error: funds };
    // A stop and target only apply if this order leaves a position in its own direction.
    const after = this.projectedQty(side, qty);
    const opensOwn = side === "buy" ? after > 0 : after < 0;
    if (opensOwn) {
      const bad = this.validateBracket(side, this.lastPrice, sl, tp);
      if (bad) return { ok: false, error: bad };
    }
    this.execute(side, qty, this.lastPrice, this.lastTime, "market", opensOwn ? sl : null, opensOwn ? tp : null);
    this.trackEquity(this.lastTime);
    return { ok: true };
  }

  limitOrder(side: Side, qty: number, price: number, sl: number | null, tp: number | null): Result {
    if (!(price > 0)) return { ok: false, error: "Enter a limit price." };
    if (side === "buy" && price >= this.lastPrice) return { ok: false, error: "A buy limit goes below the current price. To buy now, use a market order." };
    if (side === "sell" && price <= this.lastPrice) return { ok: false, error: "A sell limit goes above the current price. To sell now, use a market order." };
    const funds = this.checkFunds(side, qty, price);
    if (funds) return { ok: false, error: funds };
    const bad = this.validateBracket(side, price, sl, tp);
    if (bad) return { ok: false, error: bad };
    this.pending.push({ id: this.nextId++, side, qty, price, sl, tp, placedAt: this.lastTime });
    return { ok: true };
  }

  cancelOrder(id: number) {
    this.pending = this.pending.filter((o) => o.id !== id);
  }

  setBracket(sl: number | null, tp: number | null): Result {
    const p = this.position;
    if (!p) return { ok: false, error: "There is no open position." };
    const side: Side = p.qty > 0 ? "buy" : "sell";
    const bad = this.validateBracket(side, this.lastPrice, sl, tp);
    if (bad) return { ok: false, error: bad.replace("entry price", "current price") };
    p.sl = sl;
    p.tp = tp;
    this.noteRisk(p);
    return { ok: true };
  }

  closePosition(reason: "close" | "end" = "close"): Result {
    const p = this.position;
    if (!p) return { ok: false, error: "There is no open position." };
    this.execute(p.qty > 0 ? "sell" : "buy", Math.abs(p.qty), this.lastPrice, this.lastTime, reason, null, null, reason === "end" ? "end" : "manual");
    this.trackEquity(this.lastTime);
    return { ok: true };
  }

  private noteRisk(p: Position) {
    if (p.initialRisk !== null || p.sl === null) return;
    p.initialRisk = Math.abs(p.avg - p.sl) * Math.abs(p.qty);
    const eq = this.equity;
    p.initialRiskPct = eq > 0 ? (p.initialRisk / eq) * 100 : null;
  }

  private execute(
    side: Side,
    qty: number,
    price: number,
    time: number,
    reason: FillReason,
    sl: number | null,
    tp: number | null,
    exitReason: ExitReason = "manual"
  ) {
    const charge = this.opts.chargePerOrder;
    this.cash -= charge;
    this.totalCharges += charge;
    this.fills.push({ id: this.nextId++, time, side, qty, price, reason });

    const signed = side === "buy" ? qty : -qty;
    const p = this.position;

    if (!p) {
      this.openPosition(signed, price, time, sl, tp, charge);
      return;
    }

    if (Math.sign(p.qty) === Math.sign(signed)) {
      // Adding to the position.
      const total = Math.abs(p.qty) + qty;
      p.avg = (p.avg * Math.abs(p.qty) + price * qty) / total;
      p.qty += signed;
      p.entryQty += qty;
      p.entryValue += price * qty;
      p.maxQty = Math.max(p.maxQty, Math.abs(p.qty));
      p.charges += charge;
      if (sl !== null) p.sl = sl;
      if (tp !== null) p.tp = tp;
      this.noteRisk(p);
      return;
    }

    // Reducing, closing or flipping.
    const closing = Math.min(qty, Math.abs(p.qty));
    const pnl = (price - p.avg) * closing * Math.sign(p.qty);
    this.cash += pnl;
    p.realized += pnl;
    p.exitQty += closing;
    p.exitValue += price * closing;
    p.charges += charge;
    p.qty += Math.sign(signed) * closing;

    if (p.qty === 0) {
      const remaining = qty - closing;
      this.finishTrade(p, time, remaining > 0 ? "flip" : exitReason);
      this.position = null;
      if (remaining > 0) this.openPosition(Math.sign(signed) * remaining, price, time, sl, tp, 0);
    }
  }

  private openPosition(signed: number, price: number, time: number, sl: number | null, tp: number | null, charge: number) {
    const p: Position = {
      direction: signed > 0 ? "long" : "short",
      qty: signed,
      avg: price,
      sl,
      tp,
      openedAt: time,
      entryQty: Math.abs(signed),
      entryValue: price * Math.abs(signed),
      exitQty: 0,
      exitValue: 0,
      realized: 0,
      charges: charge,
      maxQty: Math.abs(signed),
      initialRisk: null,
      initialRiskPct: null,
    };
    this.position = p;
    this.openedAtBar = this.barCount;
    this.noteRisk(p);
  }

  private finishTrade(p: Position, time: number, exitReason: ExitReason) {
    const pnl = p.realized - p.charges;
    this.trades.push({
      id: this.nextId++,
      direction: p.direction,
      qty: p.maxQty,
      entryTime: p.openedAt,
      entryPrice: p.entryValue / p.entryQty,
      exitTime: time,
      exitPrice: p.exitValue / p.exitQty,
      gross: p.realized,
      charges: p.charges,
      pnl,
      exitReason,
      hadStop: p.initialRisk !== null,
      initialRisk: p.initialRisk,
      riskPct: p.initialRiskPct,
      r: p.initialRisk ? pnl / p.initialRisk : null,
      bars: this.barCount - this.openedAtBar,
    });
  }

  private trackEquity(time: number) {
    const eq = this.equity;
    if (eq > this.peakEquity) this.peakEquity = eq;
    const dd = this.peakEquity - eq;
    if (dd > this.maxDrawdown) {
      this.maxDrawdown = dd;
      this.maxDrawdownPct = (dd / this.peakEquity) * 100;
    }
    const last = this.equityCurve[this.equityCurve.length - 1];
    if (last && last.time === time) last.equity = eq;
    else this.equityCurve.push({ time, equity: eq });
  }
}

export interface Stats {
  trades: number;
  wins: number;
  losses: number;
  winRate: number;
  netPnl: number;
  grossProfit: number;
  grossLoss: number;
  avgWin: number;
  avgLoss: number;
  profitFactor: number | null;
  largestWin: number;
  largestLoss: number;
  charges: number;
  stopUsage: number; // share of trades with a stop-loss, 0..1
  avgRiskPct: number | null;
  maxDrawdown: number;
  maxDrawdownPct: number;
  returnPct: number;
  score: number | null;
}

export function computeStats(b: Broker): Stats {
  const t = b.trades;
  const winsArr = t.filter((x) => x.pnl > 0);
  const lossArr = t.filter((x) => x.pnl <= 0);
  const grossProfit = winsArr.reduce((s, x) => s + x.pnl, 0);
  const grossLoss = -lossArr.reduce((s, x) => s + x.pnl, 0);
  const withStop = t.filter((x) => x.hadStop);
  const risks = withStop.map((x) => x.riskPct).filter((x): x is number => x !== null);
  const avgWin = winsArr.length ? grossProfit / winsArr.length : 0;
  const avgLoss = lossArr.length ? grossLoss / lossArr.length : 0;
  const stats: Stats = {
    trades: t.length,
    wins: winsArr.length,
    losses: lossArr.length,
    winRate: t.length ? winsArr.length / t.length : 0,
    netPnl: b.equity - b.opts.startingCapital,
    grossProfit,
    grossLoss,
    avgWin,
    avgLoss,
    profitFactor: grossLoss > 0 ? grossProfit / grossLoss : null,
    largestWin: winsArr.reduce((m, x) => Math.max(m, x.pnl), 0),
    largestLoss: lossArr.reduce((m, x) => Math.min(m, x.pnl), 0),
    charges: b.totalCharges,
    stopUsage: t.length ? withStop.length / t.length : 0,
    avgRiskPct: risks.length ? risks.reduce((s, x) => s + x, 0) / risks.length : null,
    maxDrawdown: b.maxDrawdown,
    maxDrawdownPct: b.maxDrawdownPct,
    returnPct: ((b.equity - b.opts.startingCapital) / b.opts.startingCapital) * 100,
    score: null,
  };
  stats.score = disciplineScore(t, stats);
  return stats;
}

/**
 * A 0–100 score for process, not profit: did you use a stop-loss, did you keep the risk
 * of each trade small, and were your average wins bigger than your average losses?
 * Needs at least 3 closed trades.
 */
export function disciplineScore(trades: ClosedTrade[], s: Pick<Stats, "avgWin" | "avgLoss" | "wins" | "losses">): number | null {
  if (trades.length < 3) return null;
  const stopPart = 40 * (trades.filter((x) => x.hadStop).length / trades.length);
  const smallRisk = trades.filter((x) => x.riskPct !== null && x.riskPct <= 2.05).length / trades.length;
  const riskPart = 30 * smallRisk;
  let payoffPart = 0;
  if (s.wins > 0 && s.losses === 0) payoffPart = 30;
  else if (s.wins > 0 && s.avgLoss > 0) payoffPart = 30 * Math.min(1, s.avgWin / s.avgLoss / 1.5);
  return Math.round(stopPart + riskPart + payoffPart);
}

export interface Note {
  tone: "good" | "warn" | "info";
  text: string;
}

const inr0 = (n: number) => "₹" + Math.round(Math.abs(n)).toLocaleString("en-IN");

/** Plain-language feedback on how the session was traded. About process, never a tip. */
export function feedback(s: Stats, startingCapital: number): Note[] {
  const notes: Note[] = [];
  if (s.trades === 0) {
    notes.push({ tone: "info", text: "No closed trades yet. Place a trade with a stop-loss and a target, then let the chart run." });
    return notes;
  }
  const noStop = s.trades - Math.round(s.stopUsage * s.trades);
  if (noStop > 0) {
    notes.push({
      tone: "warn",
      text: `${noStop} of ${s.trades} trade${s.trades === 1 ? "" : "s"} had no stop-loss. Decide where you are wrong before you enter, and put the stop there.`,
    });
  } else {
    notes.push({ tone: "good", text: "Every trade had a stop-loss. That habit matters more than any indicator." });
  }
  if (s.avgRiskPct !== null && s.avgRiskPct > 2.05) {
    notes.push({
      tone: "warn",
      text: `On average you risked ${s.avgRiskPct.toFixed(1)}% of the account per trade. Many traders keep it to 1–2%, so a losing streak doesn't wipe them out. Use "Size by risk" to work out the quantity.`,
    });
  }
  if (s.wins > 0 && s.losses > 0 && s.avgLoss > s.avgWin * 1.2) {
    notes.push({
      tone: "warn",
      text: `Your average loss (${inr0(s.avgLoss)}) was bigger than your average win (${inr0(s.avgWin)}). That usually means cutting winners early or moving the stop on losers.`,
    });
  } else if (s.wins > 0 && s.losses > 0 && s.avgWin >= s.avgLoss * 1.5) {
    notes.push({ tone: "good", text: `Your average win was ${(s.avgWin / s.avgLoss).toFixed(1)} times your average loss. With that, you can be right less than half the time and still come out ahead.` });
  }
  if (Math.abs(s.largestLoss) > startingCapital * 0.05) {
    notes.push({ tone: "warn", text: `Your largest single loss was ${inr0(s.largestLoss)}, more than 5% of the starting account.` });
  }
  if (s.trades >= 20 && s.charges > Math.max(s.grossProfit, 1) * 0.25) {
    notes.push({ tone: "info", text: `You took ${s.trades} trades and paid ${inr0(s.charges)} in charges. Fewer, better-planned trades usually cost less.` });
  }
  if (s.maxDrawdownPct >= 10) {
    notes.push({ tone: "warn", text: `At the worst point the account was down ${s.maxDrawdownPct.toFixed(1)}% from its high. Smaller positions keep that dip shallow.` });
  }
  return notes;
}
