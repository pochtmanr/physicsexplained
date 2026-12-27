"use client";

/** Drawing shared by the two histograms of FIG.13: one bar per count, the theory as a line, the axes. */
import { drawLabel, formatTick, hexToRgba, niceTicks, type SceneTokens } from "@/components/physics/_shared";

const SUPERSCRIPTS = "⁰¹²³⁴⁵⁶⁷⁸⁹";

/** A number of ways from its natural logarithm: "252", "184,756", "1.01 × 10²⁹". */
export function formatWays(lnWays: number): string {
  if (lnWays < Math.log(9_999_999)) return Math.round(Math.exp(lnWays)).toLocaleString("en-US");
  const log10 = lnWays / Math.LN10;
  let power = Math.floor(log10);
  let lead = 10 ** (log10 - power);
  if (lead >= 9.995) {
    lead = 1;
    power += 1;
  }
  return `${lead.toFixed(2)} × 10${[...String(power)].map((d) => SUPERSCRIPTS[Number(d)]).join("")}`;
}

/** Percent with three figures at most: "24.6 %", "3.12 %". */
export const percent = (share: number) => {
  const p = share * 100;
  return `${p === 0 || p >= 99.95 ? p.toFixed(0) : p >= 10 ? p.toFixed(1) : p >= 0.01 ? p.toFixed(2) : "< 0.01"} %`;
};

export interface CountPlot {
  left: number;
  right: number;
  top: number;
  bottom: number;
  /** Range of k across the plot. */
  lo: number;
  hi: number;
  /** Share at the top edge. */
  max: number;
}

export const plotX = (p: CountPlot, k: number) => p.left + ((k - p.lo) / (p.hi - p.lo)) * (p.right - p.left);
export const plotY = (p: CountPlot, share: number) => p.bottom - (share / p.max) * (p.bottom - p.top);

/** Bars, one per whole k. Where they are thinner than a few pixels they are drawn as one outline, without gaps. */
export function drawCountBars(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  plot: CountPlot,
  share: (k: number) => number,
  strong: boolean,
) {
  const first = Math.max(0, Math.ceil(plot.lo));
  const last = Math.floor(plot.hi);
  const width = plotX(plot, 1) - plotX(plot, 0);
  ctx.fillStyle = hexToRgba(tokens.cyan, strong ? 0.75 : 0.45);
  if (width >= 4) {
    for (let k = first; k <= last; k++) {
      const y = plotY(plot, share(k));
      if (y < plot.bottom) ctx.fillRect(plotX(plot, k) - width / 2 + 0.5, y, width - 1, plot.bottom - y);
    }
    return;
  }
  ctx.beginPath();
  ctx.moveTo(plotX(plot, first - 0.5), plot.bottom);
  for (let k = first; k <= last; k++) {
    const y = plotY(plot, share(k));
    ctx.lineTo(plotX(plot, k - 0.5), y);
    ctx.lineTo(plotX(plot, k + 0.5), y);
  }
  ctx.lineTo(plotX(plot, last + 0.5), plot.bottom);
  ctx.closePath();
  ctx.fill();
}

/** Grid, axis numbers and names. The vertical axis is in percent. */
export function drawCountAxes(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  plot: CountPlot,
  names: { x: string; y: string },
  bounds: { width: number; height: number },
) {
  const u = (n: number) => n * tokens.scale;
  const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel } as const;
  const line = (x0: number, y0: number, x1: number, y1: number) => {
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.stroke();
  };
  ctx.lineWidth = 1;
  ctx.strokeStyle = tokens.grid;
  const ys = niceTicks(0, plot.max * 100, Math.max(2, Math.min(5, (plot.bottom - plot.top) / u(36))));
  for (const v of ys.ticks) {
    const y = plotY(plot, v / 100);
    line(plot.left, y, plot.right, y);
    drawLabel(ctx, formatTick(v, ys.step), plot.left - u(6), y, { ...small, align: "right" });
  }
  ctx.strokeStyle = tokens.gridHeavy;
  line(plot.left, plot.top, plot.left, plot.bottom);
  line(plot.left, plot.bottom, plot.right, plot.bottom);
  // Counts are whole numbers: no ticks between them.
  const xs = niceTicks(Math.max(0, plot.lo), plot.hi, Math.max(2, Math.min(8, (plot.right - plot.left) / u(56))));
  for (const k of xs.ticks) {
    if (!Number.isInteger(k)) continue;
    ctx.strokeStyle = tokens.axes;
    line(plotX(plot, k), plot.bottom, plotX(plot, k), plot.bottom + u(4));
    drawLabel(ctx, String(k), plotX(plot, k), plot.bottom + u(12), { ...small, align: "center" });
  }
  drawLabel(ctx, names.x, (plot.left + plot.right) / 2, plot.bottom + u(27), { ...small, align: "center", direction: "inherit" });
  drawLabel(ctx, names.y, plot.left, plot.top - u(11), { ...small, direction: "inherit" });
}

/** Guidelines and values for the count under the pointer. */
export function drawCountReading(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  plot: CountPlot,
  k: number,
  shares: { counted: number; expected: number },
  bounds: { width: number; height: number },
) {
  const u = (n: number) => n * tokens.scale;
  const x = plotX(plot, k);
  ctx.strokeStyle = tokens.textDim;
  ctx.lineWidth = 1;
  ctx.setLineDash([u(4), u(3)]);
  ctx.beginPath();
  ctx.moveTo(x, plot.bottom);
  ctx.lineTo(x, plot.top);
  ctx.stroke();
  ctx.setLineDash([]);
  const read = { bounds, font: tokens.fontHudSmall, align: "center", plate: tokens.bg1, scale: tokens.scale } as const;
  drawLabel(ctx, `k = ${k}`, x, plot.top + u(9), { ...read, color: tokens.textBright });
  drawLabel(ctx, percent(shares.counted), x, plot.top + u(27), { ...read, color: tokens.cyan });
  drawLabel(ctx, percent(shares.expected), x, plot.top + u(45), { ...read, color: tokens.amber });
}
