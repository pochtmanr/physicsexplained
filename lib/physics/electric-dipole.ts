import { K_COULOMB } from "./constants";

/**
 * Two point charges +q and −q a distance d apart, in vacuum.
 * The moment p = q·d points from the negative charge to the positive one.
 */

/** Size of the dipole moment, C·m. */
export function dipoleMoment(q: number, d: number): number {
  return Math.abs(q) * d;
}

/**
 * Exact field on the axis at distance r from the centre (r > d/2), N/C.
 * It points along p:  k·q·[1/(r − d/2)² − 1/(r + d/2)²].
 */
export function dipoleAxisField(q: number, d: number, r: number, k: number = K_COULOMB): number {
  return k * Math.abs(q) * (1 / (r - d / 2) ** 2 - 1 / (r + d / 2) ** 2);
}

/**
 * Exact field at distance r from the centre on the perpendicular bisector, N/C.
 * It points against p:  k·q·d / (r² + d²/4)^(3/2).
 */
export function dipoleBisectorField(q: number, d: number, r: number, k: number = K_COULOMB): number {
  return (k * Math.abs(q) * d) / Math.pow(r * r + (d * d) / 4, 1.5);
}

/** The limits of the two fields for r ≫ d: 2kp/r³ on the axis, kp/r³ on the bisector. */
export function dipoleFarField(p: number, r: number, k: number = K_COULOMB): { axis: number; bisector: number } {
  const bisector = (k * p) / r ** 3;
  return { axis: 2 * bisector, bisector };
}

/** Size of the torque on a dipole at angle θ (rad) to a uniform field E, N·m: p·E·sin θ. */
export function electricDipoleTorque(p: number, E: number, theta: number): number {
  return p * E * Math.sin(theta);
}
