import type { ReactNode, RefObject } from "react";
import {
  SCENE_CANVAS_CLASS,
  SceneStage,
  drawLabel,
  formatTick,
  hexToRgba,
  type SceneTokens,
} from "@/components/physics/_shared";
import type { PlotView } from "@/components/physics/kinetic-energy-plot";

/** Shared by the figures that show a drawing with a graph under or beside it. */

export interface Box {
  left: number;
  right: number;
  top: number;
  bottom: number;
}
export interface Point {
  x: number;
  y: number;
}

/** Sizing for `useSceneSize`: room for both parts, one above the other, on a phone. */
export const TWO_PART_SIZE = {
  ratio: 0.78,
  maxHeight: 500,
  minHeight: 420,
  initialWidth: 640,
  fullView: "fill",
} as const;

/** The drawing above the graph, or beside it when there is room. */
export function twoParts(width: number, height: number, scale: number, share = 0.52) {
  const u = (n: number) => n * scale;
  const beside = width > 820 * scale && width > 1.7 * height;
  const split = beside ? width * share : height * share;
  const picture: Box = {
    left: u(12),
    right: beside ? split - u(12) : width - u(12),
    top: u(12),
    bottom: (beside ? height : split) - u(8),
  };
  const graph: Box = {
    left: (beside ? split : 0) + u(48),
    right: width - u(24),
    top: (beside ? 0 : split) + u(32),
    bottom: height - u(28),
  };
  return { beside, picture, graph };
}

export const inBox = (b: Box, x: number, y: number) =>
  x >= b.left && x <= b.right && y >= b.top && y <= b.bottom;

export function plotOn(
  rect: Box,
  bounds: { width: number; height: number },
  x: readonly [number, number],
  y: readonly [number, number],
): PlotView {
  return {
    rect,
    bounds,
    toX: (v) => rect.left + ((v - x[0]) / (x[1] - x[0])) * (rect.right - rect.left),
    toY: (v) => rect.bottom - ((v - y[0]) / (y[1] - y[0])) * (rect.bottom - rect.top),
  };
}

/** Grid, axes, numbers and title. The last x number carries the unit. */
export function drawGraphFrame(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  view: PlotView,
  opts: {
    title: string;
    x: { ticks: readonly number[]; step: number };
    y: { ticks: readonly number[]; step: number };
    xUnit: string;
    /** Number shown for an x or y value, when it is not the value itself. */
    xText?: (v: number) => string;
    yText?: (v: number) => string;
  },
): void {
  const { rect, toX, toY, bounds } = view;
  const u = (n: number) => n * tokens.scale;
  const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
  ctx.lineWidth = 1;
  ctx.strokeStyle = hexToRgba(tokens.axes, 0.3);
  ctx.beginPath();
  for (const y of opts.y.ticks) {
    ctx.moveTo(rect.left, toY(y));
    ctx.lineTo(rect.right, toY(y));
  }
  ctx.stroke();
  ctx.strokeStyle = tokens.axes;
  ctx.beginPath();
  ctx.moveTo(rect.left, rect.top);
  ctx.lineTo(rect.left, rect.bottom);
  ctx.lineTo(rect.right, rect.bottom);
  for (const x of opts.x.ticks) {
    ctx.moveTo(toX(x), rect.bottom);
    ctx.lineTo(toX(x), rect.bottom + u(4));
  }
  ctx.stroke();
  const yText = opts.yText ?? ((v: number) => formatTick(v, opts.y.step));
  for (const y of opts.y.ticks) {
    drawLabel(ctx, yText(y), rect.left - u(6), toY(y), { ...small, align: "right" });
  }
  const xText = opts.xText ?? ((v: number) => formatTick(v, opts.x.step));
  const last = opts.x.ticks[opts.x.ticks.length - 1];
  for (const x of opts.x.ticks) {
    drawLabel(ctx, x === last ? `${xText(x)}${opts.xUnit}` : xText(x), toX(x), rect.bottom + u(15), {
      ...small,
      align: "center",
    });
  }
  drawLabel(ctx, opts.title, rect.left - u(42), rect.top - u(17), {
    bounds,
    color: tokens.textDim,
    font: tokens.fontLabel,
    direction: "inherit",
  });
}

/** A line through points, in the coordinates the two functions give. */
export function trace(
  ctx: CanvasRenderingContext2D,
  points: readonly Point[],
  toX: (x: number) => number,
  toY: (y: number) => number,
  color: string,
  lineWidth: number,
  dash: number[] = [],
): void {
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.setLineDash(dash);
  ctx.beginPath();
  points.forEach((p, i) => (i === 0 ? ctx.moveTo(toX(p.x), toY(p.y)) : ctx.lineTo(toX(p.x), toY(p.y))));
  ctx.stroke();
  ctx.setLineDash([]);
}

export function segment(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
): void {
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.stroke();
}

/** Distance in pixels from a point to a segment. */
export function toSegment(px: number, py: number, x0: number, y0: number, x1: number, y1: number): number {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const len2 = dx * dx + dy * dy;
  const k = len2 === 0 ? 0 : Math.max(0, Math.min(1, ((px - x0) * dx + (py - y0) * dy) / len2));
  return Math.hypot(px - x0 - k * dx, py - y0 - k * dy);
}

/** Curve samples of y = f(x). */
export const sample = (f: (x: number) => number, from: number, to: number, n = 80): Point[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const x = from + ((to - from) * i) / n;
    return { x, y: f(x) };
  });

/** Standard figure markup: the canvas in its card, then the panels. */
export function FigureFrame({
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
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={aria}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        {children}
      </div>
    </div>
  );
}
