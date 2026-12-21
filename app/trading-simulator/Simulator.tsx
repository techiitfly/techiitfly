"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  CandlestickSeries,
  CrosshairMode,
  HistogramSeries,
  LineSeries,
  LineStyle,
  createChart,
  createSeriesMarkers,
  type IChartApi,
  type IPriceLine,
  type ISeriesApi,
  type ISeriesMarkersPluginApi,
  type MouseEventParams,
  type SeriesMarker,
  type SeriesType,
  type Time,
  type UTCTimestamp,
} from "lightweight-charts";
import {
  HISTORY_BARS,
  INSTRUMENTS,
  TIMEFRAMES,
  TOTAL_DAYS,
  HISTORY_DAYS,
  aggregate,
  bucketTimeFromTime,
  generateBars,
  getInstrument,
  lastIndexOfCandle,
  pushBar,
  randomSeed,
  type BaseBar,
  type Candle,
  type InstrumentId,
  type Timeframe,
} from "@/lib/trading/market";
import { bollinger, ema, rsi, vwap, type Series } from "@/lib/trading/indicators";
import { Broker, computeStats, feedback, type Fill, type Side, type Stats } from "@/lib/trading/broker";
import { TRADING_SIM } from "@/content/tradingSimulator";
import { getWhatsAppUrl } from "@/content/site";
import { trackEvent } from "@/lib/tracking";
import { DrawingsPrimitive, type LinePoint } from "./drawings";
import css from "./simulator.module.css";

// ── Formatting ──────────────────────────────────────────────
const priceFmt = new Intl.NumberFormat("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const intFmt = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });
const fmtPrice = (n: number) => priceFmt.format(n);
const fmtMoney = (n: number, sign = false) => `${sign ? (n > 0 ? "+" : n < 0 ? "−" : "") : n < 0 ? "−" : ""}₹${intFmt.format(Math.abs(Math.round(n)))}`;
const fmtPct = (n: number, sign = true) => `${sign && n > 0 ? "+" : n < 0 ? "−" : ""}${Math.abs(n).toFixed(2)}%`;
const fmtTime = (t: number, withDate = true) => {
  const d = new Date(t * 1000);
  const time = d.toISOString().slice(11, 16);
  if (!withDate) return time;
  return `${d.getUTCDate()} ${d.toLocaleString("en-IN", { month: "short", timeZone: "UTC" })} ${time}`;
};

// ── Colours (the simulator is always dark, like most trading screens) ──
const UP = "#22c55e";
const DOWN = "#ef4444";
const COLORS = {
  ema20: "#f59e0b",
  ema50: "#a78bfa",
  vwap: "#f472b6",
  bb: "rgba(56, 189, 248, 0.75)",
  rsi: "#f59e0b",
  entry: "#60a5fa",
  hline: "#eab308",
  pending: "#a39e94",
};

type IndKey = "vol" | "ema20" | "ema50" | "vwap" | "bb" | "rsi";
const INDICATORS: { key: IndKey; label: string; title: string }[] = [
  { key: "vol", label: "Volume", title: "Volume bars under the price" },
  { key: "ema20", label: "EMA 20", title: "20-period exponential moving average" },
  { key: "ema50", label: "EMA 50", title: "50-period exponential moving average" },
  { key: "vwap", label: "VWAP", title: "Volume-weighted average price, resets every day (intraday charts only)" },
  { key: "bb", label: "Bollinger", title: "Bollinger Bands (20, 2)" },
  { key: "rsi", label: "RSI", title: "Relative Strength Index (14) in its own pane" },
];

type Tool = "cursor" | "hline" | "trend";
type PickTarget = "sl" | "tp" | "limit" | "posSl" | "posTp";
const PICK_LABEL: Record<PickTarget, string> = {
  sl: "stop-loss",
  tp: "target",
  limit: "limit price",
  posSl: "new stop-loss",
  posTp: "new target",
};

const SPEEDS = [
  { label: "1×", ms: 500 },
  { label: "2×", ms: 250 },
  { label: "5×", ms: 100 },
  { label: "10×", ms: 45 },
];

const tfSeconds = (tf: Timeframe) => (tf === 1440 ? 86400 : tf * 60);
const parseNum = (s: string): number | null => {
  const v = parseFloat(s.replace(/,/g, ""));
  return Number.isFinite(v) && v > 0 ? v : null;
};

type Toast = { text: string; tone: "good" | "bad" | "info" } | null;

function readUrlParams() {
  if (typeof window === "undefined") return { seed: randomSeed(), inst: "IDX" as InstrumentId, tf: 15 as Timeframe };
  const q = new URLSearchParams(window.location.search);
  const chart = Number(q.get("chart"));
  const seed = Number.isInteger(chart) && chart >= 100000 && chart <= 999999 ? chart : randomSeed();
  const inst = getInstrument(q.get("s")).id;
  const tfParam = Number(q.get("tf"));
  const tf = (TIMEFRAMES.find((t) => t.value === tfParam)?.value ?? 15) as Timeframe;
  return { seed, inst, tf };
}

export default function Simulator() {
  // Chart objects
  const wrapRef = useRef<HTMLDivElement>(null);
  const chartBoxRef = useRef<HTMLDivElement>(null);
  const legendRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const candleRef = useRef<ISeriesApi<"Candlestick"> | null>(null);
  const volRef = useRef<ISeriesApi<"Histogram"> | null>(null);
  const indSeriesRef = useRef<Partial<Record<IndKey, ISeriesApi<SeriesType>[]>>>({});
  const markersRef = useRef<ISeriesMarkersPluginApi<Time> | null>(null);
  const drawingsRef = useRef<DrawingsPrimitive | null>(null);
  const hLinesRef = useRef<IPriceLine[]>([]);
  const orderLinesRef = useRef<IPriceLine[]>([]);
  const ticketLinesRef = useRef<IPriceLine[]>([]);
  const rsiLinesRef = useRef<IPriceLine[]>([]);

  // Market and account state lives in refs so replay can run fast; `tick` re-renders the panels.
  const [initialParams] = useState(readUrlParams);
  const initial = useRef(initialParams);
  const barsRef = useRef<BaseBar[]>([]);
  const idxRef = useRef(HISTORY_BARS - 1);
  const candlesRef = useRef<Candle[]>([]);
  const brokerRef = useRef<Broker>(new Broker({ startingCapital: TRADING_SIM.startingCapital, chargePerOrder: TRADING_SIM.chargePerOrder }));
  const tfRef = useRef<Timeframe>(initial.current.tf);
  const indRef = useRef<Set<IndKey>>(new Set(["vol", "ema20", "ema50", "rsi"]));
  const toolRef = useRef<Tool>("cursor");
  const pickRef = useRef<PickTarget | null>(null);
  const trendStartRef = useRef<LinePoint | null>(null);
  const activeRef = useRef(false);
  const tradedRef = useRef(false);

  const [, setTick] = useState(0);
  const rerender = useCallback(() => setTick((t) => t + 1), []);
  const [seed, setSeed] = useState(initial.current.seed);
  const [instId, setInstId] = useState<InstrumentId>(initial.current.inst);
  const [tf, setTf] = useState<Timeframe>(initial.current.tf);
  const [inds, setInds] = useState<Set<IndKey>>(indRef.current);
  const [tool, setTool] = useState<Tool>("cursor");
  const [pick, setPick] = useState<PickTarget | null>(null);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [finished, setFinished] = useState(false);
  const [toast, setToast] = useState<Toast>(null);
  const [report, setReport] = useState<{ stats: Stats } | null>(null);
  const [copied, setCopied] = useState(false);
  const [tab, setTab] = useState<"trades" | "orders">("trades");

  // Order ticket
  const [side, setSide] = useState<Side>("buy");
  const [orderType, setOrderType] = useState<"market" | "limit">("market");
  const [qtyStr, setQtyStr] = useState("10");
  const [limitStr, setLimitStr] = useState("");
  const [slStr, setSlStr] = useState("");
  const [tpStr, setTpStr] = useState("");
  const [byRisk, setByRisk] = useState(true);
  const [riskStr, setRiskStr] = useState(String(TRADING_SIM.defaultRiskPct));
  const [posSlStr, setPosSlStr] = useState("");
  const [posTpStr, setPosTpStr] = useState("");

  const inst = getInstrument(instId);
  const broker = brokerRef.current;
  const instIdRef = useRef(instId);
  instIdRef.current = instId;

  // ── Helpers that read refs ──────────────────────────────────
  const showToast = useCallback((text: string, tone: "good" | "bad" | "info" = "info") => setToast({ text, tone }), []);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 3800);
    return () => window.clearTimeout(id);
  }, [toast]);

  const timeToLogical = useCallback((time: number): number | null => {
    const cs = candlesRef.current;
    if (!cs.length) return null;
    const last = cs.length - 1;
    if (time >= cs[last].time) return last + Math.floor((time - cs[last].time) / tfSeconds(tfRef.current));
    let lo = 0;
    let hi = last;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (cs[mid].time <= time) lo = mid;
      else hi = mid - 1;
    }
    return lo;
  }, []);

  const logicalToTime = useCallback((logical: number): number | null => {
    const cs = candlesRef.current;
    if (!cs.length) return null;
    const i = Math.round(logical);
    const last = cs.length - 1;
    if (i <= 0) return cs[0].time;
    if (i <= last) return cs[i].time;
    return cs[last].time + (i - last) * tfSeconds(tfRef.current);
  }, []);

  const lineData = (cs: Candle[], s: Series) =>
    cs.map((c, i) => (s[i] === null ? { time: c.time as UTCTimestamp } : { time: c.time as UTCTimestamp, value: s[i] as number }));

  const computeInd = (key: IndKey, cs: Candle[]): Series[] => {
    const closes = cs.map((c) => c.close);
    switch (key) {
      case "ema20":
        return [ema(closes, 20)];
      case "ema50":
        return [ema(closes, 50)];
      case "vwap":
        return [tfRef.current === 1440 ? cs.map(() => null) : vwap(cs)];
      case "bb": {
        const b = bollinger(closes, 20, 2);
        return [b.upper, b.middle, b.lower];
      }
      case "rsi":
        return [rsi(closes, 14)];
      default:
        return [];
    }
  };

  const volPoint = (c: Candle) => ({
    time: c.time as UTCTimestamp,
    value: c.volume,
    color: c.close >= c.open ? "rgba(34, 197, 94, 0.32)" : "rgba(239, 68, 68, 0.32)",
  });

  /** Adds or removes indicator series to match the toggles, then fills them. */
  const syncIndicators = useCallback(() => {
    const chart = chartRef.current;
    if (!chart) return;
    const cs = candlesRef.current;
    const on = indRef.current;

    // Volume
    if (on.has("vol") && !volRef.current) {
      volRef.current = chart.addSeries(HistogramSeries, { priceFormat: { type: "volume" }, priceScaleId: "vol", lastValueVisible: false, priceLineVisible: false }, 0);
      chart.priceScale("vol").applyOptions({ scaleMargins: { top: 0.82, bottom: 0 } });
    } else if (!on.has("vol") && volRef.current) {
      chart.removeSeries(volRef.current);
      volRef.current = null;
    }
    volRef.current?.setData(cs.map(volPoint));

    for (const { key } of INDICATORS) {
      if (key === "vol") continue;
      const existing = indSeriesRef.current[key];
      if (!on.has(key)) {
        if (existing) {
          existing.forEach((s) => chart.removeSeries(s));
          delete indSeriesRef.current[key];
          if (key === "rsi") rsiLinesRef.current = [];
        }
        continue;
      }
      let list = existing;
      if (!list) {
        const base = { priceLineVisible: false, lastValueVisible: false, crosshairMarkerVisible: false } as const;
        if (key === "bb") {
          list = [0, 1, 2].map((i) =>
            chart.addSeries(LineSeries, { ...base, color: COLORS.bb, lineWidth: 1, lineStyle: i === 1 ? LineStyle.Dashed : LineStyle.Solid }, 0)
          );
        } else if (key === "rsi") {
          const s = chart.addSeries(
            LineSeries,
            { color: COLORS.rsi, lineWidth: 1, priceLineVisible: false, lastValueVisible: true, autoscaleInfoProvider: () => ({ priceRange: { minValue: 0, maxValue: 100 } }) },
            1
          );
          rsiLinesRef.current = [70, 30].map((p) =>
            s.createPriceLine({ price: p, color: "rgba(163, 158, 148, 0.45)", lineWidth: 1, lineStyle: LineStyle.Dashed, axisLabelVisible: false, title: "" })
          );
          chart.panes()[1]?.setHeight(96);
          list = [s];
        } else {
          list = [chart.addSeries(LineSeries, { ...base, color: COLORS[key], lineWidth: 2 }, 0)];
        }
        indSeriesRef.current[key] = list;
      }
      const values = computeInd(key, cs);
      list.forEach((s, i) => s.setData(lineData(cs, values[i])));
    }
  }, []);

  const updateIndicatorsLast = useCallback(() => {
    const cs = candlesRef.current;
    const last = cs[cs.length - 1];
    if (!last) return;
    volRef.current?.update(volPoint(last));
    for (const { key } of INDICATORS) {
      const list = indSeriesRef.current[key];
      if (!list) continue;
      const values = computeInd(key, cs);
      list.forEach((s, i) => {
        const v = values[i][cs.length - 1];
        s.update(v === null ? { time: last.time as UTCTimestamp } : { time: last.time as UTCTimestamp, value: v });
      });
    }
  }, []);

  const syncMarkers = useCallback(() => {
    const m = markersRef.current;
    if (!m) return;
    const tfNow = tfRef.current;
    const markers: SeriesMarker<Time>[] = brokerRef.current.fills.map((f: Fill) => {
      const buy = f.side === "buy";
      const text = f.reason === "sl" ? "SL" : f.reason === "tp" ? "TGT" : f.reason === "close" || f.reason === "end" ? "Exit" : `${buy ? "B" : "S"} ${f.qty}`;
      return {
        time: bucketTimeFromTime(f.time, tfNow) as UTCTimestamp,
        position: buy ? "belowBar" : "aboveBar",
        color: buy ? "#60a5fa" : "#fb923c",
        shape: buy ? "arrowUp" : "arrowDown",
        text,
      };
    });
    markers.sort((a, b) => (a.time as number) - (b.time as number));
    m.setMarkers(markers);
  }, []);

  /** Lines on the price axis for the open position and pending orders. */
  const syncOrderLines = useCallback(() => {
    const s = candleRef.current;
    if (!s) return;
    orderLinesRef.current.forEach((l) => s.removePriceLine(l));
    orderLinesRef.current = [];
    const b = brokerRef.current;
    const p = b.position;
    const add = (price: number, color: string, title: string, style: LineStyle) =>
      orderLinesRef.current.push(s.createPriceLine({ price, color, lineWidth: 1, lineStyle: style, axisLabelVisible: true, title }));
    if (p) {
      add(p.avg, COLORS.entry, `${p.qty > 0 ? "LONG" : "SHORT"} ${Math.abs(p.qty)}`, LineStyle.Solid);
      if (p.sl !== null) add(p.sl, DOWN, "SL", LineStyle.Dashed);
      if (p.tp !== null) add(p.tp, UP, "TGT", LineStyle.Dashed);
    }
    for (const o of b.pending) add(o.price, COLORS.pending, `${o.side === "buy" ? "BUY" : "SELL"} LMT ${o.qty}`, LineStyle.Dotted);
  }, []);

  const refreshPositionFields = useCallback(() => {
    const p = brokerRef.current.position;
    setPosSlStr(p?.sl != null ? p.sl.toFixed(2) : "");
    setPosTpStr(p?.tp != null ? p.tp.toFixed(2) : "");
  }, []);

  const updateLegend = useCallback((c?: Candle) => {
    const el = legendRef.current;
    const cs = candlesRef.current;
    const candle = c ?? cs[cs.length - 1];
    if (!el || !candle) return;
    const i = cs.indexOf(candle);
    const prev = i > 0 ? cs[i - 1].close : candle.open;
    const ch = ((candle.close - prev) / prev) * 100;
    const cls = candle.close >= prev ? css.up : css.down;
    el.querySelector("[data-ohlc]")!.innerHTML =
      `<span>O <b>${fmtPrice(candle.open)}</b></span><span>H <b>${fmtPrice(candle.high)}</b></span>` +
      `<span>L <b>${fmtPrice(candle.low)}</b></span><span>C <b class="${cls}">${fmtPrice(candle.close)}</b></span>` +
      `<span class="${cls}">${fmtPct(ch)}</span><span>Vol <b>${intFmt.format(candle.volume)}</b></span>`;
  }, []);

  /** Rebuilds candles for the current timeframe and pushes everything to the chart. */
  const rebuild = useCallback(
    (resetView: boolean) => {
      const cs = aggregate(barsRef.current, idxRef.current + 1, tfRef.current);
      candlesRef.current = cs;
      candleRef.current?.setData(cs.map((c) => ({ time: c.time as UTCTimestamp, open: c.open, high: c.high, low: c.low, close: c.close })));
      syncIndicators();
      syncMarkers();
      syncOrderLines();
      drawingsRef.current?.update();
      updateLegend();
      if (resetView && chartRef.current) {
        const n = cs.length;
        chartRef.current.timeScale().setVisibleLogicalRange({ from: Math.max(0, n - 110), to: n + 6 });
      }
    },
    [syncIndicators, syncMarkers, syncOrderLines, updateLegend]
  );

  // ── Create the chart once ───────────────────────────────────
  useEffect(() => {
    const box = chartBoxRef.current;
    if (!box) return;
    const chart = createChart(box, {
      autoSize: true,
      layout: {
        background: { color: "#100f0c" },
        textColor: "#a39e94",
        fontSize: 11,
        attributionLogo: false,
        panes: { separatorColor: "rgba(243, 238, 230, 0.1)", separatorHoverColor: "rgba(245, 158, 11, 0.25)", enableResize: true },
      },
      grid: { vertLines: { color: "rgba(243, 238, 230, 0.035)" }, horzLines: { color: "rgba(243, 238, 230, 0.035)" } },
      crosshair: { mode: CrosshairMode.Normal },
      rightPriceScale: { borderColor: "rgba(243, 238, 230, 0.12)", scaleMargins: { top: 0.08, bottom: 0.2 } },
      timeScale: { borderColor: "rgba(243, 238, 230, 0.12)", timeVisible: true, secondsVisible: false, rightOffset: 6, barSpacing: 8 },
      localization: { priceFormatter: (p: number) => priceFmt.format(p) },
    });
    chartRef.current = chart;
    const candles = chart.addSeries(CandlestickSeries, {
      upColor: UP,
      downColor: DOWN,
      borderUpColor: UP,
      borderDownColor: DOWN,
      wickUpColor: UP,
      wickDownColor: DOWN,
      priceLineColor: "rgba(243, 238, 230, 0.35)",
    });
    candleRef.current = candles;
    markersRef.current = createSeriesMarkers(candles, []);
    const drawings = new DrawingsPrimitive({ timeToLogical });
    candles.attachPrimitive(drawings);
    drawingsRef.current = drawings;

    const priceAt = (x: number, y: number) => {
      const price = candles.coordinateToPrice(y);
      const logical = chart.timeScale().coordinateToLogical(x);
      if (price === null || logical === null) return null;
      const time = logicalToTime(logical);
      if (time === null) return null;
      const tick = getInstrument(instIdRef.current).tick;
      return { price: Math.round(price / tick) * tick, time };
    };

    const onTap = (x: number, y: number) => {
      const target = pickRef.current;
      const t = toolRef.current;
      if (!target && t === "cursor") return;
      const at = priceAt(x, y);
      if (!at) return;
      if (target) {
        const v = at.price.toFixed(2);
        if (target === "sl") setSlStr(v);
        else if (target === "tp") setTpStr(v);
        else if (target === "limit") setLimitStr(v);
        else if (target === "posSl") setPosSlStr(v);
        else if (target === "posTp") setPosTpStr(v);
        pickRef.current = null;
        setPick(null);
        return;
      }
      if (t === "hline") {
        hLinesRef.current.push(candles.createPriceLine({ price: at.price, color: COLORS.hline, lineWidth: 1, lineStyle: LineStyle.Solid, axisLabelVisible: true, title: "" }));
        toolRef.current = "cursor";
        setTool("cursor");
      } else if (t === "trend") {
        if (!trendStartRef.current) {
          trendStartRef.current = at;
          drawings.preview = { a: at, b: at };
          drawings.update();
          rerender();
        } else {
          drawings.lines.push({ a: trendStartRef.current, b: at });
          drawings.preview = null;
          trendStartRef.current = null;
          drawings.update();
          toolRef.current = "cursor";
          setTool("cursor");
        }
      }
    };

    // Taps are read from pointer events rather than the chart's click event, because the chart
    // treats two clicks within half a second as a double-click and drops the second one.
    let down: { x: number; y: number; id: number } | null = null;
    const local = (e: PointerEvent) => {
      const r = box.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      down = { ...local(e), id: e.pointerId };
    };
    const onPointerUp = (e: PointerEvent) => {
      if (!down || e.pointerId !== down.id) return;
      const p = local(e);
      const moved = Math.hypot(p.x - down.x, p.y - down.y);
      down = null;
      if (moved > 8) return; // a drag pans the chart; only a tap places something
      const paneHeight = chart.panes()[0]?.getHeight() ?? 0;
      if (p.y < 0 || p.y > paneHeight || p.x < 0 || p.x > chart.timeScale().width()) return;
      onTap(p.x, p.y);
    };

    const onMove = (param: MouseEventParams<Time>) => {
      if (trendStartRef.current && toolRef.current === "trend" && param.point) {
        const at = priceAt(param.point.x, param.point.y);
        if (at) {
          drawings.preview = { a: trendStartRef.current, b: at };
          drawings.update();
        }
      }
      const cs = candlesRef.current;
      const i = param.logical !== undefined ? Math.round(param.logical) : -1;
      updateLegend(param.time !== undefined && i >= 0 && i < cs.length ? cs[i] : undefined);
    };

    box.addEventListener("pointerdown", onPointerDown, true);
    box.addEventListener("pointerup", onPointerUp, true);
    chart.subscribeCrosshairMove(onMove);
    return () => {
      box.removeEventListener("pointerdown", onPointerDown, true);
      box.removeEventListener("pointerup", onPointerUp, true);
      chart.unsubscribeCrosshairMove(onMove);
      chart.remove();
      chartRef.current = null;
      candleRef.current = null;
      volRef.current = null;
      indSeriesRef.current = {};
      markersRef.current = null;
      drawingsRef.current = null;
      hLinesRef.current = [];
      orderLinesRef.current = [];
      ticketLinesRef.current = [];
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── New chart: seed or instrument changed ───────────────────
  useEffect(() => {
    barsRef.current = generateBars(seed, getInstrument(instId));
    idxRef.current = HISTORY_BARS - 1;
    brokerRef.current = new Broker({ startingCapital: TRADING_SIM.startingCapital, chargePerOrder: TRADING_SIM.chargePerOrder });
    brokerRef.current.seed(barsRef.current[idxRef.current]);
    const s = candleRef.current;
    if (s) {
      hLinesRef.current.forEach((l) => s.removePriceLine(l));
      hLinesRef.current = [];
    }
    if (drawingsRef.current) {
      drawingsRef.current.lines = [];
      drawingsRef.current.preview = null;
    }
    trendStartRef.current = null;
    tradedRef.current = false;
    setPlaying(false);
    setFinished(false);
    setReport(null);
    setLimitStr("");
    setSlStr("");
    setTpStr("");
    refreshPositionFields();
    rebuild(true);
    rerender();
  }, [seed, instId, rebuild, rerender, refreshPositionFields]);

  // Timeframe change keeps the session, only regroups candles.
  useEffect(() => {
    if (tfRef.current === tf) return;
    tfRef.current = tf;
    rebuild(true);
  }, [tf, rebuild]);

  useEffect(() => {
    indRef.current = inds;
    syncIndicators();
  }, [inds, syncIndicators]);

  // ── Replay ──────────────────────────────────────────────────
  const finishSession = useCallback(
    (auto: boolean) => {
      const b = brokerRef.current;
      setPlaying(false);
      if (b.position) b.closePosition("end");
      b.pending = [];
      syncMarkers();
      syncOrderLines();
      refreshPositionFields();
      setFinished(true);
      const stats = computeStats(b);
      setReport({ stats });
      trackEvent("sim_report", auto ? "end_of_chart" : "finish_button");
      rerender();
    },
    [rerender, syncMarkers, syncOrderLines, refreshPositionFields]
  );

  /** Reveals 5-minute bars up to and including index `target`. */
  const advanceTo = useCallback(
    (target: number) => {
      const bars = barsRef.current;
      const b = brokerRef.current;
      const end = Math.min(target, bars.length - 1);
      let filled: Fill[] = [];
      while (idxRef.current < end) {
        idxRef.current++;
        const bar = bars[idxRef.current];
        filled = filled.concat(b.onBar(bar));
        pushBar(candlesRef.current, bar, tfRef.current);
        const last = candlesRef.current[candlesRef.current.length - 1];
        candleRef.current?.update({ time: last.time as UTCTimestamp, open: last.open, high: last.high, low: last.low, close: last.close });
        updateIndicatorsLast();
      }
      updateLegend();
      if (filled.length) {
        syncMarkers();
        syncOrderLines();
        refreshPositionFields();
        const exit = [...filled].reverse().find((f) => f.reason === "sl" || f.reason === "tp");
        const lastTrade = b.trades[b.trades.length - 1];
        if (exit && lastTrade) {
          showToast(
            `${exit.reason === "sl" ? "Stop-loss hit" : "Target hit"} at ${fmtPrice(exit.price)}: ${fmtMoney(lastTrade.pnl, true)}`,
            lastTrade.pnl >= 0 ? "good" : "bad"
          );
        } else {
          const lim = filled.find((f) => f.reason === "limit");
          if (lim) showToast(`Limit order filled: ${lim.side === "buy" ? "bought" : "sold"} ${lim.qty} at ${fmtPrice(lim.price)}`, "info");
        }
      }
      rerender();
      if (idxRef.current >= bars.length - 1) finishSession(true);
    },
    [finishSession, refreshPositionFields, rerender, showToast, syncMarkers, syncOrderLines, updateIndicatorsLast, updateLegend]
  );

  const nextCandle = useCallback(() => {
    if (finished) return;
    const bars = barsRef.current;
    if (idxRef.current >= bars.length - 1) return;
    advanceTo(lastIndexOfCandle(bars, idxRef.current + 1, tfRef.current));
  }, [advanceTo, finished]);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => advanceTo(idxRef.current + 1), SPEEDS[speed].ms);
    return () => window.clearInterval(id);
  }, [playing, speed, advanceTo]);

  // Keyboard: Space plays or pauses, → shows the next candle. Only after the student has clicked into the simulator.
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      activeRef.current = !!wrapRef.current?.contains(e.target as Node);
    };
    const onKey = (e: KeyboardEvent) => {
      if (!activeRef.current || e.metaKey || e.ctrlKey || e.altKey) return;
      const el = e.target as HTMLElement;
      if (el && (el.tagName === "INPUT" || el.tagName === "SELECT" || el.tagName === "TEXTAREA" || el.isContentEditable)) return;
      if (e.key === " " && el.tagName !== "BUTTON") {
        e.preventDefault();
        if (!finished) setPlaying((p) => !p);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setPlaying(false);
        nextCandle();
      } else if (e.key === "Escape") {
        pickRef.current = null;
        setPick(null);
        trendStartRef.current = null;
        if (drawingsRef.current) {
          drawingsRef.current.preview = null;
          drawingsRef.current.update();
        }
        toolRef.current = "cursor";
        setTool("cursor");
      }
    };
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [finished, nextCandle]);

  // ── Order ticket maths ──────────────────────────────────────
  const lastPrice = broker.lastPrice;
  const equity = broker.equity;
  const entryRef = orderType === "market" ? lastPrice : parseNum(limitStr) ?? 0;
  const sl = parseNum(slStr);
  const tp = parseNum(tpStr);
  const riskPct = parseNum(riskStr);
  const maxAffordable = entryRef > 0 ? Math.floor(equity / entryRef) : 0;
  let qty = Math.floor(parseNum(qtyStr) ?? 0);
  let sizingNote = "";
  if (byRisk) {
    if (sl !== null && riskPct !== null && entryRef > 0 && Math.abs(entryRef - sl) > 0) {
      qty = Math.floor((equity * riskPct) / 100 / Math.abs(entryRef - sl));
      if (qty > maxAffordable) {
        qty = maxAffordable;
        sizingNote = "Capped at what your virtual funds can buy.";
      }
      if (qty < 1) sizingNote = "The stop is too far away for this risk. Move it closer or raise the risk %.";
    } else {
      qty = 0;
      sizingNote = "Set a stop-loss to size the trade by risk.";
    }
  }
  const bracketError = entryRef > 0 ? broker.validateBracket(side, entryRef, sl, tp) : null;
  const riskAmt = sl !== null && entryRef > 0 && qty > 0 ? Math.abs(entryRef - sl) * qty : null;
  const rewardAmt = tp !== null && entryRef > 0 && qty > 0 ? Math.abs(tp - entryRef) * qty : null;
  const rr = riskAmt && rewardAmt ? rewardAmt / riskAmt : null;

  // Faint lines on the chart for the ticket's stop, target and limit before the order is placed.
  useEffect(() => {
    const s = candleRef.current;
    if (!s) return;
    ticketLinesRef.current.forEach((l) => s.removePriceLine(l));
    ticketLinesRef.current = [];
    if (finished) return;
    const add = (price: number, color: string, title: string) =>
      ticketLinesRef.current.push(s.createPriceLine({ price, color, lineWidth: 1, lineStyle: LineStyle.LargeDashed, axisLabelVisible: false, title }));
    const lim = parseNum(limitStr);
    if (orderType === "limit" && lim) add(lim, "rgba(163, 158, 148, 0.55)", "limit?");
    if (sl && !bracketError) add(sl, "rgba(239, 68, 68, 0.5)", "SL?");
    if (tp && !bracketError) add(tp, "rgba(34, 197, 94, 0.5)", "TGT?");
  }, [slStr, tpStr, limitStr, orderType, bracketError, finished, sl, tp]);

  const placeOrder = () => {
    if (finished) return;
    const b = brokerRef.current;
    if (qty < 1) {
      showToast(byRisk ? sizingNote || "Enter a quantity." : "Enter a quantity of 1 or more.", "bad");
      return;
    }
    const res = orderType === "market" ? b.marketOrder(side, qty, sl, tp) : b.limitOrder(side, qty, parseNum(limitStr) ?? 0, sl, tp);
    if (!res.ok) {
      showToast(res.error, "bad");
      return;
    }
    if (!tradedRef.current) {
      tradedRef.current = true;
      trackEvent("sim_first_trade", "trading_simulator");
    }
    showToast(
      orderType === "market"
        ? `${side === "buy" ? "Bought" : "Sold"} ${qty} at ${fmtPrice(b.lastPrice)}${sl === null ? ". No stop-loss set." : ""}`
        : `Limit order placed: ${side} ${qty} at ${fmtPrice(parseNum(limitStr) ?? 0)}`,
      orderType === "market" && sl === null ? "bad" : "info"
    );
    setSlStr("");
    setTpStr("");
    setLimitStr("");
    syncMarkers();
    syncOrderLines();
    refreshPositionFields();
    rerender();
  };

  const updateBracket = () => {
    const res = brokerRef.current.setBracket(parseNum(posSlStr), parseNum(posTpStr));
    if (!res.ok) showToast(res.error, "bad");
    else showToast("Stop-loss and target updated.", "info");
    syncOrderLines();
    rerender();
  };

  const closePosition = () => {
    const b = brokerRef.current;
    const res = b.closePosition("close");
    if (!res.ok) return;
    const t = b.trades[b.trades.length - 1];
    showToast(`Position closed: ${fmtMoney(t.pnl, true)}`, t.pnl >= 0 ? "good" : "bad");
    syncMarkers();
    syncOrderLines();
    refreshPositionFields();
    rerender();
  };

  const cancelOrder = (id: number) => {
    brokerRef.current.cancelOrder(id);
    syncOrderLines();
    rerender();
  };

  const newChart = () => {
    const b = brokerRef.current;
    if ((b.trades.length || b.position) && !finished && !window.confirm("Start a new chart? Your trades on this chart will be cleared.")) return;
    setSeed(randomSeed());
  };

  const chooseTool = (t: Tool) => {
    pickRef.current = null;
    setPick(null);
    trendStartRef.current = null;
    if (drawingsRef.current) {
      drawingsRef.current.preview = null;
      drawingsRef.current.update();
    }
    const next = toolRef.current === t ? "cursor" : t;
    toolRef.current = next;
    setTool(next);
  };

  const startPick = (target: PickTarget) => {
    const next = pickRef.current === target ? null : target;
    pickRef.current = next;
    setPick(next);
    toolRef.current = "cursor";
    setTool("cursor");
  };

  const clearDrawings = () => {
    const s = candleRef.current;
    if (s) hLinesRef.current.forEach((l) => s.removePriceLine(l));
    hLinesRef.current = [];
    if (drawingsRef.current) {
      drawingsRef.current.lines = [];
      drawingsRef.current.preview = null;
      drawingsRef.current.update();
    }
    trendStartRef.current = null;
  };

  const toggleInd = (k: IndKey) => {
    setInds((prev) => {
      const next = new Set(prev);
      if (next.has(k)) next.delete(k);
      else next.add(k);
      return next;
    });
  };

  // ── Sharing ─────────────────────────────────────────────────
  const chartUrl = () => {
    const origin = typeof window !== "undefined" ? window.location.origin : "https://www.techiitfly.com";
    return `${origin}${TRADING_SIM.path}?chart=${seed}&s=${instId}`;
  };
  const summary = (s: Stats) =>
    `My result: ${fmtMoney(s.netPnl, true)} (${fmtPct(s.returnPct)}) in ${s.trades} trade${s.trades === 1 ? "" : "s"}${s.score !== null ? `, discipline score ${s.score}/100` : ""}.`;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(chartUrl());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast(chartUrl(), "info");
    }
    trackEvent("sim_share", "copy_link");
  };

  // ── Derived numbers for the panels ──────────────────────────
  const p = broker.position;
  const bars = barsRef.current;
  const revealed = Math.max(0, idxRef.current - (HISTORY_BARS - 1));
  const replayTotal = Math.max(1, bars.length - HISTORY_BARS);
  const dayNow = bars[idxRef.current] ? bars[idxRef.current].day - HISTORY_DAYS + 1 : 1;
  const replayDays = TOTAL_DAYS - HISTORY_DAYS;
  const netPnl = equity - TRADING_SIM.startingCapital;
  const stats = computeStats(broker);
  const tfLabel = TIMEFRAMES.find((t) => t.value === tf)?.label ?? "";

  return (
    <div ref={wrapRef} className={`force-dark ${css.sim}`}>
      {/* Toolbar */}
      <div className={css.toolbar} role="toolbar" aria-label="Chart settings">
        <label className={css.selectWrap}>
          <span className="sr-only">Instrument</span>
          <select
            className={css.select}
            value={instId}
            onChange={(e) => {
              const b = brokerRef.current;
              if ((b.trades.length || b.position) && !finished && !window.confirm("Switch instrument? Your trades on this chart will be cleared.")) return;
              setInstId(e.target.value as InstrumentId);
            }}
          >
            {INSTRUMENTS.map((i) => (
              <option key={i.id} value={i.id}>
                {i.short} · {i.name}
              </option>
            ))}
          </select>
        </label>
        <div className={css.group} aria-label="Timeframe">
          {TIMEFRAMES.map((t) => (
            <button key={t.value} type="button" className={`${css.chip} ${tf === t.value ? css.chipOn : ""}`} aria-pressed={tf === t.value} onClick={() => setTf(t.value)}>
              {t.label}
            </button>
          ))}
        </div>
        <div className={css.group} aria-label="Indicators">
          {INDICATORS.map((ind) => (
            <button
              key={ind.key}
              type="button"
              title={ind.title}
              className={`${css.chip} ${inds.has(ind.key) ? css.chipOn : ""}`}
              aria-pressed={inds.has(ind.key)}
              onClick={() => toggleInd(ind.key)}
            >
              {ind.label}
            </button>
          ))}
        </div>
        <div className={css.group} aria-label="Drawing tools">
          <button type="button" className={`${css.chip} ${tool === "hline" ? css.chipOn : ""}`} aria-pressed={tool === "hline"} onClick={() => chooseTool("hline")} title="Click the chart to draw a horizontal line, for example at support or resistance">
            ― Line
          </button>
          <button type="button" className={`${css.chip} ${tool === "trend" ? css.chipOn : ""}`} aria-pressed={tool === "trend"} onClick={() => chooseTool("trend")} title="Click two points to draw a trend line">
            ╱ Trend
          </button>
          <button type="button" className={css.chip} onClick={clearDrawings} title="Remove your lines">
            Clear
          </button>
        </div>
      </div>

      <div className={css.layout}>
        <div className={css.chartCol}>
          <div className={`${css.chartWrap} ${tool !== "cursor" || pick ? css.drawing : ""}`}>
            <div ref={chartBoxRef} className={css.chart} />
            <div ref={legendRef} className={css.legend} aria-hidden="true">
              <div className={css.legendTitle}>
                {inst.short} · {tfLabel} · <span className={css.simTag}>Simulated prices</span>
              </div>
              <div className={css.ohlc} data-ohlc="" />
            </div>
            {(pick || tool !== "cursor") && (
              <div className={css.hint} role="status">
                {pick
                  ? `Click the chart to set the ${PICK_LABEL[pick]}.`
                  : tool === "hline"
                    ? "Click the chart to place a horizontal line."
                    : trendStartRef.current
                      ? "Click the second point of the trend line."
                      : "Click the first point of the trend line."}{" "}
                <button
                  type="button"
                  onClick={() => {
                    pickRef.current = null;
                    setPick(null);
                    chooseTool("cursor");
                  }}
                >
                  Cancel
                </button>
              </div>
            )}
            {toast && (
              <div className={`${css.toast} ${toast.tone === "good" ? css.toastGood : toast.tone === "bad" ? css.toastBad : ""}`} role="status">
                {toast.text}
              </div>
            )}
          </div>

          {/* Replay controls */}
          <div className={css.replay}>
            <button type="button" className={css.playBtn} onClick={() => setPlaying((v) => !v)} disabled={finished} aria-label={playing ? "Pause" : "Play"}>
              {playing ? "❚❚ Pause" : "▶ Play"}
            </button>
            <button
              type="button"
              className={css.btn}
              onClick={() => {
                setPlaying(false);
                nextCandle();
              }}
              disabled={finished}
              title="Show the next candle (→ key)"
            >
              Next candle ›
            </button>
            <div className={css.group} aria-label="Replay speed">
              {SPEEDS.map((s, i) => (
                <button key={s.label} type="button" className={`${css.chip} ${speed === i ? css.chipOn : ""}`} aria-pressed={speed === i} onClick={() => setSpeed(i)}>
                  {s.label}
                </button>
              ))}
            </div>
            <div className={css.progress} title={`${revealed} of ${replayTotal} five-minute bars`}>
              <span>
                Day {Math.min(Math.max(dayNow, 1), replayDays)} of {replayDays}
              </span>
              <div className={css.bar}>
                <div style={{ width: `${(revealed / replayTotal) * 100}%` }} />
              </div>
            </div>
            <div className={css.replayRight}>
              <button type="button" className={css.btn} onClick={newChart}>
                New chart
              </button>
              <button type="button" className={css.btnAccent} onClick={() => (finished ? setReport({ stats: computeStats(brokerRef.current) }) : finishSession(false))}>
                {finished ? "See report" : "Finish & get report"}
              </button>
            </div>
          </div>

        </div>

        {/* Right panel */}
        <aside className={css.panel} aria-label="Account and orders">
          <div className={css.account}>
            <div>
              <span>Equity</span>
              <b>{fmtMoney(equity)}</b>
            </div>
            <div>
              <span>Net P&amp;L</span>
              <b className={netPnl > 0 ? css.up : netPnl < 0 ? css.down : ""}>
                {fmtMoney(netPnl, true)} <small>{fmtPct((netPnl / TRADING_SIM.startingCapital) * 100)}</small>
              </b>
            </div>
            <div>
              <span>Win rate</span>
              <b>{stats.trades ? `${Math.round(stats.winRate * 100)}%` : "–"}</b>
            </div>
            <div>
              <span>Charges</span>
              <b>{fmtMoney(broker.totalCharges)}</b>
            </div>
          </div>

          {p && (
            <div className={css.position}>
              <div className={css.posHead}>
                <b className={p.qty > 0 ? css.up : css.down}>
                  {p.qty > 0 ? "LONG" : "SHORT"} {Math.abs(p.qty)}
                </b>
                <span>avg {fmtPrice(p.avg)}</span>
              </div>
              <div className={css.posPnl}>
                <span>Open P&amp;L</span>
                <b className={broker.unrealized >= 0 ? css.up : css.down}>
                  {fmtMoney(broker.unrealized, true)} <small>{fmtPct(((lastPrice - p.avg) / p.avg) * 100 * Math.sign(p.qty))}</small>
                </b>
              </div>
              <div className={css.row2}>
                <label>
                  Stop-loss
                  <span className={css.inputPick}>
                    <input inputMode="decimal" value={posSlStr} onChange={(e) => setPosSlStr(e.target.value)} placeholder="none" />
                    <button type="button" className={pick === "posSl" ? css.pickOn : ""} onClick={() => startPick("posSl")} title="Pick on chart">
                      ⌖
                    </button>
                  </span>
                </label>
                <label>
                  Target
                  <span className={css.inputPick}>
                    <input inputMode="decimal" value={posTpStr} onChange={(e) => setPosTpStr(e.target.value)} placeholder="none" />
                    <button type="button" className={pick === "posTp" ? css.pickOn : ""} onClick={() => startPick("posTp")} title="Pick on chart">
                      ⌖
                    </button>
                  </span>
                </label>
              </div>
              <div className={css.row2}>
                <button type="button" className={css.btn} onClick={updateBracket}>
                  Update SL / target
                </button>
                <button type="button" className={css.btnClose} onClick={closePosition}>
                  Close position
                </button>
              </div>
            </div>
          )}

          <form
            className={css.ticket}
            onSubmit={(e) => {
              e.preventDefault();
              placeOrder();
            }}
          >
            <div className={css.sideToggle}>
              <button type="button" className={side === "buy" ? css.buyOn : ""} aria-pressed={side === "buy"} onClick={() => setSide("buy")}>
                Buy
              </button>
              <button type="button" className={side === "sell" ? css.sellOn : ""} aria-pressed={side === "sell"} onClick={() => setSide("sell")}>
                Sell
              </button>
            </div>
            <div className={css.lastPrice}>
              <span>Last price</span>
              <b>{fmtPrice(lastPrice)}</b>
            </div>
            <div className={css.typeToggle}>
              <button type="button" className={orderType === "market" ? css.chipOn : ""} aria-pressed={orderType === "market"} onClick={() => setOrderType("market")}>
                Market
              </button>
              <button type="button" className={orderType === "limit" ? css.chipOn : ""} aria-pressed={orderType === "limit"} onClick={() => setOrderType("limit")}>
                Limit
              </button>
            </div>
            {orderType === "limit" && (
              <label>
                Limit price
                <span className={css.inputPick}>
                  <input inputMode="decimal" value={limitStr} onChange={(e) => setLimitStr(e.target.value)} placeholder={side === "buy" ? "below last price" : "above last price"} />
                  <button type="button" className={pick === "limit" ? css.pickOn : ""} onClick={() => startPick("limit")} title="Pick on chart">
                    ⌖
                  </button>
                </span>
              </label>
            )}
            <div className={css.row2}>
              <label>
                Stop-loss
                <span className={css.inputPick}>
                  <input inputMode="decimal" value={slStr} onChange={(e) => setSlStr(e.target.value)} placeholder="price" />
                  <button type="button" className={pick === "sl" ? css.pickOn : ""} onClick={() => startPick("sl")} title="Pick on chart">
                    ⌖
                  </button>
                </span>
              </label>
              <label>
                Target
                <span className={css.inputPick}>
                  <input inputMode="decimal" value={tpStr} onChange={(e) => setTpStr(e.target.value)} placeholder="optional" />
                  <button type="button" className={pick === "tp" ? css.pickOn : ""} onClick={() => startPick("tp")} title="Pick on chart">
                    ⌖
                  </button>
                </span>
              </label>
            </div>
            <label className={css.check}>
              <input type="checkbox" checked={byRisk} onChange={(e) => setByRisk(e.target.checked)} /> Size by risk
            </label>
            {byRisk ? (
              <label>
                Risk per trade (% of equity)
                <input inputMode="decimal" value={riskStr} onChange={(e) => setRiskStr(e.target.value)} />
              </label>
            ) : (
              <label>
                Quantity
                <input inputMode="numeric" value={qtyStr} onChange={(e) => setQtyStr(e.target.value)} />
              </label>
            )}
            <dl className={css.calc}>
              <div>
                <dt>Quantity</dt>
                <dd>{qty > 0 ? intFmt.format(qty) : "–"}</dd>
              </div>
              <div>
                <dt>Value</dt>
                <dd>{qty > 0 && entryRef > 0 ? fmtMoney(qty * entryRef) : "–"}</dd>
              </div>
              <div>
                <dt>Risk</dt>
                <dd className={riskAmt !== null ? css.down : ""}>{riskAmt !== null ? `${fmtMoney(riskAmt)} (${((riskAmt / equity) * 100).toFixed(1)}%)` : "no stop"}</dd>
              </div>
              <div>
                <dt>Reward : risk</dt>
                <dd>{rr !== null ? `${rr.toFixed(1)} : 1` : "–"}</dd>
              </div>
            </dl>
            {(bracketError || sizingNote) && <p className={css.note}>{bracketError || sizingNote}</p>}
            <button type="submit" className={side === "buy" ? css.submitBuy : css.submitSell} disabled={finished}>
              {side === "buy" ? "Buy" : "Sell"} {qty > 0 ? intFmt.format(qty) : ""} {orderType === "market" ? "at market" : "limit"}
            </button>
            <p className={css.small}>
              Virtual money only. {fmtMoney(TRADING_SIM.chargePerOrder)} charge per order. Keys: Space play/pause, → next candle.
            </p>
          </form>
        </aside>

        {/* Trades and orders */}
        <div className={css.tabs}>
          <div className={css.tabBar} role="tablist">
            <button type="button" role="tab" aria-selected={tab === "trades"} className={tab === "trades" ? css.tabOn : ""} onClick={() => setTab("trades")}>
              Trade history ({broker.trades.length})
            </button>
            <button type="button" role="tab" aria-selected={tab === "orders"} className={tab === "orders" ? css.tabOn : ""} onClick={() => setTab("orders")}>
              Pending orders ({broker.pending.length})
            </button>
          </div>
          {tab === "trades" ? (
            broker.trades.length === 0 ? (
              <p className={css.empty}>No closed trades yet. Press Play, wait for a setup, then place an order on the right.</p>
            ) : (
              <div className={css.tableWrap}>
                <table className={css.table}>
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Side</th>
                      <th>Qty</th>
                      <th>Entry</th>
                      <th>Exit</th>
                      <th>Exit reason</th>
                      <th>Stop?</th>
                      <th>R</th>
                      <th>P&amp;L</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...broker.trades].reverse().map((t, i) => (
                      <tr key={t.id}>
                        <td>{broker.trades.length - i}</td>
                        <td className={t.direction === "long" ? css.up : css.down}>{t.direction === "long" ? "Long" : "Short"}</td>
                        <td>{t.qty}</td>
                        <td>
                          {fmtPrice(t.entryPrice)}
                          <small>{fmtTime(t.entryTime)}</small>
                        </td>
                        <td>
                          {fmtPrice(t.exitPrice)}
                          <small>{fmtTime(t.exitTime)}</small>
                        </td>
                        <td>{{ manual: "Closed", sl: "Stop-loss", tp: "Target", end: "Chart ended", flip: "Reversed" }[t.exitReason]}</td>
                        <td>{t.hadStop ? "Yes" : <span className={css.down}>No</span>}</td>
                        <td>{t.r !== null ? `${t.r > 0 ? "+" : ""}${t.r.toFixed(1)}R` : "–"}</td>
                        <td className={t.pnl >= 0 ? css.up : css.down}>{fmtMoney(t.pnl, true)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          ) : broker.pending.length === 0 ? (
            <p className={css.empty}>No pending orders. A limit order waits here until the price reaches it.</p>
          ) : (
            <ul className={css.pendingList}>
              {broker.pending.map((o) => (
                <li key={o.id}>
                  <span className={o.side === "buy" ? css.up : css.down}>{o.side === "buy" ? "Buy" : "Sell"} limit</span> {o.qty} at {fmtPrice(o.price)}
                  {o.sl !== null && <> · SL {fmtPrice(o.sl)}</>}
                  {o.tp !== null && <> · TGT {fmtPrice(o.tp)}</>}
                  <button type="button" onClick={() => cancelOrder(o.id)}>
                    Cancel
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {report && (
        <ReportCard
          stats={report.stats}
          finished={finished}
          onClose={() => setReport(null)}
          onNew={() => setSeed(randomSeed())}
          onCopy={copyLink}
          copied={copied}
          shareText={TRADING_SIM.shareMessage(summary(report.stats), chartUrl())}
          talkUrl={getWhatsAppUrl(TRADING_SIM.studentWhatsAppMessage(summary(report.stats)))}
        />
      )}
    </div>
  );
}

function ReportCard({
  stats,
  finished,
  onClose,
  onNew,
  onCopy,
  copied,
  shareText,
  talkUrl,
}: {
  stats: Stats;
  finished: boolean;
  onClose: () => void;
  onNew: () => void;
  onCopy: () => void;
  copied: boolean;
  shareText: string;
  talkUrl: string;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    headingRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  const notes = feedback(stats, TRADING_SIM.startingCapital);
  return (
    <div className={css.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={css.report} role="dialog" aria-modal="true" aria-labelledby="sim-report-title">
        <button type="button" className={css.closeX} onClick={onClose} aria-label="Close report">
          ×
        </button>
        <h2 id="sim-report-title" ref={headingRef} tabIndex={-1}>
          Your practice report
        </h2>
        {!finished && <p className={css.small}>Chart still running. You can close this and keep trading.</p>}
        <div className={css.scoreRow}>
          <div className={css.scoreBox}>
            <span>Discipline score</span>
            <b>{stats.score !== null ? stats.score : "–"}</b>
            <small>{stats.score !== null ? "out of 100" : "needs 3 closed trades"}</small>
          </div>
          <div className={css.scoreBox}>
            <span>Net P&amp;L</span>
            <b className={stats.netPnl >= 0 ? css.up : css.down}>{fmtMoney(stats.netPnl, true)}</b>
            <small>{fmtPct(stats.returnPct)} on {fmtMoney(TRADING_SIM.startingCapital)}</small>
          </div>
        </div>
        <dl className={css.reportStats}>
          <div>
            <dt>Trades</dt>
            <dd>{stats.trades}</dd>
          </div>
          <div>
            <dt>Win rate</dt>
            <dd>{stats.trades ? `${Math.round(stats.winRate * 100)}%` : "–"}</dd>
          </div>
          <div>
            <dt>Avg win / avg loss</dt>
            <dd>
              {stats.wins ? fmtMoney(stats.avgWin) : "–"} / {stats.losses ? fmtMoney(stats.avgLoss) : "–"}
            </dd>
          </div>
          <div>
            <dt>Trades with a stop-loss</dt>
            <dd>{stats.trades ? `${Math.round(stats.stopUsage * 100)}%` : "–"}</dd>
          </div>
          <div>
            <dt>Worst dip from peak</dt>
            <dd>{stats.maxDrawdownPct ? `${stats.maxDrawdownPct.toFixed(1)}%` : "0%"}</dd>
          </div>
          <div>
            <dt>Charges paid</dt>
            <dd>{fmtMoney(stats.charges)}</dd>
          </div>
        </dl>
        <ul className={css.notes}>
          {notes.map((n) => (
            <li key={n.text} className={n.tone === "good" ? css.noteGood : n.tone === "warn" ? css.noteWarn : ""}>
              {n.text}
            </li>
          ))}
        </ul>
        <p className={css.small}>
          The score rewards process, not profit: 40 points for using a stop-loss, 30 for risking 2% or less per trade, 30 for average wins at least 1.5 times average losses.
        </p>
        <div className={css.reportActions}>
          <a
            className={css.btnAccent}
            href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("sim_share", "whatsapp_challenge")}
          >
            Challenge a friend on WhatsApp
          </a>
          <button type="button" className={css.btn} onClick={onCopy}>
            {copied ? "Link copied" : "Copy chart link"}
          </button>
          <button type="button" className={css.btn} onClick={onNew}>
            Try a new chart
          </button>
        </div>
        <div className={css.talk}>
          <p>
            <b>Want to learn trading with a mentor?</b> Send us your report on WhatsApp and we&rsquo;ll tell you what to work on next.
          </p>
          <a className={css.btnWa} href={talkUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("sim_whatsapp", "report_card")}>
            Send my report on WhatsApp
          </a>
        </div>
        <p className={css.disclaimer}>Practice only. Prices are simulated and nothing here is investment advice.</p>
      </div>
    </div>
  );
}
