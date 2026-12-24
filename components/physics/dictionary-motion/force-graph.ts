/** Small graph kit shared by the figures for force, mass, inertia, Newton's laws and the normal force. */
import { drawLabel, formatTick, niceTicks, type SceneTokens } from "@/components/physics/_shared";

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}
export type Range = readonly [number, number];

export interface Graph extends Rect {
  px: (value: number) => number;
  py: (value: number) => number;
  /** The x value under a canvas position. */
  xAt: (px: number) => number;
  inside: (px: number, py: number) => boolean;
  xRange: Range;
  yRange: Range;
}

/** Maps two ranges of values onto a rectangle of the canvas. */
export function graphOn(rect: Rect, xRange: Range, yRange: Range): Graph {
  const [x0, x1] = xRange;
  const [y0, y1] = yRange;
  return {
    ...rect,
    xRange,
    yRange,
    px: (v) => rect.x + ((v - x0) / (x1 - x0)) * rect.w,
    py: (v) => rect.y + rect.h - ((v - y0) / (y1 - y0)) * rect.h,
    xAt: (p) => x0 + ((p - rect.x) / rect.w) * (x1 - x0),
    inside: (px, py) => px >= rect.x && px <= rect.x + rect.w && py >= rect.y && py <= rect.y + rect.h,
  };
}

/** A drawing beside its graph, or above it on a narrow canvas. */
export function drawingAndGraph(width: number, height: number, scale: number): { stacked: boolean; drawing: Rect; graph: Rect } {
  const u = (n: number) => n * scale;
  const stacked = width < u(500);
  if (stacked) {
    const h = height * 0.44;
    return {
      stacked,
      drawing: { x: u(8), y: u(8), w: width - u(16), h: h - u(12) },
      graph: { x: u(42), y: h + u(24), w: width - u(58), h: height - h - u(24 + 40) },
    };
  }
  const w = width * 0.42;
  return {
    stacked,
    drawing: { x: u(10), y: u(10), w: w - u(20), h: height - u(20) },
    graph: { x: w + u(44), y: u(30), w: width - w - u(44 + 16), h: height - u(30 + 42) },
  };
}

type Canvas = CanvasRenderingContext2D;
type Bounds = { width: number; height: number };

/** Gridlines, frame, a line at y = 0 when it lies inside, numbers and the two axis names. */
export function drawAxes(ctx: Canvas, tokens: SceneTokens, bounds: Bounds, g: Graph, names: { x: string; y: string }) {
  const u = (n: number) => n * tokens.scale;
  const xs = niceTicks(g.xRange[0], g.xRange[1], g.w > u(330) ? 6 : 4);
  const ys = niceTicks(g.yRange[0], g.yRange[1], g.h > u(130) ? 5 : 3);
  ctx.save();
  ctx.strokeStyle = tokens.grid;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (const v of xs.ticks) {
    ctx.moveTo(g.px(v), g.y);
    ctx.lineTo(g.px(v), g.y + g.h);
  }
  for (const v of ys.ticks) {
    ctx.moveTo(g.x, g.py(v));
    ctx.lineTo(g.x + g.w, g.py(v));
  }
  ctx.stroke();
  ctx.strokeStyle = tokens.gridHeavy;
  ctx.strokeRect(g.x, g.y, g.w, g.h);
  if (g.yRange[0] < 0 && g.yRange[1] > 0) {
    ctx.strokeStyle = tokens.axes;
    ctx.beginPath();
    ctx.moveTo(g.x, g.py(0));
    ctx.lineTo(g.x + g.w, g.py(0));
    ctx.stroke();
  }
  ctx.restore();
  const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall };
  for (const v of xs.ticks) drawLabel(ctx, minus(formatTick(v, xs.step)), g.px(v), g.y + g.h + u(11), { ...small, align: "center" });
  for (const v of ys.ticks) drawLabel(ctx, minus(formatTick(v, ys.step)), g.x - u(6), g.py(v), { ...small, align: "right" });
  const name = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" as const };
  drawLabel(ctx, names.y, g.x - u(32), g.y - u(13), name);
  drawLabel(ctx, names.x, g.x + g.w, g.y + g.h + u(29), { ...name, align: "right" });
}

/** A curve sampled at every pixel; it is broken at the x values in `jumps`. */
export function drawCurve(
  ctx: Canvas,
  g: Graph,
  value: (x: number) => number,
  style: { color: string; width: number; dash?: number[]; from?: number; to?: number; jumps?: readonly number[] },
) {
  const from = style.from ?? g.xRange[0];
  const to = style.to ?? g.xRange[1];
  if (to <= from) return;
  ctx.save();
  ctx.beginPath();
  ctx.rect(g.x, g.y - style.width, g.w, g.h + 2 * style.width);
  ctx.clip();
  ctx.strokeStyle = style.color;
  ctx.lineWidth = style.width;
  ctx.lineJoin = "round";
  if (style.dash) ctx.setLineDash(style.dash);
  const cuts = [from, ...(style.jumps ?? []).filter((j) => j > from && j < to), to];
  ctx.beginPath();
  for (let part = 0; part < cuts.length - 1; part++) {
    const a = cuts[part] + (part > 0 ? 1e-9 : 0);
    const b = cuts[part + 1];
    const n = Math.max(2, Math.ceil(g.px(b) - g.px(a)));
    for (let i = 0; i <= n; i++) {
      const x = a + ((b - a) * i) / n;
      if (i === 0) ctx.moveTo(g.px(x), g.py(value(x)));
      else ctx.lineTo(g.px(x), g.py(value(x)));
    }
  }
  ctx.stroke();
  ctx.restore();
}

/** A filled dot on a graph. */
export function drawPoint(ctx: Canvas, x: number, y: number, r: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

/** Dashed lines from a point of a curve to both axes, with the two values. */
export function drawGuidelines(
  ctx: Canvas,
  tokens: SceneTokens,
  bounds: Bounds,
  g: Graph,
  at: { x: number; y: number; xText: string; yText: string; color: string },
) {
  const u = (n: number) => n * tokens.scale;
  const px = g.px(at.x);
  const py = g.py(at.y);
  ctx.save();
  ctx.strokeStyle = at.color;
  ctx.lineWidth = 1;
  ctx.setLineDash([u(4), u(3)]);
  ctx.beginPath();
  ctx.moveTo(g.x, py);
  ctx.lineTo(px, py);
  ctx.lineTo(px, g.y + g.h);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = tokens.bg1;
  ctx.lineWidth = u(2);
  ctx.beginPath();
  ctx.arc(px, py, u(5), 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
  const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale };
  drawLabel(ctx, at.yText, g.x + u(4), py - u(10), { ...plate, color: at.color });
  drawLabel(ctx, at.xText, px, g.y + g.h - u(10), { ...plate, color: tokens.textBright, align: "center" });
}

/** A zigzag spring from x0 to x1 at height y. */
export function drawSpring(ctx: Canvas, x0: number, x1: number, y: number, half: number, color: string, lineWidth: number, coils = 8) {
  const end = Math.min(Math.abs(x1 - x0) * 0.12, half * 1.5) * Math.sign(x1 - x0 || 1);
  const a = x0 + end;
  const b = x1 - end;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(x0, y);
  ctx.lineTo(a, y);
  for (let i = 0; i < coils * 2; i++) ctx.lineTo(a + ((b - a) * (i + 0.5)) / (coils * 2), y + (i % 2 ? half : -half));
  ctx.lineTo(b, y);
  ctx.lineTo(x1, y);
  ctx.stroke();
  ctx.restore();
}

/** A number with a true minus sign and no "-0". */
export function minus(text: string): string {
  return /^-0*\.?0*$/.test(text) ? text.slice(1) : text.replace("-", "−");
}
