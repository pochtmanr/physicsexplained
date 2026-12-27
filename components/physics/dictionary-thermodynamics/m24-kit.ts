"use client";

/** Drawing shared by the figures of wave 2, term set 4. */
import { createRng } from "@/lib/physics/thermodynamics/random";
import { hexToRgba, mixHex, type SceneTokens } from "@/components/physics/_shared";

/** Fixed places for the dots that stand for molecules, as fractions of the gas. */
const DOTS = (() => {
  const rng = createRng(24);
  return Array.from({ length: 26 }, () => ({ x: rng(), y: rng() }));
})();

/** A body of gas: tinted by its warmth (0 to 1), with always the same number of dots. */
export function drawGas(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  box: { x: number; y: number; w: number; h: number },
  warmth: number,
) {
  const f = Math.min(1, Math.max(0, warmth));
  ctx.fillStyle = mixHex(tokens.blue, tokens.red, f, 0.22 + 0.3 * f);
  ctx.fillRect(box.x, box.y, box.w, box.h);
  ctx.fillStyle = hexToRgba(tokens.textBright, 0.55);
  const r = 1.6 * tokens.scale;
  for (const d of DOTS) {
    ctx.beginPath();
    ctx.arc(box.x + r + d.x * (box.w - 2 * r), box.y + r + d.y * (box.h - 2 * r), r, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** Width of the vessel drawn beside a graph. */
export const vesselWidth = (width: number, scale: number) =>
  Math.min(190 * scale, Math.max(54 * scale, width * 0.2));

type Pt = readonly [number, number];
export function polyline(ctx: CanvasRenderingContext2D, points: readonly Pt[]) {
  ctx.beginPath();
  points.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
}
