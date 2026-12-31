/** Parts shared by the figures of wave 7, term set 2. */
import { drawLabel, type SceneTokens } from "@/components/physics/_shared";
import { plotX, plotY, type Plot } from "@/components/physics/the-maxwell-boltzmann-distribution/plot";

export interface Tick {
  at: number;
  text: string;
}
export const ticks = (values: readonly number[], text: (v: number) => string = String): Tick[] =>
  values.map((at) => ({ at, text: text(at) }));

/** Grid, axes and names for given ticks, so that logarithmic axes can be labelled too. */
export function drawAxes(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  p: Plot,
  {
    bounds,
    title,
    xLabel,
    xTicks,
    yTicks,
    titleY = p.top - 13 * tokens.scale,
  }: {
    bounds: { width: number; height: number };
    title: string;
    xLabel: string;
    xTicks: readonly Tick[];
    yTicks: readonly Tick[];
    titleY?: number;
  },
): void {
  const u = (n: number) => n * tokens.scale;
  const right = p.left + p.width;
  const bottom = p.top + p.height;
  const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall };
  ctx.lineWidth = 1;
  ctx.strokeStyle = tokens.grid;
  for (const { at, text } of xTicks) {
    const x = plotX(p, at);
    strokePath(ctx, [[x, p.top], [x, bottom]]);
    drawLabel(ctx, text, x, bottom + u(12), { ...small, align: "center" });
  }
  for (const { at, text } of yTicks) {
    const y = plotY(p, at);
    strokePath(ctx, [[p.left, y], [right, y]]);
    drawLabel(ctx, text, p.left - u(6), y, { ...small, align: "right" });
  }
  ctx.strokeStyle = tokens.axes;
  strokePath(ctx, [[p.left, p.top], [p.left, bottom], [right, bottom]]);
  drawLabel(ctx, xLabel, right, bottom + u(29), { ...small, align: "right" });
  drawLabel(ctx, title, p.left, titleY, { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" });
}

export function strokePath(ctx: CanvasRenderingContext2D, points: readonly (readonly [number, number])[]) {
  ctx.beginPath();
  points.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.stroke();
}

/** Distance from a point to a drawn polyline, px. */
export function distanceTo(points: readonly (readonly [number, number])[], x: number, y: number): number {
  let best = Infinity;
  for (let i = 1; i < points.length; i++) {
    const [ax, ay] = points[i - 1];
    const [bx, by] = points[i];
    const length = (bx - ax) ** 2 + (by - ay) ** 2;
    const f = length === 0 ? 0 : Math.min(1, Math.max(0, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / length));
    best = Math.min(best, Math.hypot(x - ax - f * (bx - ax), y - ay - f * (by - ay)));
  }
  return best;
}

export const insidePlot = (p: Plot, x: number, y: number) =>
  x >= p.left && x <= p.left + p.width && y >= p.top && y <= p.top + p.height;
