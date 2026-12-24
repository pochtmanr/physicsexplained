/** Drawing shared by the figures of a metal ball beside a charge. */
import { hexToRgba, type SceneTokens } from "@/components/physics/_shared";
import { ballSurfaceCharge, groundedBallCharge } from "@/lib/physics/induced-on-sphere";

/** Radius of the ball, m, and the charge on the rod, C, taken as a point at its tip. */
export const BALL_RADIUS = 0.05;
export const ROD_CHARGE = -50e-9;

/** A + or − centred on a point, drawn as strokes so that its size can follow the amount of charge. */
export function drawSign(ctx: CanvasRenderingContext2D, x: number, y: number, arm: number, positive: boolean, color: string, lineWidth: number) {
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.beginPath();
  ctx.moveTo(x - arm, y);
  ctx.lineTo(x + arm, y);
  if (positive) {
    ctx.moveTo(x, y - arm);
    ctx.lineTo(x, y + arm);
  }
  ctx.stroke();
}

/**
 * The ball seen from the side, with signs inside its rim. The size of a sign
 * follows the charge per area there (as its square root, so that weak charge
 * is still seen). `toCharge` is the direction from the ball to the outside
 * charge, in canvas radians; `Q` is 0 when that charge is away.
 */
export function drawChargedBall(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  ball: { x: number; y: number; r: number; toCharge: number },
  charge: { net: number; Q: number; a: number },
  lit: boolean,
): void {
  const u = (n: number) => n * tokens.scale;
  ctx.fillStyle = hexToRgba(tokens.textDim, lit ? 0.22 : 0.12);
  ctx.strokeStyle = lit ? tokens.textBright : tokens.textDim;
  ctx.lineWidth = u(1.6);
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // One scale for every state: the density a grounded ball has under a charge 5 cm from its surface.
  const full = Math.abs(ballSurfaceCharge(0, groundedBallCharge(ROD_CHARGE, 0.1, BALL_RADIUS), ROD_CHARGE, 0.1, BALL_RADIUS));
  const n = 18;
  for (let i = 0; i < n; i++) {
    const angle = (2 * Math.PI * i) / n;
    const s = ballSurfaceCharge(angle, charge.net, charge.Q, charge.a, BALL_RADIUS);
    const size = Math.sqrt(Math.min(1.3, Math.abs(s) / full));
    if (size < 0.12) continue;
    const at = ball.r * 0.82;
    drawSign(ctx, ball.x + at * Math.cos(ball.toCharge + angle), ball.y + at * Math.sin(ball.toCharge + angle),
      ball.r * 0.13 * size, s > 0, s > 0 ? tokens.red : tokens.blue, Math.max(u(1.2), ball.r * 0.035));
  }
}

/** A charged insulating rod that ends at (x, y) and comes from `length` further out along −x. */
export function drawRod(ctx: CanvasRenderingContext2D, tokens: SceneTokens, x: number, y: number, length: number, lit: boolean): void {
  const u = (n: number) => n * tokens.scale;
  const half = u(8);
  ctx.fillStyle = hexToRgba(tokens.blue, lit ? 0.3 : 0.16);
  ctx.strokeStyle = tokens.blue;
  ctx.lineWidth = u(1.4);
  ctx.beginPath();
  ctx.moveTo(x - length, y - half);
  ctx.lineTo(x - half, y - half);
  ctx.arc(x - half, y, half, -Math.PI / 2, Math.PI / 2);
  ctx.lineTo(x - length, y + half);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  for (let sx = x - half; sx > Math.max(u(8), x - length + u(4)); sx -= u(15)) drawSign(ctx, sx, y, u(3.6), false, tokens.blue, u(1.6));
}

/** A wire from (x, y) down to an earth symbol at (gx, gy). */
export function drawEarth(ctx: CanvasRenderingContext2D, x: number, y: number, gx: number, gy: number, color: string, lineWidth: number, size: number): void {
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(gx, y);
  ctx.lineTo(gx, gy);
  for (const [w, dy] of [[1, 0], [0.62, 0.45], [0.28, 0.9]] as const) {
    ctx.moveTo(gx - size * w, gy + size * dy);
    ctx.lineTo(gx + size * w, gy + size * dy);
  }
  ctx.stroke();
}
