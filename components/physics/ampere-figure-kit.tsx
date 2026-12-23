"use client";

import type { ReactNode } from "react";
import { useFigureLinkTarget } from "@/components/physics/_shared";

/** A rectangle of the canvas, px. */
export interface Panel {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Drawing and graph side by side, or the drawing above the graph on a narrow canvas. */
export function drawingAndGraph(
  width: number,
  height: number,
  scale: number,
  { across = 0.5, down = 0.54 }: { across?: number; down?: number } = {},
): { drawing: Panel; graph: Panel } {
  if (width < 560 * scale) {
    const h = height * down;
    return { drawing: { x: 0, y: 0, w: width, h }, graph: { x: 0, y: h, w: width, h: height - h } };
  }
  const w = width * across;
  return { drawing: { x: 0, y: 0, w, h: height }, graph: { x: w, y: 0, w: width - w, h: height } };
}

export const inPanel = (p: Panel, x: number, y: number) => x >= p.x && x <= p.x + p.w && y >= p.y && y <= p.y + p.h;

/** A row of buttons linked to its guide entry. */
export function LinkedRow({ guideKey, children }: { guideKey: string; children: ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * A wire seen end on: a dot for current coming out of the page, a cross for
 * current going in, an empty ring for none.
 */
export function drawWireEnd(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  current: number,
  color: string,
  fill: string,
  lineWidth: number,
) {
  ctx.save();
  ctx.fillStyle = fill;
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  if (current > 0) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r * 0.35, 0, Math.PI * 2);
    ctx.fill();
  } else if (current < 0) {
    const d = r * 0.6;
    ctx.beginPath();
    ctx.moveTo(x - d, y - d);
    ctx.lineTo(x + d, y + d);
    ctx.moveTo(x + d, y - d);
    ctx.lineTo(x - d, y + d);
    ctx.stroke();
  }
  ctx.restore();
}

/** A number with a true minus sign and no "−0". */
export const signed = (v: number, digits: number) =>
  (Number(v.toFixed(digits)) || 0).toFixed(digits).replace("-", "−");
