/** Parts shared by the figures of wave 6, term set 2. */
import { createRng } from "@/lib/physics/thermodynamics/random";

/** Fixed places for the dots that stand for molecules, as fractions between 0 and 1. */
export function scatter(count: number, seed: number): readonly { x: number; y: number }[] {
  const rng = createRng(seed);
  return Array.from({ length: count }, () => ({ x: rng(), y: rng() }));
}

export function fillDot(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 2 * Math.PI);
  ctx.fill();
}
