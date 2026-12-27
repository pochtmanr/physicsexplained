import {
  drawLabel,
  formatTick,
  niceTicks,
  type ScenePointer,
  type SceneTokens,
} from "@/components/physics/_shared";

/** Where a graph sits on the canvas and the values its axes cover. */
export interface Plot {
  left: number;
  top: number;
  width: number;
  height: number;
  /** Value at the left edge. Default 0. */
  xMin?: number;
  xMax: number;
  /** Value at the bottom edge and at the top edge. */
  yMin: number;
  yMax: number;
}

export const plotX = (p: Plot, x: number) =>
  p.left + ((x - (p.xMin ?? 0)) / (p.xMax - (p.xMin ?? 0))) * p.width;
export const plotY = (p: Plot, y: number) =>
  p.top + p.height - ((y - p.yMin) / (p.yMax - p.yMin)) * p.height;

/** The x value under the pointer, or null when it is outside the graph. */
export function plotHoverX(p: Plot, pointer: ScenePointer | null): number | null {
  if (!pointer) return null;
  const inside =
    pointer.x >= p.left &&
    pointer.x <= p.left + p.width &&
    pointer.y >= p.top &&
    pointer.y <= p.top + p.height;
  const min = p.xMin ?? 0;
  return inside ? min + ((pointer.x - p.left) / p.width) * (p.xMax - min) : null;
}

interface FrameOptions {
  bounds: { width: number; height: number };
  /** Quantity and unit of the vertical axis, written above the graph. */
  title: string;
  /** Quantity and unit of the horizontal axis, written under its right end. */
  xLabel: string;
  /** Vertical ticks; round values by default. */
  yTicks?: { value: number; label: string }[];
}

/** Grid, axes, tick numbers and axis names, in the style of FIG.01d. */
export function drawPlotFrame(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  p: Plot,
  { bounds, title, xLabel, yTicks }: FrameOptions,
): void {
  const u = (n: number) => n * tokens.scale;
  const bottom = p.top + p.height;
  const xMin = p.xMin ?? 0;
  const x = niceTicks(xMin, p.xMax, p.width / u(95));
  const auto = niceTicks(p.yMin, p.yMax, p.height / u(50));
  const ys = yTicks ?? auto.ticks.map((value) => ({ value, label: formatTick(value, auto.step) }));

  ctx.strokeStyle = tokens.grid;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (const tick of x.ticks) {
    if (tick === xMin) continue;
    ctx.moveTo(plotX(p, tick), p.top);
    ctx.lineTo(plotX(p, tick), bottom);
  }
  for (const { value } of ys) {
    if (value === p.yMin) continue;
    ctx.moveTo(p.left, plotY(p, value));
    ctx.lineTo(p.left + p.width, plotY(p, value));
  }
  ctx.stroke();

  ctx.strokeStyle = tokens.axes;
  ctx.beginPath();
  ctx.moveTo(p.left, p.top);
  ctx.lineTo(p.left, bottom);
  ctx.lineTo(p.left + p.width, bottom);
  ctx.stroke();

  const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall };
  for (const tick of x.ticks) {
    drawLabel(ctx, formatTick(tick, x.step), plotX(p, tick), bottom + u(12), {
      ...small,
      align: "center",
    });
  }
  for (const { value, label } of ys) {
    drawLabel(ctx, label, p.left - u(6), plotY(p, value), { ...small, align: "right" });
  }
  drawLabel(ctx, xLabel, p.left + p.width, bottom + u(29), { ...small, align: "right" });
  drawLabel(ctx, title, p.left, p.top - u(13), {
    bounds,
    color: tokens.textDim,
    font: tokens.fontLabel,
  });
}

/** Room `drawPlotFrame` needs around the graph, at scale 1. */
export const PLOT_MARGIN = { left: 44, right: 16, top: 30, bottom: 40 } as const;

/** Strokes `f` across the whole horizontal axis. */
export function drawCurve(
  ctx: CanvasRenderingContext2D,
  p: Plot,
  f: (x: number) => number,
  color: string,
  lineWidth: number,
): void {
  const steps = Math.max(120, Math.round(p.width / 2));
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineJoin = "round";
  ctx.beginPath();
  for (let i = 0; i <= steps; i++) {
    const min = p.xMin ?? 0;
    const x = min + (i / steps) * (p.xMax - min);
    if (i === 0) ctx.moveTo(plotX(p, x), plotY(p, f(x)));
    else ctx.lineTo(plotX(p, x), plotY(p, f(x)));
  }
  ctx.stroke();
}

export function drawDot(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  color: string,
): void {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

/** Dashed guides from a point of a curve to both axes, with both values. */
export function drawMeasure(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  p: Plot,
  at: { x: number; y: number; xText: string; yText: string; color: string },
  bounds: { width: number; height: number },
): void {
  const u = (n: number) => n * tokens.scale;
  const px = plotX(p, at.x);
  const py = plotY(p, at.y);
  ctx.strokeStyle = at.color;
  ctx.lineWidth = 1;
  ctx.setLineDash([u(4), u(3)]);
  ctx.beginPath();
  ctx.moveTo(p.left, py);
  ctx.lineTo(px, py);
  ctx.lineTo(px, p.top + p.height);
  ctx.stroke();
  ctx.setLineDash([]);
  drawDot(ctx, px, py, u(5), tokens.bg1);
  ctx.lineWidth = u(2);
  ctx.stroke();
  const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale };
  drawLabel(ctx, at.yText, p.left - u(4), py, { ...plate, color: at.color, align: "right" });
  drawLabel(ctx, at.xText, px, p.top + p.height - u(3), {
    ...plate,
    color: tokens.textBright,
    align: "center",
    baseline: "bottom",
  });
}

const SUPERSCRIPT: Record<string, string> = {
  "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴",
  "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹",
};

/** "10⁻³" */
export function powerOfTen(exponent: number): string {
  return `10${[...String(exponent)].map((c) => SUPERSCRIPT[c]).join("")}`;
}

/** "0.46" for everyday fractions, "1.9 × 10⁻⁷" for tiny ones. */
export function formatFraction(value: number): string {
  if (value >= 0.001) return value.toPrecision(2);
  const [mantissa, exponent] = value.toExponential(1).split("e");
  return `${mantissa} × ${powerOfTen(Number(exponent))}`;
}
