"use client";

/** Drawing shared by FIG.20a and FIG.20b. */
import { drawLabel, type SceneTokens } from "@/components/physics/_shared";

/** A length of `px` pixels with its name, at the lower edge of the area that starts at (left, bottom). */
export function drawScaleBar(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  bounds: { width: number; height: number },
  px: number,
  name: string,
  corner: { left: number; bottom: number } = { left: 0, bottom: bounds.height },
) {
  const u = (n: number) => n * tokens.scale;
  const x = corner.left + u(12);
  const y = corner.bottom - u(12);
  ctx.strokeStyle = tokens.textBright;
  ctx.lineWidth = u(2);
  ctx.beginPath();
  ctx.moveTo(x, y - u(4));
  ctx.lineTo(x, y);
  ctx.lineTo(x + px, y);
  ctx.lineTo(x + px, y - u(4));
  ctx.stroke();
  drawLabel(ctx, name, x + px / 2, y - u(7), {
    bounds,
    font: tokens.fontHudSmall,
    color: tokens.textBright,
    plate: tokens.bg,
    scale: tokens.scale,
    align: "center",
    baseline: "bottom",
  });
}
