"use client";

/** Drawing shared by the figures of wave 4, term set 1. */
import { drawLabel, type SceneTokens } from "@/components/physics/_shared";
import { strokeLine } from "./heat-kit";
import { toX, toY, type Plot } from "./m33-kit";

export interface Tick {
  at: number;
  text: string;
}

/** Grid, axes, numbers and the two axis names. The upper name starts at the vertical axis. */
export function drawGraphFrame(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  p: Plot,
  opts: {
    bounds: { width: number; height: number };
    xTicks: readonly Tick[];
    yTicks: readonly Tick[];
    yName: string;
    xName?: string;
  },
) {
  const u = (n: number) => n * tokens.scale;
  const small = { bounds: opts.bounds, font: tokens.fontHudSmall, color: tokens.textLabel } as const;
  ctx.lineWidth = 1;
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
    drawLabel(ctx, text, toX(p, at), p.bottom + u(12), { ...small, align: "center" });
  }
  drawLabel(ctx, opts.yName, p.left, p.top - u(12), { ...small, direction: "inherit" });
  if (opts.xName) drawLabel(ctx, opts.xName, (p.left + p.right) / 2, p.bottom + u(27), { ...small, align: "center", direction: "inherit" });
}

/** A magnet as a pointer: full when it points up, an outline when it points down. */
export function drawPointer(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, up: boolean) {
  const d = up ? -1 : 1;
  ctx.beginPath();
  ctx.moveTo(x, y + d * r);
  ctx.lineTo(x + r * 0.75, y - d * r * 0.8);
  ctx.lineTo(x - r * 0.75, y - d * r * 0.8);
  ctx.closePath();
  if (up) ctx.fill();
  else ctx.stroke();
}
