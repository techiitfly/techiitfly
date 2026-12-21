// Trend lines drawn by the student, as a series primitive on the candle series.
// Points are stored as (time, price) so they stay put when the timeframe changes.

import type {
  IChartApiBase,
  IPrimitivePaneRenderer,
  IPrimitivePaneView,
  ISeriesApi,
  ISeriesPrimitive,
  SeriesAttachedParameter,
  SeriesType,
  Time,
} from "lightweight-charts";

type Target = Parameters<IPrimitivePaneRenderer["draw"]>[0];

export interface LinePoint {
  time: number;
  price: number;
}

export interface TrendLine {
  a: LinePoint;
  b: LinePoint;
}

/** Converts between stored times and the chart's logical (bar index) positions. */
export interface TimeResolver {
  timeToLogical(time: number): number | null;
}

const LINE_COLOR = "#60a5fa";
const PREVIEW_COLOR = "rgba(96, 165, 250, 0.6)";

export class DrawingsPrimitive implements ISeriesPrimitive<Time> {
  lines: TrendLine[] = [];
  preview: TrendLine | null = null;
  private chart: IChartApiBase<Time> | null = null;
  private series: ISeriesApi<SeriesType, Time> | null = null;
  private requestUpdate: (() => void) | null = null;
  private readonly view: IPrimitivePaneView;

  constructor(private resolver: TimeResolver) {
    const renderer: IPrimitivePaneRenderer = { draw: (target) => this.draw(target) };
    this.view = { renderer: () => renderer, zOrder: () => "top" };
  }

  attached(param: SeriesAttachedParameter<Time>) {
    this.chart = param.chart;
    this.series = param.series;
    this.requestUpdate = param.requestUpdate;
  }

  detached() {
    this.chart = null;
    this.series = null;
    this.requestUpdate = null;
  }

  paneViews() {
    return [this.view];
  }

  update() {
    this.requestUpdate?.();
  }

  private toXY(p: LinePoint): { x: number; y: number } | null {
    if (!this.chart || !this.series) return null;
    const logical = this.resolver.timeToLogical(p.time);
    if (logical === null) return null;
    const x = this.chart.timeScale().logicalToCoordinate(logical as never);
    const y = this.series.priceToCoordinate(p.price);
    if (x === null || y === null) return null;
    return { x, y };
  }

  private draw(target: Target) {
    const all = this.preview ? [...this.lines.map((l) => ({ l, preview: false })), { l: this.preview, preview: true }] : this.lines.map((l) => ({ l, preview: false }));
    if (!all.length) return;
    target.useBitmapCoordinateSpace((scope) => {
      const ctx = scope.context;
      const hr = scope.horizontalPixelRatio;
      const vr = scope.verticalPixelRatio;
      for (const { l, preview } of all) {
        const a = this.toXY(l.a);
        const b = this.toXY(l.b);
        if (!a || !b) continue;
        ctx.save();
        ctx.strokeStyle = preview ? PREVIEW_COLOR : LINE_COLOR;
        ctx.lineWidth = Math.max(1, Math.round(2 * hr));
        if (preview) ctx.setLineDash([6 * hr, 4 * hr]);
        ctx.beginPath();
        ctx.moveTo(a.x * hr, a.y * vr);
        ctx.lineTo(b.x * hr, b.y * vr);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = preview ? PREVIEW_COLOR : LINE_COLOR;
        for (const p of [a, b]) {
          ctx.beginPath();
          ctx.arc(p.x * hr, p.y * vr, 3.5 * hr, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    });
  }
}
