import { drawLabel, type SceneTokens } from "@/components/physics/_shared";
import type { Plot } from "@/components/physics/the-maxwell-boltzmann-distribution/plot";

/** Names of the two curves with a sample of each line, in the free upper corner beside the axis. */
export function drawLegend(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  p: Plot,
  bounds: { width: number; height: number },
  rows: readonly { text: string; color: string; dashed?: boolean }[],
): void {
  const u = (n: number) => n * tokens.scale;
  rows.forEach(({ text, color, dashed }, i) => {
    const y = p.top + u(9 + 15 * i);
    ctx.strokeStyle = color;
    ctx.lineWidth = u(2);
    ctx.setLineDash(dashed ? [u(5), u(3)] : []);
    ctx.beginPath();
    ctx.moveTo(p.left + u(6), y);
    ctx.lineTo(p.left + u(24), y);
    ctx.stroke();
    ctx.setLineDash([]);
    drawLabel(ctx, text, p.left + u(29), y, { bounds, color, font: tokens.fontHudSmall, direction: "inherit" });
  });
}

/** Strokes a sampled curve, dashed or whole, leaving out points that are not finite. */
export function strokePoints(
  ctx: CanvasRenderingContext2D,
  points: readonly { x: number; y: number }[],
  color: string,
  lineWidth: number,
  dash: number[] = [],
): void {
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineJoin = "round";
  ctx.setLineDash(dash);
  ctx.beginPath();
  let started = false;
  for (const { x, y } of points) {
    if (!Number.isFinite(y)) continue;
    if (started) ctx.lineTo(x, y);
    else ctx.moveTo(x, y);
    started = true;
  }
  ctx.stroke();
  ctx.setLineDash([]);
}

/** Draws only inside the frame of a graph. */
export function clipTo(ctx: CanvasRenderingContext2D, p: Plot, paint: () => void): void {
  ctx.save();
  ctx.beginPath();
  ctx.rect(p.left, p.top, p.width, p.height);
  ctx.clip();
  paint();
  ctx.restore();
}
