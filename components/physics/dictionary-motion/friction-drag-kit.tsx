"use client";

import type { ReactNode, RefObject } from "react";
import {
  SCENE_CANVAS_CLASS,
  SceneStage,
  drawLabel,
  hexToRgba,
  useFigureLinkTarget,
  type SceneTokens,
} from "@/components/physics/_shared";

/** Parts shared by the friction and drag figures of the dictionary: a plot on linear or logarithmic axes. */

export interface Bounds {
  width: number;
  height: number;
}

export interface Plot {
  left: number;
  right: number;
  top: number;
  bottom: number;
  x: (v: number) => number;
  y: (v: number) => number;
  /** Axis value under a pixel. */
  xAt: (px: number) => number;
}

export function makePlot(
  rect: { left: number; right: number; top: number; bottom: number },
  [x0, x1]: readonly [number, number],
  [y0, y1]: readonly [number, number],
  log: { x?: boolean; y?: boolean } = {},
): Plot {
  const fx = log.x ? Math.log10 : (v: number) => v;
  const fy = log.y ? Math.log10 : (v: number) => v;
  const w = rect.right - rect.left;
  const h = rect.bottom - rect.top;
  return {
    ...rect,
    x: (v) => rect.left + ((fx(v) - fx(x0)) / (fx(x1) - fx(x0))) * w,
    y: (v) => rect.bottom - ((fy(v) - fy(y0)) / (fy(y1) - fy(y0))) * h,
    xAt: (px) => {
      const s = fx(x0) + ((px - rect.left) / w) * (fx(x1) - fx(x0));
      return log.x ? 10 ** s : s;
    },
  };
}

export const inside = (p: Plot, x: number, y: number) => x >= p.left && x <= p.right && y >= p.top && y <= p.bottom;

export type Tick = readonly [value: number, text: string];

/** Grid, axes, numbers and the two titles: y above the plot, x below it. */
export function drawPlot(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  p: Plot,
  opts: { xTicks: readonly Tick[]; yTicks: readonly Tick[]; xTitle: string; yTitle: string; bounds: Bounds },
): void {
  const u = (n: number) => n * tokens.scale;
  const small = { bounds: opts.bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
  ctx.lineWidth = 1;
  for (const [v, text] of opts.yTicks) {
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.3);
    ctx.beginPath();
    ctx.moveTo(p.left, p.y(v));
    ctx.lineTo(p.right, p.y(v));
    ctx.stroke();
    drawLabel(ctx, text, p.left - u(6), p.y(v), { ...small, align: "right" });
  }
  ctx.strokeStyle = tokens.axes;
  ctx.beginPath();
  ctx.moveTo(p.left, p.top);
  ctx.lineTo(p.left, p.bottom);
  ctx.lineTo(p.right, p.bottom);
  for (const [v] of opts.xTicks) {
    ctx.moveTo(p.x(v), p.bottom);
    ctx.lineTo(p.x(v), p.bottom + u(4));
  }
  ctx.stroke();
  for (const [v, text] of opts.xTicks) {
    drawLabel(ctx, text, p.x(v), p.bottom + u(13), { ...small, align: "center" });
  }
  drawLabel(ctx, opts.xTitle, (p.left + p.right) / 2, p.bottom + u(29), {
    ...small, align: "center", direction: "inherit",
  });
  drawLabel(ctx, opts.yTitle, p.left - u(30), p.top - u(14), {
    ...small, color: tokens.textDim, direction: "inherit",
  });
}

/** Trace f over [from, to], one point per pixel, kept inside the plot. */
export function trace(
  ctx: CanvasRenderingContext2D,
  p: Plot,
  f: (v: number) => number,
  [from, to]: readonly [number, number],
  style: { color: string; width: number; dash?: number[] },
): void {
  const a = p.x(from);
  const b = p.x(to);
  if (!(b > a)) return;
  ctx.save();
  ctx.beginPath();
  ctx.rect(p.left, p.top, p.right - p.left, p.bottom - p.top);
  ctx.clip();
  ctx.strokeStyle = style.color;
  ctx.lineWidth = style.width;
  ctx.lineJoin = "round";
  ctx.setLineDash(style.dash ?? []);
  ctx.beginPath();
  const n = Math.max(2, Math.ceil(b - a));
  for (let i = 0; i <= n; i++) {
    const px = a + ((b - a) * i) / n;
    ctx.lineTo(px, p.y(f(p.xAt(px))));
  }
  ctx.stroke();
  ctx.restore();
}

/** Dashed lines from a point of a curve to both axes, with its two values on plates. */
export function probe(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  p: Plot,
  px: number,
  f: (v: number) => number,
  format: { x: (v: number) => string; y: (v: number) => string },
  color: string,
  bounds: Bounds,
): void {
  const u = (n: number) => n * tokens.scale;
  const v = p.xAt(px);
  const y = Math.min(p.bottom, Math.max(p.top, p.y(f(v))));
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  ctx.setLineDash([u(4), u(3)]);
  ctx.beginPath();
  ctx.moveTo(p.left, y);
  ctx.lineTo(px, y);
  ctx.lineTo(px, p.bottom);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.lineWidth = u(2);
  ctx.fillStyle = tokens.bg1;
  ctx.beginPath();
  ctx.arc(px, y, u(4), 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale } as const;
  drawLabel(ctx, format.y(f(v)), p.left - u(2), y, { ...plate, color, align: "right" });
  drawLabel(ctx, format.x(v), px, p.bottom + u(13), { ...plate, color: tokens.textBright, align: "center" });
}

export function dot(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, color: string, hollow?: string) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = hollow ?? color;
  ctx.fill();
  if (hollow) {
    ctx.strokeStyle = color;
    ctx.lineWidth = r * 0.45;
    ctx.stroke();
  }
}

/** A row of buttons tied to one guide entry. */
export function GuideRow({ guideKey, children }: { guideKey: string; children: ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/** The canvas card and what stands below it. */
export function SceneFrame({
  containerRef, canvasRef, width, height, aria, children,
}: {
  containerRef: RefObject<HTMLDivElement | null>;
  canvasRef: RefObject<HTMLCanvasElement | null>;
  width: number;
  height: number;
  aria: string;
  children: ReactNode;
}) {
  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={aria} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        {children}
      </div>
    </div>
  );
}
