/**
 * What the eccentricity of an orbit decides: its shape, how far the attracting
 * body sits from the centre, and how sunlight and speed change on the way
 * round. Positions in time come from `orbitPosition` in `kepler.ts`.
 */

export type ConicKind = "circle" | "ellipse" | "parabola" | "hyperbola";

export function conicKind(e: number): ConicKind {
  if (e === 0) return "circle";
  if (e < 1) return "ellipse";
  return e === 1 ? "parabola" : "hyperbola";
}

/** Width of an ellipse over its length, b/a. */
export function widthRatio(e: number): number {
  return Math.sqrt(1 - e * e);
}

/** Nearest and farthest distance from the focus, for semi-major axis a and e < 1. */
export function apsides(a: number, e: number): { nearest: number; farthest: number } {
  return { nearest: a * (1 - e), farthest: a * (1 + e) };
}

/** Farthest distance of an orbit whose nearest distance is q; infinite from e = 1 on. */
export function farthestFromNearest(q: number, e: number): number {
  return e < 1 ? (q * (1 + e)) / (1 - e) : Infinity;
}

/**
 * Distance from the focus at angle theta from the nearest point, for any
 * conic with nearest distance q. Infinite in directions an open orbit never
 * reaches.
 */
export function conicRadius(theta: number, e: number, q: number): number {
  const denominator = 1 + e * Math.cos(theta);
  return denominator > 1e-12 ? (q * (1 + e)) / denominator : Infinity;
}

/**
 * Points of the conic from the far side round the nearest point (at (q, 0))
 * and back, leaving out everything farther than `rMax` from the focus.
 */
export function conicPoints(
  e: number,
  q: number,
  rMax: number,
  steps = 360,
): { x: number; y: number }[] {
  // Only the part within rMax is sampled, so an open curve stays smooth.
  const farthest = farthestFromNearest(q, e);
  const limit =
    farthest <= rMax ? Math.PI : Math.acos(Math.max(-1, Math.min(1, ((q * (1 + e)) / rMax - 1) / e)));
  return Array.from({ length: steps + 1 }, (_, i) => {
    const theta = -limit + (2 * limit * i) / steps;
    const r = conicRadius(theta, e, q);
    return { x: r * Math.cos(theta), y: r * Math.sin(theta) };
  });
}

/**
 * Speed at the nearest point over the speed of a circular orbit there.
 * The square root of 2, reached at e = 1, is escape speed.
 */
export function nearestSpeedRatio(e: number): number {
  return Math.sqrt(1 + e);
}

/** Sunlight at distance r over sunlight at the mean distance a. */
export function relativeSunlight(r: number, a: number): number {
  return (a / r) ** 2;
}

/** Speed at distance r over the speed of a circular orbit of radius a (vis-viva). */
export function relativeSpeed(r: number, a: number): number {
  return Math.sqrt((2 * a) / r - 1);
}

/** Greatest over least sunlight in one orbit. */
export function sunlightContrast(e: number): number {
  return ((1 + e) / (1 - e)) ** 2;
}

/** Greatest over least speed in one orbit. */
export function speedContrast(e: number): number {
  return (1 + e) / (1 - e);
}

/** Sunlight averaged over the time of one orbit, over that of a circle of radius a. */
export function meanSunlight(e: number): number {
  return 1 / Math.sqrt(1 - e * e);
}
