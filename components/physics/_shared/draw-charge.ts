import { hexToRgba, type SceneTokens } from "./scene-tokens";

/**
 * A point charge as a tinted disc with its sign: red and "+" for positive,
 * blue and "−" for negative, grey and empty for zero. Shared by the
 * electrostatics scenes so every charge on the site reads the same way.
 */
export function drawChargeGlyph(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  x: number,
  y: number,
  radius: number,
  q: number,
  lineWidth: number,
): void {
  const color = q > 0 ? tokens.red : q < 0 ? tokens.blue : tokens.textMute;
  ctx.save();
  ctx.fillStyle = hexToRgba(color, 0.22);
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  const arm = radius * 0.45;
  ctx.beginPath();
  if (q !== 0) {
    ctx.moveTo(x - arm, y);
    ctx.lineTo(x + arm, y);
  }
  if (q > 0) {
    ctx.moveTo(x, y - arm);
    ctx.lineTo(x, y + arm);
  }
  ctx.stroke();
  ctx.restore();
}
