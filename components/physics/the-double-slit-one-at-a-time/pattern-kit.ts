import { drawLabel, formatTick, hexToRgba, niceTicks, type SceneTokens } from "@/components/physics/_shared";

/** Drawing parts the three figures of FIG.08 share: a plot, its curves, its legend, and dots on a screen. */

export interface PlotBox {
  left: number;
  right: number;
  top: number;
  bottom: number;
  /** Values at the two ends of the horizontal axis. */
  x0: number;
  x1: number;
}

export const toX = (p: PlotBox, v: number) => p.left + ((v - p.x0) / (p.x1 - p.x0)) * (p.right - p.left);
export const fromX = (p: PlotBox, px: number) => p.x0 + ((px - p.left) / (p.right - p.left)) * (p.x1 - p.x0);
export const inPlot = (p: PlotBox, x: number, y: number) =>
  x >= p.left && x <= p.right && y >= p.top && y <= p.bottom;

export interface LegendItem {
  text: string;
  color: string;
  dashed?: boolean;
}

/** Advance of the scene typeface at the small size (11 px), a little generous. */
const CHAR = 6.8;
const SWATCH = 22;
const GAP = 14;
export const LEGEND_ROW = 16;

/**
 * Which row each legend entry goes in, for a line of `width` pixels. Counted
 * from the number of letters, so the layout is known before anything is drawn.
 */
export function legendRows(items: readonly LegendItem[], width: number, scale: number): number[] {
  let row = 0;
  let used = 0;
  return items.map((item) => {
    const w = (SWATCH + item.text.length * CHAR) * scale;
    if (used > 0 && used + w > width) {
      row += 1;
      used = 0;
    }
    used += w + GAP * scale;
    return row;
  });
}

export const legendRowCount = (rows: readonly number[]) => (rows.at(-1) ?? 0) + 1;

/** Legend from (x, y): y is the middle of the first row. */
export function drawLegend(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  items: readonly LegendItem[],
  rows: readonly number[],
  x: number,
  y: number,
  bounds: { width: number; height: number },
): void {
  const u = (n: number) => n * tokens.scale;
  let at = x;
  items.forEach((item, i) => {
    if (i > 0 && rows[i] !== rows[i - 1]) at = x;
    const cy = y + rows[i] * u(LEGEND_ROW);
    ctx.strokeStyle = item.color;
    ctx.lineWidth = u(2);
    ctx.setLineDash(item.dashed ? [u(4), u(3)] : []);
    ctx.beginPath();
    ctx.moveTo(at, cy);
    ctx.lineTo(at + u(16), cy);
    ctx.stroke();
    ctx.setLineDash([]);
    const box = drawLabel(ctx, item.text, at + u(SWATCH), cy, {
      bounds,
      color: tokens.textDim,
      font: tokens.fontHudSmall,
      direction: "inherit",
    });
    at = box.x + box.width + u(GAP);
  });
}

export function drawAxes(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  p: PlotBox,
  opts: {
    yTop: number;
    yTicks: readonly number[];
    xTarget: number;
    xTitle: string;
    bounds: { width: number; height: number };
  },
): void {
  const u = (n: number) => n * tokens.scale;
  const { bounds } = opts;
  const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
  ctx.lineWidth = 1;
  for (const v of opts.yTicks) {
    const y = p.bottom - (v / opts.yTop) * (p.bottom - p.top);
    ctx.strokeStyle = v === 0 ? tokens.axes : hexToRgba(tokens.axes, 0.3);
    ctx.beginPath();
    ctx.moveTo(p.left, y);
    ctx.lineTo(p.right, y);
    ctx.stroke();
    drawLabel(ctx, String(v), p.left - u(6), y, { ...small, align: "right" });
  }
  ctx.strokeStyle = tokens.axes;
  ctx.beginPath();
  ctx.moveTo(p.left, p.top);
  ctx.lineTo(p.left, p.bottom);
  ctx.stroke();
  const { ticks, step } = niceTicks(p.x0, p.x1, opts.xTarget);
  for (const v of ticks) {
    const x = toX(p, v);
    ctx.beginPath();
    ctx.moveTo(x, p.bottom);
    ctx.lineTo(x, p.bottom + u(4));
    ctx.stroke();
    drawLabel(ctx, formatTick(v, step), x, p.bottom + u(12), { ...small, align: "center" });
  }
  drawLabel(ctx, opts.xTitle, (p.left + p.right) / 2, p.bottom + u(28), {
    ...small,
    align: "center",
    direction: "inherit",
  });
}

/** Trace value(v) from `from` to `to` (axis values). The caller sets the stroke style. */
export function traceCurve(
  ctx: CanvasRenderingContext2D,
  p: PlotBox,
  yTop: number,
  value: (v: number) => number,
  from = p.x0,
  to = p.x1,
): void {
  const a = toX(p, from);
  const b = toX(p, to);
  if (b <= a) return;
  const n = Math.max(2, Math.ceil(b - a));
  ctx.beginPath();
  for (let i = 0; i <= n; i++) {
    const x = a + ((b - a) * i) / n;
    const y = p.bottom - (value(fromX(p, x)) / yTop) * (p.bottom - p.top);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
}

/** Dashed lines from a point of the plot to both axes, with the two values on plates. */
export function drawProbe(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  p: PlotBox,
  yTop: number,
  px: number,
  value: (v: number) => number,
  format: { x: (v: number) => string; y: (v: number) => string },
  color: string,
  bounds: { width: number; height: number },
): void {
  const u = (n: number) => n * tokens.scale;
  const v = fromX(p, px);
  const val = value(v);
  const y = Math.max(p.top, p.bottom - (val / yTop) * (p.bottom - p.top));
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  ctx.setLineDash([u(4), u(3)]);
  ctx.beginPath();
  ctx.moveTo(p.left, y);
  ctx.lineTo(px, y);
  ctx.lineTo(px, p.bottom);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = tokens.bg1;
  ctx.lineWidth = u(2);
  ctx.beginPath();
  ctx.arc(px, y, u(4), 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale } as const;
  drawLabel(ctx, format.y(val), p.left - u(2), y, { ...plate, color, align: "right" });
  drawLabel(ctx, format.x(v), px, p.bottom + u(12), { ...plate, color: tokens.textBright, align: "center" });
}

/** Dot sizes, in units of the scale: large for a few hits, small for thousands. */
const DOT_SIZES = [3.2, 2.4, 1.8, 1.4, 1.1, 0.9, 0.7];

/** Largest dot that leaves the brightest parts of a screen of `area` px² readable. */
export function dotSize(n: number, area: number, scale: number): number {
  const room = Math.sqrt((0.32 * area) / Math.max(1, n)) / scale;
  return (DOT_SIZES.find((d) => d <= room) ?? DOT_SIZES[DOT_SIZES.length - 1]) * scale;
}
