import { drawLabel, hexToRgba, type SceneTokens } from "@/components/physics/_shared";

/** A graph in the figures of the entropy article; two can share one x axis. */
export interface Plot {
  top: number;
  bottom: number;
  /** Values at the bottom and the top edge. */
  lo: number;
  hi: number;
}

/** The x axis, and what the graphs need to draw on it. */
export interface PlotFrame {
  left: number;
  right: number;
  xMin: number;
  xMax: number;
  bounds: { width: number; height: number };
  tokens: SceneTokens;
}

export const plotX = (f: PlotFrame, v: number) =>
  f.left + ((v - f.xMin) / (f.xMax - f.xMin)) * (f.right - f.left);
export const plotValue = (f: PlotFrame, x: number) =>
  f.xMin + ((x - f.left) / (f.right - f.left)) * (f.xMax - f.xMin);
export const plotY = (p: Plot, v: number) =>
  p.bottom - ((v - p.lo) / (p.hi - p.lo)) * (p.bottom - p.top);

export function strokeLine(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
) {
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.stroke();
}

/** Grid, axes, numbers and the title above the graph. */
export function drawPlotAxes(
  ctx: CanvasRenderingContext2D,
  f: PlotFrame,
  plot: Plot,
  title: string,
  ticks: readonly { value: number; label: string }[],
) {
  const { tokens, bounds } = f;
  const u = (n: number) => n * tokens.scale;
  ctx.lineWidth = 1;
  ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
  for (const { value } of ticks) strokeLine(ctx, f.left, plotY(plot, value), f.right, plotY(plot, value));
  ctx.strokeStyle = tokens.axes;
  strokeLine(ctx, f.left, plot.top, f.left, plot.bottom);
  strokeLine(ctx, f.left, plot.bottom, f.right, plot.bottom);
  for (const { value, label } of ticks) {
    drawLabel(ctx, label, f.left - u(6), plotY(plot, value), {
      bounds,
      color: tokens.textLabel,
      font: tokens.fontHudSmall,
      align: "right",
    });
  }
  drawLabel(ctx, title, f.left - u(32), plot.top - u(12), {
    bounds,
    color: tokens.textDim,
    font: tokens.fontLabel,
    direction: "inherit",
  });
}

const signed = (v: number) => v.toFixed(0).replace("-", "−");

/** Numbers along the x axis, the last one with its unit. */
export function drawXTicks(
  ctx: CanvasRenderingContext2D,
  f: PlotFrame,
  bottom: number,
  values: readonly number[],
  unit: string,
) {
  const u = (n: number) => n * f.tokens.scale;
  ctx.lineWidth = 1;
  ctx.strokeStyle = f.tokens.axes;
  values.forEach((v, i) => {
    const x = plotX(f, v);
    strokeLine(ctx, x, bottom, x, bottom + u(4));
    const label = i === values.length - 1 ? `${signed(v)} ${unit}` : signed(v);
    drawLabel(ctx, label, x, bottom + u(14), {
      bounds: f.bounds,
      color: f.tokens.textLabel,
      font: f.tokens.fontHudSmall,
      align: "center",
    });
  });
}

/** Dashed line through both graphs at the moment shown. */
export function drawNow(
  ctx: CanvasRenderingContext2D,
  f: PlotFrame,
  plots: readonly Plot[],
  now: number,
  active: boolean,
) {
  const u = (n: number) => n * f.tokens.scale;
  ctx.strokeStyle = active ? f.tokens.cyan : f.tokens.textBright;
  ctx.lineWidth = u(active ? 2 : 1);
  ctx.setLineDash([u(3), u(3)]);
  for (const plot of plots) strokeLine(ctx, plotX(f, now), plot.top, plotX(f, now), plot.bottom);
  ctx.setLineDash([]);
}

/** Dashed guides from a curve point to both axes, with the two values. */
export function drawMeasure(
  ctx: CanvasRenderingContext2D,
  f: PlotFrame,
  plot: Plot,
  axisBottom: number,
  point: { x: number; value: number; text: string; color: string },
) {
  const { tokens, bounds } = f;
  const u = (n: number) => n * tokens.scale;
  const x = plotX(f, point.x);
  const y = plotY(plot, point.value);
  ctx.strokeStyle = tokens.textBright;
  ctx.lineWidth = 1;
  ctx.setLineDash([u(4), u(3)]);
  strokeLine(ctx, f.left, y, x, y);
  strokeLine(ctx, x, y, x, plot.bottom);
  ctx.setLineDash([]);
  ctx.fillStyle = tokens.bg1;
  ctx.strokeStyle = point.color;
  ctx.lineWidth = u(2);
  ctx.beginPath();
  ctx.arc(x, y, u(4), 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale } as const;
  drawLabel(ctx, point.text, f.left - u(2), y, { ...plate, color: point.color, align: "right" });
  drawLabel(ctx, signed(point.x), x, axisBottom + u(14), {
    ...plate,
    color: tokens.textBright,
    align: "center",
  });
}
