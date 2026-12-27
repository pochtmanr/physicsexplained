"use client";

/** Drawing shared by the figures of wave 5, term set 3. */
import type { ScenePointer } from "@/components/physics/_shared";
import { inPlot, toX, toY, type Plot } from "./m33-kit";

/** Strokes `f` across the plot, or fills under it down to the axis. */
export function drawCurve(
  ctx: CanvasRenderingContext2D,
  p: Plot,
  f: (x: number) => number,
  style: { stroke?: string; width?: number; fill?: string; dash?: number[] },
) {
  const steps = Math.max(120, Math.round((p.right - p.left) / 2));
  ctx.save();
  ctx.beginPath();
  ctx.rect(p.left, p.top - 2, p.right - p.left, p.bottom - p.top + 4);
  ctx.clip();
  ctx.beginPath();
  for (let i = 0; i <= steps; i++) {
    const x = p.x[0] + (i / steps) * (p.x[1] - p.x[0]);
    if (i === 0) ctx.moveTo(toX(p, x), toY(p, f(x)));
    else ctx.lineTo(toX(p, x), toY(p, f(x)));
  }
  if (style.stroke) {
    ctx.strokeStyle = style.stroke;
    ctx.lineWidth = style.width ?? 2;
    ctx.lineJoin = "round";
    ctx.setLineDash(style.dash ?? []);
    ctx.stroke();
  }
  if (style.fill) {
    ctx.lineTo(p.right, p.bottom);
    ctx.lineTo(p.left, p.bottom);
    ctx.closePath();
    ctx.fillStyle = style.fill;
    ctx.fill();
  }
  ctx.restore();
}

/** The value on the horizontal axis under the pointer, or null outside the plot. */
export function pointedX(p: Plot, pointer: ScenePointer | null): number | null {
  if (!pointer || !inPlot(p, pointer.x, pointer.y)) return null;
  return p.x[0] + ((pointer.x - p.left) / (p.right - p.left)) * (p.x[1] - p.x[0]);
}

/** Evenly spaced axis numbers. */
export const ticks = (from: number, to: number, step: number, text: (v: number) => string = String) =>
  Array.from({ length: Math.round((to - from) / step) + 1 }, (_, i) => from + i * step).map((at) => ({ at, text: text(at) }));
