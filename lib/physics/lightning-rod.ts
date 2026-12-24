/**
 * Two idealised pictures of a lightning rod.
 *
 * Rolling sphere: the leader of a flash can jump to anything within the
 * striking distance R, so what a sphere of radius R cannot touch when it
 * rolls over the ground and the rod counts as protected.
 *
 * Tip field: a grounded slender rod is taken as the upper half of a prolate
 * spheroid on flat ground in an upward or downward uniform field, for which
 * the field along the axis is known exactly. No charge in the air is counted.
 *
 * SI units: m, V/m.
 */

/** Radii used in the European standard for protection levels I to IV, m. */
export const SPHERE_RADII = [20, 30, 45, 60] as const;

/**
 * Horizontal distance from a rod of height `h` that is protected at height
 * `y` above flat ground, for a sphere of radius `R`. A rod taller than R
 * protects no more than one of height R.
 */
export function protectedDistance(h: number, R: number, y = 0): number {
  if (y >= h) return 0;
  const reach = (height: number) => (height >= R ? R : Math.sqrt(2 * R * height - height * height));
  return Math.max(0, reach(h) - reach(y));
}

/** Distance from the rod to the point where a sphere that leans on the rod stands on the ground. */
export function sphereContact(h: number, R: number): number {
  return protectedDistance(h, R);
}

/** A grounded rod of `height` whose tip has the radius of curvature `tip`. */
export interface Rod {
  height: number;
  tip: number;
}

/** arcoth(z/f) − f/z, stable for z much larger than f. */
function g(z: number, f: number): number {
  const s = f / z;
  return s < 1e-3 ? (s * s * s) / 3 : Math.atanh(s) - s;
}

/** Field a distance `ahead` above the tip, as a multiple of the field far from the rod. */
export function fieldAheadOfTip({ height: a, tip }: Rod, ahead: number): number {
  // Tip radius of a spheroid with half-axes a and b is b²/a
  const b2 = tip * a;
  const f = Math.sqrt(a * a - b2);
  const z = a + ahead;
  const D = g(a, f);
  // z² − f², written so that nothing is lost close to a sharp tip
  const beyond = b2 + ahead * (2 * a + ahead);
  return 1 - g(z, f) / D + (z / D) * (f / beyond - f / (z * z));
}

/** How far ahead of the tip the field exceeds `limit`, m; 0 if it does not even at the tip. */
export function reachOfField(rod: Rod, stormField: number, limit: number): number {
  if (stormField * fieldAheadOfTip(rod, 0) <= limit) return 0;
  let lo = 0;
  let hi = 1;
  while (stormField * fieldAheadOfTip(rod, hi) > limit) hi *= 2;
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    if (stormField * fieldAheadOfTip(rod, mid) > limit) lo = mid;
    else hi = mid;
  }
  return lo;
}

/** Distance ahead at which two rods give the same field: beyond it the blunter one is stronger. */
export function crossingDistance(sharp: Rod, blunt: Rod): number {
  let lo = 0;
  let hi = sharp.height;
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    if (fieldAheadOfTip(sharp, mid) > fieldAheadOfTip(blunt, mid)) lo = mid;
    else hi = mid;
  }
  return lo;
}
