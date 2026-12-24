import { drawLabel as put, hexToRgba } from "@/components/physics/_shared";
import { line, minus, type PlotPen } from "@/components/physics/term-plot-kit";
import type { PlaneEvent } from "@/lib/physics/relativity/foundation-term-figures";

/** A spacetime plane with one scale on both axes: x along, t upward, light at 45°. */
export interface Plane {
  k: number;
  left: number;
  right: number;
  top: number;
  bottom: number;
  X: (x: number) => number;
  Y: (t: number) => number;
  /** Event under a pixel. */
  at: (px: number, py: number) => PlaneEvent;
  inside: (px: number, py: number) => boolean;
}

export function makePlane(width: number, height: number, scale: number, halfWidth: number, tFrom: number, tTo: number): Plane {
  const u = (n: number) => n * scale;
  const k = Math.min((width - u(28)) / (2 * halfWidth), (height - u(28)) / (tTo - tFrom));
  const [w, h] = [k * 2 * halfWidth, k * (tTo - tFrom)];
  const left = (width - w) / 2;
  const top = (height - h) / 2;
  const X = (x: number) => left + (x + halfWidth) * k;
  const Y = (t: number) => top + (tTo - t) * k;
  return {
    k, left, top, right: left + w, bottom: top + h, X, Y,
    at: (px, py) => ({ x: (px - left) / k - halfWidth, t: tTo - (py - top) / k }),
    inside: (px, py) => px >= left && px <= left + w && py >= top && py <= top + h,
  };
}

/** Everything drawn by `paint` stays inside the plane. */
export function clipped(ctx: CanvasRenderingContext2D, p: Plane, paint: () => void) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(p.left, p.top, p.right - p.left, p.bottom - p.top);
  ctx.clip();
  paint();
  ctx.restore();
}

/** A long line through an event along the direction (dx, dt). */
export function ray(ctx: CanvasRenderingContext2D, p: Plane, from: PlaneEvent, dx: number, dt: number, reach = 30) {
  line(ctx, p.X(from.x - dx * reach), p.Y(from.t - dt * reach), p.X(from.x + dx * reach), p.Y(from.t + dt * reach));
}

/** Grid of whole units, both axes, and light through the origin. Their numbers come last, from `labelPlane`. */
export function drawPlane({ ctx, tokens }: PlotPen, p: Plane, ticks: { x: readonly number[]; t: readonly number[] }) {
  const u = (n: number) => n * tokens.scale;
  ctx.lineWidth = 1;
  ctx.strokeStyle = tokens.grid;
  for (const x of ticks.x) line(ctx, p.X(x), p.top, p.X(x), p.bottom);
  for (const t of ticks.t) line(ctx, p.left, p.Y(t), p.right, p.Y(t));
  ctx.strokeStyle = tokens.axes;
  ctx.lineWidth = u(1.5);
  line(ctx, p.left, p.Y(0), p.right, p.Y(0));
  line(ctx, p.X(0), p.top, p.X(0), p.bottom);
  clipped(ctx, p, () => {
    ctx.strokeStyle = hexToRgba(tokens.amber, 0.6);
    ctx.lineWidth = u(1);
    ctx.setLineDash([u(3), u(4)]);
    ray(ctx, p, { x: 0, t: 0 }, 1, 1);
    ray(ctx, p, { x: 0, t: 0 }, 1, -1);
    ctx.setLineDash([]);
  });
}

/** Numbers and names of the axes, on plates over the slanted lines. A label that would touch one of `avoid` (px) is left out. */
export function labelPlane(
  { ctx, tokens, bounds }: PlotPen,
  p: Plane,
  ticks: { x: readonly number[]; t: readonly number[] },
  avoid: readonly { x: number; y: number }[] = [],
) {
  const u = (n: number) => n * tokens.scale;
  const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, plate: tokens.bg1, scale: tokens.scale } as const;
  const drawLabel: typeof put = (c, text, x, y, opts) => {
    const half = u(4 * text.length);
    const cx = opts.align === "center" ? x : opts.align === "right" ? x - half : x + half;
    if (avoid.some((a) => Math.abs(a.x - cx) < half + u(12) && Math.abs(a.y - y) < u(19))) return { x, y, width: 0, height: 0 };
    return put(c, text, x, y, opts);
  };
  for (const x of ticks.x) if (x !== 0) drawLabel(ctx, minus(x), p.X(x), p.Y(0) + u(10), { ...small, align: "center" });
  for (const t of ticks.t) if (t !== 0) drawLabel(ctx, minus(t), p.X(0) - u(5), p.Y(t), { ...small, align: "right" });
  drawLabel(ctx, "x", p.right - u(3), p.Y(0) - u(10), { ...small, font: tokens.fontLabel, align: "right" });
  drawLabel(ctx, "ct", p.X(0) + u(7), p.top + u(8), { ...small, font: tokens.fontLabel });
}
