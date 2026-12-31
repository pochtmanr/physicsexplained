/** Drawing shared by the figures of The Ising Model (FIG.27a, FIG.27c). */
import { drawLabel, hexToRgba, type SceneTokens } from "@/components/physics/_shared";

/** Samples kept for a trace of the magnetisation, and samples per second of the reader. */
export const TRACE = { samples: 300, perSecond: 20 } as const;

export const signed = (v: number, digits: number) => `${v < 0 ? "−" : "+"}${Math.abs(v).toFixed(digits)}`;

export interface Rect {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

export const inside = (r: Rect, x: number, y: number) => x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;

/** Copies spins into an off-screen picture, one pixel each: full tone for up, faint for down. */
export function paintSpins(
  picture: HTMLCanvasElement,
  spins: ArrayLike<number>,
  columns: number,
  tokens: SceneTokens,
): void {
  const rows = spins.length / columns;
  if (picture.width !== columns || picture.height !== rows) {
    picture.width = columns;
    picture.height = rows;
  }
  const ctx = picture.getContext("2d");
  if (!ctx) return;
  ctx.clearRect(0, 0, columns, rows);
  ctx.fillStyle = hexToRgba(tokens.cyan, 0.14);
  ctx.fillRect(0, 0, columns, rows);
  ctx.fillStyle = tokens.cyan;
  for (let y = 0; y < rows; y++) {
    // Runs of equal spins in one rectangle each.
    for (let x = 0; x < columns; x++) {
      if (spins[y * columns + x] !== 1) continue;
      const from = x;
      while (x + 1 < columns && spins[y * columns + x + 1] === 1) x++;
      ctx.fillRect(from, y, x - from + 1, 1);
    }
  }
}

interface TraceOptions {
  plot: Rect;
  trace: readonly number[];
  title: string;
  timeAxis: string;
  /** Height of the pair of dashed levels ±level, and their name. None if undefined. */
  level?: { value: number; name: string; active: boolean };
  /** Half width of the shaded band about zero. */
  band?: { value: number; active: boolean };
  active: boolean;
  tokens: SceneTokens;
  bounds: { width: number; height: number };
}

/** The magnetisation against time, on a scale from −1 to +1. */
export function drawTrace(ctx: CanvasRenderingContext2D, options: TraceOptions): void {
  const { plot, trace, title, timeAxis, level, band, active, tokens, bounds } = options;
  const u = (n: number) => n * tokens.scale;
  const middle = (plot.top + plot.bottom) / 2;
  const toY = (m: number) => middle - m * ((plot.bottom - plot.top) / 2) * 0.94;
  const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel } as const;
  const line = (x0: number, y0: number, x1: number, y1: number) => {
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.stroke();
  };
  const centre = (plot.left + plot.right) / 2;
  drawLabel(ctx, title, centre, plot.top - u(12), {
    bounds,
    font: tokens.fontLabel,
    color: tokens.textDim,
    align: "center",
    direction: "inherit",
  });
  if (band) {
    ctx.fillStyle = hexToRgba(tokens.amber, band.active ? 0.34 : 0.17);
    ctx.fillRect(plot.left, toY(band.value), plot.right - plot.left, toY(-band.value) - toY(band.value));
  }
  ctx.lineWidth = 1;
  for (const [m, text] of [[1, "+1"], [0, "0"], [-1, "−1"]] as const) {
    ctx.strokeStyle = tokens.grid;
    line(plot.left, toY(m), plot.right, toY(m));
    drawLabel(ctx, text, plot.left - u(6), toY(m), { ...small, align: "right" });
  }
  ctx.strokeStyle = tokens.axes;
  line(plot.left, plot.top, plot.left, plot.bottom);
  line(plot.left, plot.bottom, plot.right, plot.bottom);
  drawLabel(ctx, timeAxis, centre, plot.bottom + u(11), { ...small, align: "center", direction: "inherit" });
  if (level) {
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(level.active ? 2.5 : 1.2);
    ctx.setLineDash([u(5), u(4)]);
    line(plot.left, toY(level.value), plot.right, toY(level.value));
    line(plot.left, toY(-level.value), plot.right, toY(-level.value));
    ctx.setLineDash([]);
  }
  if (trace.length > 1) {
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(active ? 2.6 : 1.7);
    ctx.lineJoin = "round";
    ctx.beginPath();
    trace.forEach((m, i) => {
      const x = plot.left + (i / (TRACE.samples - 1)) * (plot.right - plot.left);
      if (i === 0) ctx.moveTo(x, toY(m));
      else ctx.lineTo(x, toY(m));
    });
    ctx.stroke();
  }
  if (level) {
    // Just under the upper level, but never below the zero line.
    drawLabel(ctx, level.name, plot.right - u(4), Math.min(toY(level.value) + u(11), middle - u(8)), {
      ...small,
      color: tokens.mint,
      align: "right",
      plate: tokens.bg1,
      scale: tokens.scale,
      direction: "inherit",
    });
  }
}
