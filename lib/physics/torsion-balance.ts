/**
 * Coulomb's torsion balance (first memoir, 1785) and two corrections to the
 * plain inverse-square law that the essay uses.
 *
 * Source: C.-A. Coulomb, "Premier mémoire sur l'électricité et le magnétisme",
 * reprinted in Collection de mémoires relatifs à la physique, vol. I (1884),
 * pp. 107–115, with the editors' conversions to metric units.
 *
 * Angles are in degrees, as Coulomb read them; lengths in m, forces in N.
 */

import { K_COULOMB } from "./constants";
import { coulombMagnitude } from "./coulomb";

const RAD = Math.PI / 180;

/** From the wire to the centre of the moving ball: 4 pouces, m. */
export const BALANCE_ARM = 0.1083;
/** Radius of the glass cylinder that carries the scale: 6 pouces, m. */
export const BALANCE_GLASS_RADIUS = 0.1624;
/** Force at the ball that twists the wire by 360°: the weight of 0.153 mg, N. */
export const FORCE_PER_TURN = 0.153e-6 * 9.80665;

export interface TorsionTrial {
  /** How far the micrometer was turned to push the balls together, degrees. */
  micrometer: number;
  /** Angle read between the balls, degrees. */
  angle: number;
}

/** Coulomb's three published readings. */
export const COULOMB_TRIALS: readonly TorsionTrial[] = [
  { micrometer: 0, angle: 36 },
  { micrometer: 126, angle: 18 },
  { micrometer: 567, angle: 8.5 },
];

/** Total twist of the wire, degrees: both of its ends have turned. */
export function totalTwist({ micrometer, angle }: TorsionTrial): number {
  return micrometer + angle;
}

/** Straight-line distance between the balls (the chord), m. */
export function ballDistance(angle: number): number {
  return 2 * BALANCE_ARM * Math.sin((angle * RAD) / 2);
}

/** Repulsion that holds the wire at this twist. Its lever arm is L·cos(θ/2). */
export function forceFromTwist(twist: number, angle: number): number {
  return (FORCE_PER_TURN * twist) / 360 / Math.cos((angle * RAD) / 2);
}

/** Equal charge on each ball, C, that gives a total twist at an angle. */
export function chargeFromReading(twist: number, angle: number): number {
  return ballDistance(angle) * Math.sqrt(forceFromTwist(twist, angle) / K_COULOMB);
}

/** Charge on each ball fixed by Coulomb's first reading, C (about 0.28 nC). */
export const TRIAL_CHARGE = chargeFromReading(36, 36);

/** Total twist that balances an inverse-square repulsion at an angle, degrees. */
export function twistAtAngle(angle: number, charge = TRIAL_CHARGE): number {
  const force = coulombMagnitude(charge, charge, ballDistance(angle));
  return (force * Math.cos((angle * RAD) / 2) * 360) / FORCE_PER_TURN;
}

/** The same with the angle itself taken as the distance: 36° × (36°/θ)². */
export function twistIfAngleWereDistance(angle: number): number {
  return 36 * (36 / angle) ** 2;
}

/** Angle at which the balls rest for a micrometer setting, degrees. */
export function restingAngle(micrometer: number, charge = TRIAL_CHARGE): number {
  // θ + M rises with θ and the repulsion falls, so there is one crossing.
  let lo = 0.5;
  let hi = 179;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (twistAtAngle(mid, charge) > mid + micrometer) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/** Exponent n in F ∝ 1/dⁿ that two readings give, chord and lever arm included. */
export function exponentFromTrials(a: TorsionTrial, b: TorsionTrial): number {
  const force = forceFromTwist(totalTwist(b), b.angle) / forceFromTwist(totalTwist(a), a.angle);
  return Math.log(force) / Math.log(ballDistance(a.angle) / ballDistance(b.angle));
}

/**
 * Force between two equal conducting balls with equal like charges, divided by
 * the point-charge value: 1 − 4(a/r)³, the leading correction (radius a,
 * distance r between centres).
 */
export function equalBallsFactor(radius: number, distance: number): number {
  return 1 - 4 * (radius / distance) ** 3;
}

/**
 * Cavendish's null test. If the force fell as 1/r^(2+δ), a globe of radius
 * `inner` joined by a wire to a charged shell of radius `outer` would take
 * this share of the shell's charge, per unit δ (δ small).
 */
export function innerGlobeSharePerExponentError(inner: number, outer: number): number {
  const n = outer / inner;
  const potential = 0.5 * (n * Math.log((n + 1) / (n - 1)) - Math.log((4 * n * n) / (n * n - 1)));
  return potential / (n - 1);
}
