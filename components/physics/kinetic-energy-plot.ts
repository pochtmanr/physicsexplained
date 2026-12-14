import { drawLabel, hexToRgba, type SceneTokens } from "@/components/physics/_shared";

/** Drawing helpers shared by the three kinetic-energy figures. */

export interface PlotRect {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

export interface PlotView {
  rect: PlotRect;
  toX: (x: number) => number;
  toY: (y: number) => number;
  bounds: { width: number; height: number };
}

/** Grid, axes, tick numbers and the title above the plot. The last x tick carries the unit. */
export function drawPlotFrame(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  view: PlotView,
  opts: {
    title: string;
    titleY: number;
    xTicks: readonly number[];
    xUnit: string;
    yTicks: readonly number[];
    yFormat: (y: number) => string;
  },
): void {
  const { rect, toX, toY, bounds } = view;
  const u = (n: number) => n * tokens.scale;
  const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
  ctx.lineWidth = 1;
  ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
  ctx.beginPath();
  for (const y of opts.yTicks) {
    ctx.moveTo(rect.left, toY(y));
    ctx.lineTo(rect.right, toY(y));
  }
  ctx.stroke();
  ctx.strokeStyle = tokens.axes;
  ctx.beginPath();
  ctx.moveTo(rect.left, rect.top);
  ctx.lineTo(rect.left, rect.bottom);
  ctx.lineTo(rect.right, rect.bottom);
  for (const x of opts.xTicks) {
    ctx.moveTo(toX(x), rect.bottom);
    ctx.lineTo(toX(x), rect.bottom + u(4));
  }
  ctx.stroke();
  for (const y of opts.yTicks) {
    drawLabel(ctx, opts.yFormat(y), rect.left - u(6), toY(y), { ...small, align: "right" });
  }
  const last = opts.xTicks[opts.xTicks.length - 1];
  for (const x of opts.xTicks) {
    drawLabel(ctx, x === last ? `${x} ${opts.xUnit}` : String(x), toX(x), rect.bottom + u(14), {
      ...small,
      align: "center",
    });
  }
  drawLabel(ctx, opts.title, rect.left - u(34), opts.titleY, {
    bounds,
    color: tokens.textDim,
    font: tokens.fontLabel,
    direction: "inherit",
  });
}

/** A curve y = f(x) between two x values. */
export function drawCurve(
  ctx: CanvasRenderingContext2D,
  view: PlotView,
  f: (x: number) => number,
  from: number,
  to: number,
  color: string,
  lineWidth: number,
): void {
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.beginPath();
  for (let i = 0; i <= 80; i++) {
    const x = from + ((to - from) * i) / 80;
    if (i === 0) ctx.moveTo(view.toX(x), view.toY(f(x)));
    else ctx.lineTo(view.toX(x), view.toY(f(x)));
  }
  ctx.stroke();
}

/** Filled dot on a curve. */
export function drawDot(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  color: string,
): void {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

/** Guidelines from a curve point to both axes, with the two values on plates. */
export function drawMeasurement(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  view: PlotView,
  at: { x: number; y: number; xText: string; yText: string; color: string },
): void {
  const { rect, toX, toY, bounds } = view;
  const u = (n: number) => n * tokens.scale;
  const px = toX(at.x);
  const py = toY(at.y);
  ctx.strokeStyle = tokens.textBright;
  ctx.lineWidth = 1;
  ctx.setLineDash([u(4), u(3)]);
  ctx.beginPath();
  ctx.moveTo(rect.left, py);
  ctx.lineTo(px, py);
  ctx.lineTo(px, rect.bottom);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = tokens.bg1;
  ctx.strokeStyle = at.color;
  ctx.lineWidth = u(2);
  ctx.beginPath();
  ctx.arc(px, py, u(4), 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  const plate = {
    bounds,
    font: tokens.fontHudSmall,
    plate: tokens.bg1,
    scale: tokens.scale,
  } as const;
  drawLabel(ctx, at.yText, rect.left - u(2), py, { ...plate, color: at.color, align: "right" });
  drawLabel(ctx, at.xText, px, rect.bottom + u(14), {
    ...plate,
    color: tokens.textBright,
    align: "center",
  });
}
