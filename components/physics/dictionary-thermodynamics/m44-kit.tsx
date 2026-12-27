/** Parts shared by the figures of wave 4, term set 4. */
import { drawLabel, type SceneTokens } from "@/components/physics/_shared";
import { strokeLine } from "./heat-kit";
import { toX, toY, type Plot } from "./m33-kit";

const UP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const raised = (n: number) => (n < 0 ? "⁻" : "") + [...String(Math.abs(n))].map((d) => UP[Number(d)]).join("");

/** 10ⁿ as text; 1 and 10 are written out. */
export const powerOf10 = (n: number) => (n === 0 ? "1" : n === 1 ? "10" : `10${raised(n)}`);

/** "28", "36,000,000" or "10¹⁸" for the number whose log₁₀ is given. */
export const fromLog10 = (log: number) =>
  log < 9 ? Number((10 ** log).toPrecision(2)).toLocaleString("en-US") : powerOf10(Math.round(log));

export interface Tick {
  at: number;
  text: string;
}

/** Axes, gridlines, numbers and titles of one graph. */
export function drawAxes(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  p: Plot,
  opts: {
    bounds: { width: number; height: number };
    xTicks: readonly Tick[];
    yTicks: readonly Tick[];
    title: string;
    /** Left out when another graph below carries the shared axis. */
    xTitle?: string;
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
  drawLabel(ctx, opts.title, (p.left + p.right) / 2, p.top - u(15), {
    ...small, color: tokens.textDim, direction: "inherit", align: "center",
  });
  if (opts.xTitle === undefined) return;
  for (const { at, text } of opts.xTicks) {
    strokeLine(ctx, toX(p, at), p.bottom, toX(p, at), p.bottom + u(3));
    drawLabel(ctx, text, toX(p, at), p.bottom + u(11), { ...small, align: "center" });
  }
  drawLabel(ctx, opts.xTitle, p.right, p.bottom + u(26), { ...small, align: "right", direction: "inherit" });
}

/** Whole numbers as ticks. */
export const ticks = (values: readonly number[]): Tick[] =>
  values.map((at) => ({ at, text: String(at).replace("-", "−") }));

/** Traces a curve inside a graph, cut at its edges. */
export function traceIn(ctx: CanvasRenderingContext2D, p: Plot, points: Iterable<readonly [number, number]>) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(p.left, p.top - 2, p.right - p.left, p.bottom - p.top + 4);
  ctx.clip();
  ctx.beginPath();
  let first = true;
  for (const [x, y] of points) {
    if (first) ctx.moveTo(toX(p, x), toY(p, y));
    else ctx.lineTo(toX(p, x), toY(p, y));
    first = false;
  }
  ctx.stroke();
  ctx.restore();
}
