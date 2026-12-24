/**
 * Why a sharp conductor has a strong field at its point.
 *
 * Two idealisations. Joined spheres: two metal balls on a long thin wire, so
 * far apart that neither disturbs the other. Prolate spheroid: one charged
 * metal body shaped like a stretched ball, alone in space, for which the
 * surface charge is known exactly (the tests add it up and find one
 * potential everywhere). SI units.
 */
import { K_COULOMB } from "./constants";

/** Field at which dry air at sea level breaks down over gaps of about a centimetre, V/m. */
export const AIR_BREAKDOWN_FIELD = 3e6;

/** Potential of a charged metal sphere alone in space, zero far away: V = kQ/R. */
export function spherePotential(charge: number, radius: number): number {
  return (K_COULOMB * charge) / radius;
}

/** Field at the surface of a metal sphere at potential `potential`: E = V/R. */
export function sphereSurfaceField(potential: number, radius: number): number {
  return potential / radius;
}

/** Highest potential, and greatest charge, of a sphere whose surface field may not pass `limit`. */
export function sphereBreakdown(radius: number, limit = AIR_BREAKDOWN_FIELD): { potential: number; charge: number } {
  return { potential: limit * radius, charge: (limit * radius * radius) / K_COULOMB };
}

/**
 * How a charge divides between two far-apart spheres joined by a wire. One
 * potential means charges in the ratio of the radii, and surface fields in
 * the inverse ratio.
 */
export function joinedSpheres(
  charge: number,
  r1: number,
  r2: number,
): { q1: number; q2: number; e1: number; e2: number; potential: number } {
  const potential = spherePotential(charge, r1 + r2);
  return {
    q1: (charge * r1) / (r1 + r2),
    q2: (charge * r2) / (r1 + r2),
    e1: sphereSurfaceField(potential, r1),
    e2: sphereSurfaceField(potential, r2),
    potential,
  };
}

/** A metal body with half-length `a` along its axis and half-width `b` ≤ a. */
export interface Spheroid {
  a: number;
  b: number;
}

/** Radius of the ball that fits the tip: b²/a. */
export function tipRadius({ a, b }: Spheroid): number {
  return (b * b) / a;
}

/** Radius of the sphere that would have the same potential for the same charge: f / artanh(f/a). */
export function equivalentRadius({ a, b }: Spheroid): number {
  const f = Math.sqrt(Math.max(0, a * a - b * b));
  // Below this the series a(1 − f²/3a²) is exact to rounding and avoids 0/0.
  if (f / a < 1e-4) return a * (1 - (f * f) / (3 * a * a));
  return f / Math.atanh(f / a);
}

/**
 * Field just outside the surface at distance `x` from the middle along the
 * axis, for the body at potential `potential` (zero far away).
 *
 *   E = kQ / (a b²) · 1/√(x²/a⁴ + ρ²/b⁴),  Q = V · equivalentRadius / k
 */
export function spheroidSurfaceField(body: Spheroid, potential: number, x: number): number {
  const { a, b } = body;
  const s = Math.min(1, (x * x) / (a * a));
  const h = 1 / Math.sqrt(s / (a * a) + (1 - s) / (b * b));
  return (potential * equivalentRadius(body) * h) / (a * b * b);
}

/** Highest potential before the field at the tip reaches `limit`. */
export function spheroidBreakdownPotential(body: Spheroid, limit = AIR_BREAKDOWN_FIELD): number {
  return limit / spheroidSurfaceField(body, 1, body.a);
}
