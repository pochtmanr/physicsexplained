/** Drawing parts shared by the figures of wave 4, term set 3. */
import { drawLabel, type SceneTokens } from "@/components/physics/_shared";
import { powerOfTen } from "@/lib/physics/thermodynamics/boltzmann-figures";
import { hollowDot, strokeLine } from "./heat-kit";
import { toX, toY, type Plot } from "./m33-kit";

export interface Bounds {
  width: number;
  height: number;
}

/** "10⁻³" for −3. */
export const tenTo = (n: number) => powerOfTen(10 ** n, 0).replace(/^1 × /, "");

/** Gridlines, axis numbers in any format, and titles. */
export function drawAxes(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  p: Plot,
  opts: {
    bounds: Bounds;
    xTicks: readonly { at: number; text: string }[];
    yTicks: readonly { at: number; text: string }[];
    title: string;
    xTitle: string;
  },
) {
  const u = (n: number) => n * tokens.scale;
  const small = { bounds: opts.bounds, font: tokens.fontHudSmall, color: tokens.textLabel } as const;
  ctx.lineWidth = 1;
  ctx.setLineDash([]);
  for (const { at, text } of opts.yTicks) {
    ctx.strokeStyle = tokens.grid;
    strokeLine(ctx, p.left, toY(p, at), p.right, toY(p, at));
    drawLabel(ctx, text, p.left - u(6), toY(p, at), { ...small, align: "right", margin: 1 });
  }
  ctx.strokeStyle = tokens.axes;
  strokeLine(ctx, p.left, p.top, p.left, p.bottom);
  strokeLine(ctx, p.left, p.bottom, p.right, p.bottom);
  for (const { at, text } of opts.xTicks) {
    strokeLine(ctx, toX(p, at), p.bottom, toX(p, at), p.bottom + u(3));
    drawLabel(ctx, text, toX(p, at), p.bottom + u(11), { ...small, align: "center", margin: 1, direction: "inherit" });
  }
  // A plot that stands beside a picture gets its title over itself, not at the canvas edge.
  const titleX = p.left > u(120) ? p.left - u(36) : u(6);
  drawLabel(ctx, opts.title, titleX, p.top - u(14), { ...small, color: tokens.textDim, direction: "inherit" });
  drawLabel(ctx, opts.xTitle, p.right, p.bottom + u(26), { ...small, align: "right", direction: "inherit" });
}

/** Dashed lines from a point to both axes, and a dot on it. */
export function drawPoint(ctx: CanvasRenderingContext2D, tokens: SceneTokens, p: Plot, x: number, y: number, color: string, strong: boolean) {
  const u = (n: number) => n * tokens.scale;
  const [X, Y] = [toX(p, x), toY(p, y)];
  ctx.strokeStyle = color;
  ctx.lineWidth = u(strong ? 1.6 : 1);
  ctx.setLineDash([u(4), u(3)]);
  strokeLine(ctx, p.left, Y, X, Y);
  strokeLine(ctx, X, Y, X, p.bottom);
  ctx.setLineDash([]);
  hollowDot(ctx, X, Y, u(strong ? 6.5 : 5), color, tokens.bg1, u(2.5));
}

/** The values under the pointer, on a plate beside the point they belong to. */
export function drawPlate(ctx: CanvasRenderingContext2D, tokens: SceneTokens, p: Plot, x: number, y: number, text: string, color: string, bounds: Bounds) {
  const u = (n: number) => n * tokens.scale;
  const [X, Y] = [toX(p, x), toY(p, y)];
  hollowDot(ctx, X, Y, u(4), color, tokens.bg1, u(2));
  const below = Y - p.top < u(24);
  drawLabel(ctx, text, X, Y + (below ? u(16) : -u(16)), {
    bounds, font: tokens.fontHudSmall, color, plate: tokens.bg1, scale: tokens.scale, align: "center", direction: "inherit",
  });
}

/** A curve through sampled points. */
export function drawCurve(ctx: CanvasRenderingContext2D, p: Plot, from: number, to: number, f: (x: number) => number, steps = 160) {
  ctx.beginPath();
  for (let i = 0; i <= steps; i++) {
    const x = from + ((to - from) * i) / steps;
    if (i === 0) ctx.moveTo(toX(p, x), toY(p, f(x)));
    else ctx.lineTo(toX(p, x), toY(p, f(x)));
  }
  ctx.stroke();
}

/** The x value under a pixel, kept inside the axis. */
export const fromX = (p: Plot, px: number) =>
  Math.min(p.x[1], Math.max(p.x[0], p.x[0] + ((px - p.left) / (p.right - p.left)) * (p.x[1] - p.x[0])));
