/** Axes shared by the graphs of FIG.10: linear or logarithmic, any quantity. */
import { drawLabel, formatTick, type SceneTokens } from "@/components/physics/_shared";

export interface Axis {
  min: number;
  max: number;
  log?: boolean;
}

export interface Graph {
  left: number;
  top: number;
  width: number;
  height: number;
  x: (v: number) => number;
  y: (v: number) => number;
  /** Values under a pixel. */
  X: (px: number) => number;
  Y: (py: number) => number;
  inside: (px: number, py: number) => boolean;
}

const share = (a: Axis, v: number) =>
  a.log ? Math.log(v / a.min) / Math.log(a.max / a.min) : (v - a.min) / (a.max - a.min);
const valueAt = (a: Axis, f: number) => (a.log ? a.min * (a.max / a.min) ** f : a.min + f * (a.max - a.min));

export function makeGraph(rect: { left: number; top: number; width: number; height: number }, xAxis: Axis, yAxis: Axis): Graph {
  const { left, top, width, height } = rect;
  return {
    ...rect,
    x: (v) => left + share(xAxis, v) * width,
    y: (v) => top + height - share(yAxis, v) * height,
    X: (px) => valueAt(xAxis, (px - left) / width),
    Y: (py) => valueAt(yAxis, (top + height - py) / height),
    inside: (px, py) => px >= left && px <= left + width && py >= top && py <= top + height,
  };
}

/** Grid, axis lines, numbers, the vertical axis' name above it and the horizontal one's under the numbers. */
export function drawGraph(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  g: Graph,
  ticks: { x: readonly number[]; y: readonly number[] },
  names: { x: string; y: string },
  bounds: { width: number; height: number },
) {
  const u = (n: number) => n * tokens.scale;
  const label = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall };
  const bottom = g.top + g.height;
  ctx.lineWidth = 1;
  ctx.strokeStyle = tokens.grid;
  ctx.beginPath();
  for (const v of ticks.x) {
    ctx.moveTo(g.x(v), g.top);
    ctx.lineTo(g.x(v), bottom);
  }
  for (const v of ticks.y) {
    ctx.moveTo(g.left, g.y(v));
    ctx.lineTo(g.left + g.width, g.y(v));
  }
  ctx.stroke();
  ctx.strokeStyle = tokens.gridHeavy;
  ctx.beginPath();
  ctx.moveTo(g.left, g.top);
  ctx.lineTo(g.left, bottom);
  ctx.lineTo(g.left + g.width, bottom);
  ctx.stroke();
  // A number is written with the decimals its own size needs: 0.1, 1, 10.
  const text = (v: number, all: readonly number[]) =>
    v === 0 ? "0" : formatTick(v, all[0] === 0 ? all[1] - all[0] : v).replace("-", "−");
  let end = -Infinity;
  for (const v of ticks.x) {
    if (g.x(v) - u(10) < end) continue;
    const box = drawLabel(ctx, text(v, ticks.x), g.x(v), bottom + u(11), { ...label, align: "center" });
    end = box.x + box.width;
  }
  for (const v of ticks.y) drawLabel(ctx, text(v, ticks.y), g.left - u(6), g.y(v), { ...label, align: "right" });
  drawLabel(ctx, names.y, g.left - u(30), g.top - u(13), label);
  drawLabel(ctx, names.x, g.left + g.width, bottom + u(26), { ...label, align: "right" });
}

/** Trace a line through points of the graph; `move` starts a new path. */
export function trace(ctx: CanvasRenderingContext2D, g: Graph, points: readonly (readonly [number, number])[], move = true) {
  if (move) ctx.beginPath();
  points.forEach(([a, b], i) => (move && i === 0 ? ctx.moveTo(g.x(a), g.y(b)) : ctx.lineTo(g.x(a), g.y(b))));
}

/** Dashed lines from the pointer to both axes with the two values. */
export function drawReading(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  g: Graph,
  at: { x: number; y: number } | null,
  texts: (X: number, Y: number) => { x: string; y: string },
  bounds: { width: number; height: number },
) {
  if (!at || !g.inside(at.x, at.y)) return;
  const u = (n: number) => n * tokens.scale;
  const bottom = g.top + g.height;
  ctx.strokeStyle = tokens.textDim;
  ctx.lineWidth = 1;
  ctx.setLineDash([u(4), u(3)]);
  ctx.beginPath();
  ctx.moveTo(g.left, at.y);
  ctx.lineTo(at.x, at.y);
  ctx.lineTo(at.x, bottom);
  ctx.stroke();
  ctx.setLineDash([]);
  const plate = { bounds, color: tokens.textBright, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale };
  const t = texts(g.X(at.x), g.Y(at.y));
  drawLabel(ctx, t.y, g.left + u(3), at.y - u(10), plate);
  drawLabel(ctx, t.x, at.x, bottom - u(10), { ...plate, align: "center" });
}
