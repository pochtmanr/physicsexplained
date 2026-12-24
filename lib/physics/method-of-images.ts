import { EPSILON_0, K_COULOMB } from "./constants";

/**
 * Method of images: outside a conductor held at V = 0, the field of a charge
 * and of the charge it induces is the field of the charge and one fictitious
 * "image" charge placed where the metal is. The potential then has the right
 * value on the surface, and by uniqueness it is the right one everywhere
 * outside. Inside the metal the image describes nothing.
 *
 * William Thomson (Lord Kelvin) had the image of a point in a sphere by March
 * 1845 (diary, Paris) and described the method to Liouville in a letter of
 * 8 October 1845 (J. Math. Pures Appl. 10, 364); his fuller papers are of
 * 1848–1850. Forces are signed: negative is attraction, toward the conductor.
 */

// ── Grounded plane ──────────────────────────────────────────────────────────

/** Image of a charge `q` at height `d` above a grounded plane at y = 0: −q at the mirror point. */
export function imageChargeForPlane(
  q: number,
  d: number,
): { q: number; x: number; y: number } {
  return { q: -q, x: 0, y: -d };
}

/**
 * Force on a charge `q` at height `d` above a grounded plane, N. The image is
 * 2d away, so F = −k·q²/(2d)²; negative, toward the plane.
 */
export function forceOnRealCharge(q: number, d: number): number {
  const separation = 2 * d;
  return -(K_COULOMB * q * q) / (separation * separation);
}

/**
 * Field just above the grounded plane at distance `x` from the foot of the
 * charge, along the outward normal, N/C: the real charge and its image give
 * equal normal parts and opposite parts along the plane.
 */
export function fieldAtPlane(q: number, d: number, x: number): number {
  return (-2 * K_COULOMB * q * d) / Math.pow(x * x + d * d, 1.5);
}

/** Induced surface charge density at distance `x` from the foot of the charge, C/m²: σ = ε₀E. */
export function inducedSigmaPlane(q: number, d: number, x: number): number {
  return EPSILON_0 * fieldAtPlane(q, d, x);
}

/** Induced charge within a disc of radius `w` centred under the charge, C. Tends to −q. */
export function inducedChargeInDisc(q: number, d: number, w: number): number {
  return -q * (1 - d / Math.hypot(w, d));
}

/**
 * Work to pull a charge from height `d` to height `z` above a grounded plane,
 * J: ∫ k·q²/(4z²) dz. With `z` left out, all the way: k·q²/(4d).
 */
export function workFromPlane(q: number, d: number, z = Infinity): number {
  return ((K_COULOMB * q * q) / 4) * (1 / d - 1 / z);
}

/** Size of the force between q and a real −q held at −d, when q is at height `z`, N. */
export function forceFromFixedPartner(q: number, d: number, z: number): number {
  return (K_COULOMB * q * q) / ((z + d) * (z + d));
}

/**
 * Work to pull q from height `d` to `z` away from a real −q that stays at −d,
 * J. With `z` left out: k·q²/(2d), twice the work against a plane.
 */
export function workFromFixedPartner(q: number, d: number, z = Infinity): number {
  return K_COULOMB * q * q * (1 / (2 * d) - 1 / (z + d));
}

// ── Sphere ──────────────────────────────────────────────────────────────────

/**
 * Image of a charge `q` at distance `a` from the centre of a grounded sphere
 * of radius `R` (a > R): −qR/a at distance R²/a from the centre, the inverse
 * point. Both follow from V = 0 at the two ends of the diameter through q.
 */
export function imageChargeForSphere(
  q: number,
  a: number,
  R: number,
): { q: number; distance: number } {
  return { q: (-q * R) / a, distance: (R * R) / a };
}

/** Force on `q` at distance `a` from the centre of a grounded sphere, N; negative, toward the sphere. */
export function forceFromGroundedSphere(q: number, a: number, R: number): number {
  const image = imageChargeForSphere(q, a, R);
  return (K_COULOMB * q * image.q) / Math.pow(a - image.distance, 2);
}

/**
 * The second image, at the centre, of a sphere that is not grounded and
 * carries the net charge `Q`: Q + qR/a, so that the images add up to Q.
 */
export function centreImageForSphere(q: number, a: number, R: number, Q = 0): number {
  return Q - imageChargeForSphere(q, a, R).q;
}

/** Force on `q` from an insulated sphere of net charge `Q` (0 for a neutral one), N; negative is attraction. */
export function forceFromInsulatedSphere(q: number, a: number, R: number, Q = 0): number {
  return forceFromGroundedSphere(q, a, R) + (K_COULOMB * q * centreImageForSphere(q, a, R, Q)) / (a * a);
}

/**
 * Field just outside the sphere along the outward normal, N/C, at angle
 * `theta` from the direction of `q`. `centre` is the charge at the centre
 * (0 for a grounded sphere). σ is ε₀ times this.
 */
export function fieldAtSphere(q: number, a: number, R: number, theta: number, centre = 0): number {
  const s = Math.sqrt(a * a + R * R - 2 * a * R * Math.cos(theta));
  return (-K_COULOMB * q * (a * a - R * R)) / (R * s * s * s) + (K_COULOMB * centre) / (R * R);
}

/**
 * Angles from the direction of `q` at which `n` field lines leave the far side
 * of an insulated neutral sphere, each carrying the same share of the flux.
 */
export function leavingLineAngles(a: number, R: number, n: number): number[] {
  const centre = centreImageForSphere(1, a, R);
  const steps = 720;
  const h = Math.PI / steps;
  const cumulative = [0];
  for (let i = 0; i < steps; i++) {
    const theta = (i + 0.5) * h;
    cumulative.push(cumulative[i] + Math.max(0, fieldAtSphere(1, a, R, theta, centre)) * Math.sin(theta) * h);
  }
  const total = cumulative[steps];
  return Array.from({ length: n }, (_, k) => {
    const target = ((k + 0.5) / n) * total;
    const i = cumulative.findIndex((c) => c >= target);
    return (i - (cumulative[i] - target) / (cumulative[i] - cumulative[i - 1] || 1)) * h;
  });
}
