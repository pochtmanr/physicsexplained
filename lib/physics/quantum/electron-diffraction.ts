/**
 * Electrons scattered by crystals (QM § 05 · FIG.07).
 *
 * Two geometries are kept apart on purpose:
 *  - Davisson and Germer: beam straight down on the face, `phi` measured
 *    between the incoming beam's reverse direction and the detector. Rows of
 *    surface atoms D apart give a peak where D sin φ = nλ.
 *  - Bragg: `theta` is the glancing angle between the beam and the planes,
 *    2d sin θ = nλ. For the 54 V peak φ = 50°, so θ = 90° − φ/2 = 65°.
 *
 * Lengths in metres, angles in radians.
 */
import { electronWavelength } from "./matter-waves";

/** Row spacing on the nickel (111) face used by Davisson and Germer, 2.15 Å. */
export const NICKEL_ROW_SPACING = 2.15e-10;
/**
 * Effective plane spacing in the textbook Bragg reading of the 50° peak, 0.91 Å.
 * It is the row spacing seen along the reflecting direction, D sin 25°, so it
 * restates the row condition and is not independent evidence.
 */
export const NICKEL_PLANE_SPACING = 0.91e-10;
/** Cubic cell edges of the face-centred metals used for foils. */
export const FCC_CELL = { gold: 4.078e-10, aluminium: 4.05e-10 } as const;
export type FoilMetal = keyof typeof FCC_CELL;

/** Peak direction φ for rows D apart, or null when nλ > D (no such peak). */
export function rowPeakAngle(lambda: number, spacing = NICKEL_ROW_SPACING, order = 1): number | null {
  const s = (order * lambda) / spacing;
  return s > 1 ? null : Math.asin(s);
}

/** Glancing angle θ with 2d sin θ = nλ, or null when nλ > 2d. */
export function braggAngle(lambda: number, d: number, order = 1): number | null {
  const s = (order * lambda) / (2 * d);
  return s > 1 ? null : Math.asin(s);
}

/** Extra distance travelled by the wave reflected one plane deeper: 2d sin θ. */
export function braggPathDifference(d: number, theta: number): number {
  return 2 * d * Math.sin(theta);
}

/** Intensity reflected by N equal planes, 1 when all are in step. */
export function planesIntensity(d: number, theta: number, lambda: number, planes: number): number {
  const half = (Math.PI * braggPathDifference(d, theta)) / lambda;
  const s = Math.sin(half);
  if (Math.abs(s) < 1e-9) return 1;
  return (Math.sin(planes * half) / (planes * s)) ** 2;
}

/**
 * Schematic strength of the 54 V spur, 0 to 1: strongest at 54 V and gone some
 * 15 V either side, as Davisson and Germer recorded. A shape, not a theory:
 * only the ANGLE of the peak is computed from λ = h/p.
 */
export function spurStrength(volts: number): number {
  return Math.exp(-(((volts - 54) / 8) ** 2));
}

/** Schematic detector current against φ: smooth background plus the spur. */
export function detectorCurrent(phi: number, volts: number): number {
  const background = 0.55 * Math.cos(phi) ** 2;
  const peak = rowPeakAngle(electronWavelength(volts));
  if (peak === null) return background;
  const width = (6 * Math.PI) / 180;
  return background + 0.6 * spurStrength(volts) * Math.exp(-(((phi - peak) / width) ** 2));
}

// ---- Rings from a foil of many small crystals ----

/** Reflections a face-centred cubic crystal allows (h, k, l all odd or all even). */
export const FCC_REFLECTIONS = [
  [1, 1, 1],
  [2, 0, 0],
  [2, 2, 0],
  [3, 1, 1],
  [2, 2, 2],
] as const;

export function cubicPlaneSpacing(cell: number, [h, k, l]: readonly [number, number, number]): number {
  return cell / Math.hypot(h, k, l);
}

/** Ring radius on a plate at distance L: L tan 2θ, or null without a reflection. */
export function ringRadius(lambda: number, d: number, distance: number): number | null {
  const theta = braggAngle(lambda, d);
  return theta === null || theta >= Math.PI / 4 ? null : distance * Math.tan(2 * theta);
}
