/**
 * A point charge beside a metal ball, solved exactly with image charges, and
 * the potential along the line through a charge and its images.
 *
 * SI units throughout. `Q` is the outside charge at distance `a` from the
 * centre of a ball of radius `R`, and `net` the total charge on the ball.
 */
import { K_COULOMB } from "./constants";
import { imageChargeForPlane, imageChargeForSphere } from "./method-of-images";

/** Total charge that a grounded ball draws from the ground: −QR/a. */
export function groundedBallCharge(Q: number, a: number, R: number): number {
  return imageChargeForSphere(Q, a, R).q;
}

/** Potential of an insulated ball, zero far away: its own charge and the outside charge both count from the centre. */
export function ballPotential(net: number, Q: number, a: number, R: number): number {
  return K_COULOMB * (net / R + Q / a);
}

/** Surface charge density at angle `theta` from the direction of the outside charge, C/m². */
export function ballSurfaceCharge(theta: number, net: number, Q: number, a: number, R: number): number {
  const s = R / a;
  const drawn = (-Q * s * (1 - s * s)) / (1 + s * s - 2 * s * Math.cos(theta)) ** 1.5;
  return (drawn + net - groundedBallCharge(Q, a, R)) / (4 * Math.PI * R * R);
}

/**
 * Force on the outside charge along the line of centres, N: negative is a
 * pull towards the ball. The ball acts as the image at R²/a and the rest of
 * its charge at the centre.
 */
export function forceBetweenChargeAndBall(net: number, Q: number, a: number, R: number): number {
  const image = imageChargeForSphere(Q, a, R);
  return K_COULOMB * Q * (image.q / (a - image.distance) ** 2 + (net - image.q) / (a * a));
}

// ---- Charging by induction, step by step ----

/** The five stages: ball alone, rod near, finger on, finger off, rod gone. */
export type InductionStage = 0 | 1 | 2 | 3 | 4;
/** `right`: the finger leaves before the rod. `wrong`: the rod leaves while the finger still touches. */
export type InductionOrder = "right" | "wrong";

export interface InductionState {
  rodNear: boolean;
  touched: boolean;
  /** Total charge on the ball, C. */
  net: number;
}

export function inductionState(stage: InductionStage, order: InductionOrder, Q: number, a: number, R: number): InductionState {
  const drawn = groundedBallCharge(Q, a, R);
  if (stage === 0) return { rodNear: false, touched: false, net: 0 };
  if (stage === 1) return { rodNear: true, touched: false, net: 0 };
  if (stage === 2) return { rodNear: true, touched: true, net: drawn };
  if (order === "wrong") return { rodNear: false, touched: stage === 3, net: 0 };
  return { rodNear: stage === 3, touched: false, net: drawn };
}

// ---- Potential along the axis, for the picture of an image charge ----

export type ImageConductor = "plane" | "groundedBall" | "insulatedBall";

export interface AxisImage {
  /** Charge, C, and place on the axis, m, measured from the surface: positive outside, negative inside the metal. */
  q: number;
  x: number;
}

/**
 * The image charges for a charge `q` at distance `d` in front of the surface.
 * For a ball the surface point nearest to the charge is at 0 and the centre at −R.
 */
export function axisImages(kind: ImageConductor, q: number, d: number, R: number): AxisImage[] {
  if (kind === "plane") {
    const image = imageChargeForPlane(q, d);
    return [{ q: image.q, x: image.y }];
  }
  const image = imageChargeForSphere(q, d + R, R);
  const first = { q: image.q, x: image.distance - R };
  return kind === "groundedBall" ? [first] : [first, { q: -image.q, x: -R }];
}

/** Potential on the axis from the charge and its images, V. This is the calculation, valid only outside the metal. */
export function imagePotential(x: number, q: number, d: number, images: readonly AxisImage[]): number {
  return K_COULOMB * (q / Math.abs(x - d) + images.reduce((sum, i) => sum + i.q / Math.abs(x - i.x), 0));
}

/** Potential of the real conductor, V: zero if it is grounded, kq/(d + R) for a neutral, insulated ball. */
export function conductorPotential(kind: ImageConductor, q: number, d: number, R: number): number {
  return kind === "insulatedBall" ? (K_COULOMB * q) / (d + R) : 0;
}

/** Force of the conductor on the real charge, N: negative is a pull. The images do the work of the real surface charge. */
export function forceFromImages(q: number, d: number, images: readonly AxisImage[]): number {
  return images.reduce((sum, i) => sum + (K_COULOMB * q * i.q) / (d - i.x) ** 2, 0);
}
