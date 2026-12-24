import { EPSILON_0 } from "./constants";
import type { Vec2 } from "./coulomb";

/**
 * A flat strip of charge seen edge-on: it runs from x1 to x2 at height y0
 * and is infinitely long into the page, with surface charge σ (C/m²).
 * A parallel-plate capacitor in cross-section is two of these.
 */
export interface ChargedStrip {
  x1: number;
  x2: number;
  y0: number;
  sigma: number;
}

/**
 * Exact field of a charged strip at (x, y), N/C, from integrating line
 * charges λ = σ·ds across its width:
 *
 *   Ex = σ/(4πε₀) · ln[((x−x1)² + h²) / ((x−x2)² + h²)]
 *   Ey = σ/(2πε₀) · [atan((x2−x)/h) − atan((x1−x)/h)],   h = y − y0
 *
 * Close to the middle of a wide strip this tends to σ/(2ε₀), the field of
 * an infinite sheet; near the edges it bends outward (fringing).
 */
export function stripField(strip: ChargedStrip, p: Vec2): Vec2 {
  const { x1, x2, y0, sigma } = strip;
  const h = p.y - y0;
  const a = (p.x - x1) ** 2 + h * h;
  const b = (p.x - x2) ** 2 + h * h;
  if (a === 0 || b === 0) return { x: 0, y: 0 };
  const ex = (sigma / (4 * Math.PI * EPSILON_0)) * Math.log(a / b);
  let ey: number;
  if (h === 0) {
    // In the plane of the strip: the field across it is zero by symmetry,
    // inside or outside.
    ey = 0;
  } else {
    ey = (sigma / (2 * Math.PI * EPSILON_0)) * (Math.atan((x2 - p.x) / h) - Math.atan((x1 - p.x) / h));
  }
  return { x: ex, y: ey };
}

/** Field of several strips, added. */
export function stripsField(strips: readonly ChargedStrip[], p: Vec2): Vec2 {
  let x = 0;
  let y = 0;
  for (const s of strips) {
    const e = stripField(s, p);
    x += e.x;
    y += e.y;
  }
  return { x, y };
}

/**
 * Starting points for `count` field lines of a positively charged strip, each
 * standing for the same share of its flux σ·(x2 − x1)/ε₀. The face toward the
 * other strips gets more of them, the back face fewer. Points lie `offset`
 * metres off the surface; `side` is +1 above the strip and −1 below.
 *
 * In this two-dimensional geometry (strips endless into the page) lines
 * seeded this way are spaced in inverse proportion to the field everywhere.
 */
export function stripLineSeeds(
  strip: ChargedStrip,
  others: readonly ChargedStrip[],
  count: number,
  offset: number,
): { point: Vec2; side: 1 | -1 }[] {
  const { x1, x2, y0, sigma } = strip;
  const own = sigma / (2 * EPSILON_0);
  const middle = (x1 + x2) / 2;
  const cells = 400;
  const dx = (x2 - x1) / cells;
  // Once round the strip: top face from the middle outward, back along the
  // bottom face, and in along the top again.
  const path: { x: number; side: 1 | -1 }[] = [];
  for (let i = 0; i < cells / 2; i++) path.push({ x: middle + (i + 0.5) * dx, side: 1 });
  for (let i = 0; i < cells; i++) path.push({ x: x2 - (i + 0.5) * dx, side: -1 });
  for (let i = 0; i < cells / 2; i++) path.push({ x: x1 + (i + 0.5) * dx, side: 1 });

  // Every cell sends out own ± (the others' field across it), per metre.
  const flux = path.map(({ x, side }) => (own + side * stripsField(others, { x, y: y0 }).y) * dx);
  const total = flux.reduce((a, b) => a + b, 0);
  const seeds: { point: Vec2; side: 1 | -1 }[] = [];
  let sum = 0;
  for (let i = 0; i < path.length && seeds.length < count; i++) {
    const next = sum + flux[i];
    while (seeds.length < count && ((seeds.length + 0.5) / count) * total <= next) {
      const { x, side } = path[i];
      seeds.push({ point: { x, y: y0 + side * offset }, side });
    }
    sum = next;
  }
  return seeds;
}
