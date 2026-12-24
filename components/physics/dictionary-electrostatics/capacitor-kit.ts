/** Drawing helpers shared by the dictionary figures on capacitors. */
import { drawLabel, hexToRgba, type SceneTokens } from "@/components/physics/_shared";
import type { Graph } from "@/components/physics/dictionary-motion/force-graph";

type Canvas = CanvasRenderingContext2D;
type Bounds = { width: number; height: number };

/** Sizing for `useSceneSize`: a drawing beside its graph, or above it on a phone. */
export const PAIR_SIZE = { ratio: 0.52, maxHeight: 360, minHeight: 340, initialWidth: 640, fullView: "fill" } as const;

export function line(ctx: Canvas, points: readonly (readonly [number, number])[], color: string, width: number, dash: number[] = []) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.setLineDash(dash);
  ctx.beginPath();
  points.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.stroke();
  ctx.restore();
}

export function plate(ctx: Canvas, x: number, y: number, w: number, h: number, color: string, lit: boolean, scale: number) {
  ctx.fillStyle = hexToRgba(color, lit ? 0.65 : 0.4);
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.2 * scale;
  ctx.fillRect(x, y, w, h);
  ctx.strokeRect(x, y, w, h);
}

/** A + or − at a point, in the large label size. */
export function sign(ctx: Canvas, tokens: SceneTokens, text: "+" | "−", x: number, y: number, alpha = 0.95) {
  ctx.save();
  ctx.font = tokens.fontHudLarge;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = hexToRgba(text === "+" ? tokens.red : tokens.blue, alpha);
  ctx.fillText(text, x, y);
  ctx.restore();
}

/** Axes whose numbers are given one by one: for logarithmic scales, where `at` is the exponent. */
export function drawNamedAxes(
  ctx: Canvas,
  tokens: SceneTokens,
  bounds: Bounds,
  g: Graph,
  axes: { x: readonly (readonly [number, string])[]; y: readonly (readonly [number, string])[]; xName: string; yName: string },
) {
  const u = (n: number) => n * tokens.scale;
  ctx.save();
  ctx.strokeStyle = tokens.grid;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (const [at] of axes.x) {
    ctx.moveTo(g.px(at), g.y);
    ctx.lineTo(g.px(at), g.y + g.h);
  }
  for (const [at] of axes.y) {
    ctx.moveTo(g.x, g.py(at));
    ctx.lineTo(g.x + g.w, g.py(at));
  }
  ctx.stroke();
  ctx.strokeStyle = tokens.gridHeavy;
  ctx.strokeRect(g.x, g.y, g.w, g.h);
  ctx.restore();
  const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall };
  for (const [at, text] of axes.x) drawLabel(ctx, text, g.px(at), g.y + g.h + u(11), { ...small, align: "center" });
  for (const [at, text] of axes.y) drawLabel(ctx, text, g.x - u(6), g.py(at), { ...small, align: "right" });
  const name = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" as const };
  drawLabel(ctx, axes.yName, g.x - u(36), g.y - u(13), name);
  drawLabel(ctx, axes.xName, g.x + g.w, g.y + g.h + u(29), { ...name, align: "right" });
}
