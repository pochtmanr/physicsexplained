"use client";

/** Parts shared by the figures of wave 3, term set 3. */
import type { ReactNode, RefObject } from "react";
import {
  SCENE_CANVAS_CLASS,
  SceneStage,
  drawLabel,
  type SceneTokens,
} from "@/components/physics/_shared";
import { hollowDot, strokeLine } from "./heat-kit";

export interface Plot {
  left: number;
  right: number;
  top: number;
  bottom: number;
  x: readonly [number, number];
  y: readonly [number, number];
}

export const toX = (p: Plot, v: number) => p.left + ((v - p.x[0]) / (p.x[1] - p.x[0])) * (p.right - p.left);
export const toY = (p: Plot, v: number) => p.bottom - ((v - p.y[0]) / (p.y[1] - p.y[0])) * (p.bottom - p.top);
export const inPlot = (p: Plot, x: number, y: number) =>
  x >= p.left && x <= p.right && y >= p.top && y <= p.bottom;

/** Gridlines, axis numbers and titles; the zero line of a signed axis is drawn stronger. */
export function drawPlotFrame(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  p: Plot,
  opts: {
    bounds: { width: number; height: number };
    xTicks: readonly number[];
    yTicks: readonly number[];
    formatY?: (v: number) => string;
    title: string;
    /** Left out when another graph below carries the shared axis. */
    xTitle?: string;
  },
) {
  const u = (n: number) => n * tokens.scale;
  const small = { bounds: opts.bounds, font: tokens.fontHudSmall, color: tokens.textLabel } as const;
  ctx.lineWidth = 1;
  for (const v of opts.yTicks) {
    ctx.strokeStyle = v === 0 ? tokens.axes : tokens.grid;
    strokeLine(ctx, p.left, toY(p, v), p.right, toY(p, v));
    const text = opts.formatY ? opts.formatY(v) : String(v).replace("-", "−");
    drawLabel(ctx, text, p.left - u(6), toY(p, v), { ...small, align: "right", margin: 1 });
  }
  ctx.strokeStyle = tokens.axes;
  strokeLine(ctx, p.left, p.top, p.left, p.bottom);
  strokeLine(ctx, p.left, p.bottom, p.right, p.bottom);
  drawLabel(ctx, opts.title, u(6), p.top - u(14), { ...small, color: tokens.textDim, direction: "inherit" });
  if (opts.xTitle === undefined) return;
  for (const v of opts.xTicks) {
    strokeLine(ctx, toX(p, v), p.bottom, toX(p, v), p.bottom + u(3));
    drawLabel(ctx, String(v), toX(p, v), p.bottom + u(11), { ...small, align: "center" });
  }
  drawLabel(ctx, opts.xTitle, p.right, p.bottom + u(26), { ...small, align: "right", direction: "inherit" });
}

/** Dashed lines from a point of a curve to both axes, with its two values on plates. */
export function drawGuides(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  p: Plot,
  at: { x: number; y: number; xText: string; yText: string },
  color: string,
  bounds: { width: number; height: number },
) {
  const u = (n: number) => n * tokens.scale;
  const X = toX(p, at.x);
  const Y = toY(p, at.y);
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  ctx.setLineDash([u(4), u(3)]);
  strokeLine(ctx, p.left, Y, X, Y);
  strokeLine(ctx, X, Y, X, p.bottom);
  ctx.setLineDash([]);
  hollowDot(ctx, X, Y, u(4), color, tokens.bg1, u(2));
  const plate = { bounds, font: tokens.fontHudSmall, color, plate: tokens.bg1, scale: tokens.scale } as const;
  drawLabel(ctx, at.yText, p.left + u(4), Y - u(10), plate);
  drawLabel(ctx, at.xText, X, p.bottom - u(10), { ...plate, align: "center" });
}

/** A cross over something that cannot exist. */
export function drawCross(ctx: CanvasRenderingContext2D, x: number, y: number, d: number, color: string, width: number) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  strokeLine(ctx, x - d, y - d, x + d, y + d);
  strokeLine(ctx, x - d, y + d, x + d, y - d);
}

/** The frame every figure of this set shares: the canvas card, then its panels. */
export function SceneShell({
  containerRef,
  canvasRef,
  width,
  height,
  aria,
  children,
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
