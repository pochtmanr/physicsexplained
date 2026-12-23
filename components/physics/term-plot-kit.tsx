"use client";

import type { ReactNode } from "react";
import { drawLabel, useFigureLinkTarget, type SceneTokens } from "@/components/physics/_shared";

/** A plotting rectangle in canvas px, with the ranges of its two axes. */
export interface Plot {
  left: number;
  right: number;
  top: number;
  bottom: number;
  /** Canvas position of a value. */
  x: (value: number) => number;
  y: (value: number) => number;
  /** Value at a canvas position. */
  xAt: (px: number) => number;
  inside: (px: number, py: number) => boolean;
  xRange: readonly [number, number];
}

export function makePlot(
  box: { left: number; right: number; top: number; bottom: number },
  xRange: readonly [number, number],
  yRange: readonly [number, number],
  logX = false,
): Plot {
  const map = logX ? Math.log10 : (v: number) => v;
  const unmap = logX ? (v: number) => 10 ** v : (v: number) => v;
  const x0 = map(xRange[0]);
  const xSpan = map(xRange[1]) - x0;
  const { left, right, top, bottom } = box;
  return {
    ...box,
    xRange,
    x: (value) => left + ((map(value) - x0) / xSpan) * (right - left),
    y: (value) => bottom - ((value - yRange[0]) / (yRange[1] - yRange[0])) * (bottom - top),
    xAt: (px) => unmap(x0 + ((px - left) / (right - left)) * xSpan),
    inside: (px, py) => px >= left && px <= right && py >= top && py <= bottom,
  };
}

export interface PlotPen {
  ctx: CanvasRenderingContext2D;
  tokens: SceneTokens;
  bounds: { width: number; height: number };
}

export function line(ctx: CanvasRenderingContext2D, ax: number, ay: number, bx: number, by: number) {
  ctx.beginPath();
  ctx.moveTo(ax, ay);
  ctx.lineTo(bx, by);
  ctx.stroke();
}

/**
 * Grid, axes, tick numbers and the title above the plot. The tick numbers of
 * the y axis need about 34 px on the left, the title 16 px above, and the x
 * axis 20 px below (34 with its own title).
 */
export function drawFrame(
  { ctx, tokens, bounds }: PlotPen,
  plot: Plot,
  axes: {
    xTicks: readonly number[];
    yTicks: readonly number[];
    xText?: (v: number) => string;
    yText?: (v: number) => string;
    xTitle?: string;
    yTitle: string;
    yColor?: string;
    direction?: CanvasDirection;
    /** False for the upper graphs of a stack that share one time axis. */
    xNumbers?: boolean;
  },
) {
  const u = (n: number) => n * tokens.scale;
  const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
  const { left, right, top, bottom } = plot;
  ctx.lineWidth = 1;
  for (const v of axes.yTicks) {
    ctx.strokeStyle = v === 0 ? tokens.axes : tokens.grid;
    line(ctx, left, plot.y(v), right, plot.y(v));
    drawLabel(ctx, (axes.yText ?? minus)(v), left - u(5), plot.y(v), { ...small, align: "right" });
  }
  for (const v of axes.xTicks) {
    ctx.strokeStyle = tokens.grid;
    line(ctx, plot.x(v), top, plot.x(v), bottom);
    if (axes.xNumbers !== false) {
      drawLabel(ctx, (axes.xText ?? minus)(v), plot.x(v), bottom + u(11), { ...small, align: "center" });
    }
  }
  ctx.strokeStyle = tokens.axes;
  line(ctx, left, top, left, bottom);
  line(ctx, left, bottom, right, bottom);
  drawLabel(ctx, axes.yTitle, left, top - u(9), {
    bounds,
    color: axes.yColor ?? tokens.textDim,
    font: tokens.fontLabel,
    direction: axes.direction,
  });
  if (axes.xTitle) {
    drawLabel(ctx, axes.xTitle, (left + right) / 2, bottom + u(25), {
      bounds,
      color: tokens.textDim,
      font: tokens.fontLabel,
      align: "center",
      direction: axes.direction,
    });
  }
}

/** A curve through sampled values, cut off at the edges of the plot. */
export function drawCurve(
  { ctx }: PlotPen,
  plot: Plot,
  f: (x: number) => number,
  style: { color: string; width: number; dash?: number[]; samples?: number; from?: number; to?: number },
) {
  const n = style.samples ?? 240;
  const a = plot.x(style.from ?? plot.xRange[0]);
  const b = plot.x(style.to ?? plot.xRange[1]);
  ctx.save();
  ctx.beginPath();
  ctx.rect(plot.left, plot.top - style.width, plot.right - plot.left, plot.bottom - plot.top + 2 * style.width);
  ctx.clip();
  ctx.strokeStyle = style.color;
  ctx.lineWidth = style.width;
  ctx.lineJoin = "round";
  if (style.dash) ctx.setLineDash(style.dash);
  ctx.beginPath();
  for (let i = 0; i <= n; i++) {
    const px = a + ((b - a) * i) / n;
    // Far outside the plot the exact height does not matter, only finiteness.
    const py = Math.max(-1e4, Math.min(1e4, plot.y(f(plot.xAt(px)))));
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.restore();
}

/** Dashed lines from a point of a curve to both axes, with the two values. */
export function drawProbe(
  { ctx, tokens, bounds }: PlotPen,
  plot: Plot,
  at: number,
  value: number,
  color: string,
  xText: string,
  yText: string,
) {
  const u = (n: number) => n * tokens.scale;
  const px = plot.x(at);
  const py = plot.y(value);
  if (py < plot.top - 1 || py > plot.bottom + 1) return;
  ctx.save();
  ctx.strokeStyle = tokens.textBright;
  ctx.lineWidth = 1;
  ctx.setLineDash([u(4), u(3)]);
  line(ctx, plot.left, py, px, py);
  line(ctx, px, py, px, plot.bottom);
  ctx.setLineDash([]);
  dot(ctx, px, py, u(4.5), tokens.bg1, color, u(2));
  ctx.restore();
  const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale } as const;
  drawLabel(ctx, yText, plot.left - u(2), py, { ...plate, color, align: "right" });
  drawLabel(ctx, xText, px, plot.bottom + u(11), { ...plate, color: tokens.textBright, align: "center" });
}

/** A filled dot, with an outline when `stroke` is given. */
export function dot(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  fill: string,
  stroke?: string,
  lineWidth = 1,
) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

/** A number as text, with a true minus sign. */
export function minus(v: number): string {
  return String(v).replace("-", "−");
}

/** Rounded, with a true minus sign and no "−0". */
export function fixed(v: number, digits: number): string {
  return (Number(v.toFixed(digits)) || 0).toFixed(digits).replace("-", "−");
}

/** A row of buttons linked to its guide entry. */
export function LinkedRow({ guideKey, label, children }: { guideKey: string; label?: string; children: ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {label ? <span className="text-sm text-[var(--color-fg-2)]">{label}</span> : null}
      {children}
    </div>
  );
}
