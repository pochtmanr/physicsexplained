import { K_COULOMB } from "./constants";
import type { Charge, Vec2 } from "./coulomb";

export type { Charge, Vec2 } from "./coulomb";

/**
 * Electric potential at a point due to a collection of source charges.
 *
 *   V(r) = k · Σ q_i / |r − r_i|
 *
 * V is a scalar — there's no vector to track, just a number per point. The
 * sum is over all sources; each contribution is the source's charge divided
 * by its distance to the field point, then multiplied by Coulomb's constant.
 *
 * Convention: the zero of potential is at infinity. A positive source charge
 * produces a positive potential everywhere finite; a negative source produces
 * a negative potential. The potential at the location of a source itself is
 * formally infinite — we return ±`Infinity` rather than NaN so callers can
 * test and skip. A source of zero charge adds nothing anywhere.
 */
export function potentialAtPoint(
  sources: readonly Charge[],
  point: Vec2,
): number {
  let v = 0;
  for (const s of sources) {
    if (s.q === 0) continue;
    const dx = point.x - s.x;
    const dy = point.y - s.y;
    const r = Math.sqrt(dx * dx + dy * dy);
    if (r === 0) return s.q > 0 ? Infinity : -Infinity;
    v += (K_COULOMB * s.q) / r;
  }
  return v;
}

/**
 * Potential difference V(a) − V(b).
 *
 * Because V is a function of position alone, this difference is automatically
 * path-independent. V(a) − V(b) is the work per unit charge done *against* the
 * field in carrying a charge slowly from b to a, by any route; the field itself
 * does q · (V(a) − V(b)) on a charge q that goes from a to b.
 */
export function potentialDifference(
  sources: readonly Charge[],
  a: Vec2,
  b: Vec2,
): number {
  return potentialAtPoint(sources, a) - potentialAtPoint(sources, b);
}

/**
 * Potential of a single point charge `q` (C) at distance `r` (m), in volts,
 * with zero at infinity: k·q / r, signed like q. `k` defaults to 1/(4πε₀);
 * problems pass the rounded value they quote.
 */
export function pointChargePotential(q: number, r: number, k: number = K_COULOMB): number {
  return (k * q) / r;
}

/**
 * Slope of V along x at a point, ∂V/∂x in V/m, from differentiating each term
 * k·q/r: −k·q·(x − x_i)/r³. The field component is minus this, E_x = −∂V/∂x.
 */
export function potentialSlopeX(sources: readonly Charge[], point: Vec2): number {
  let slope = 0;
  for (const s of sources) {
    const dx = point.x - s.x;
    const r = Math.hypot(dx, point.y - s.y);
    if (r > 0) slope -= (K_COULOMB * s.q * dx) / (r * r * r);
  }
  return slope;
}

/**
 * Energy (J) of a set of point charges, relative to all of them far apart:
 * U = k · Σ_{i<j} q_i·q_j / r_ij, every pair counted once.
 */
export function assemblyEnergy(charges: readonly Charge[]): number {
  let u = 0;
  for (let i = 0; i < charges.length; i++) {
    for (let j = i + 1; j < charges.length; j++) {
      const a = charges[i];
      const b = charges[j];
      u += (K_COULOMB * a.q * b.q) / Math.hypot(a.x - b.x, a.y - b.y);
    }
  }
  return u;
}
