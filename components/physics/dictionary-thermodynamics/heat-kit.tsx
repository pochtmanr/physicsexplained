"use client";

import type { ReactNode } from "react";
import { useFigureLinkTarget } from "@/components/physics/_shared";

/** A row of buttons that carries a guide key, so the full view can link it to its entry. */
export function LinkedRow({ guideKey, children }: { guideKey: string; children: ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/** One straight stroke with the current style. */
export function strokeLine(ctx: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number): void {
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.stroke();
}

/** A filled dot with a ring of the background colour inside, for a point on a curve. */
export function hollowDot(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  color: string,
  fill: string,
  lineWidth: number,
): void {
  ctx.save();
  ctx.fillStyle = fill;
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

/** A number with a true minus sign. */
export const signed = (value: number, digits: number) => value.toFixed(digits).replace("-", "−");
