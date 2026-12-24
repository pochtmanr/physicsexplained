/**
 * Maths for the dictionary figures on electric charge, the elementary charge,
 * the coulomb, the torsion balance and superposition. SI units, no state.
 */
import { ELECTRON_MASS, ELEMENTARY_CHARGE, G_SI, K_COULOMB, g_SI } from "./constants";
import { MILLIKAN_DROP, MILLIKAN_RISES, chargeFromSpeeds, dropSpeed, dropWeight } from "./fluid-drag";
import { gaussianPulse } from "./waves";

// ── Charge that moves from one body to another ─────────────────────────────

/** Seconds of rubbing (or before the balls touch), and the length of the whole run. */
export const SHARE_AT = 3;
export const TRANSFER_RUN = 8;

/** Glass rubbed with silk: electrons cross to the silk, so the rod ends at +q and the silk at −q. */
export function rubbedCharges(q: number, t: number): readonly [number, number] {
  const s = Math.min(1, Math.max(0, t / SHARE_AT));
  return [q * s, -q * s];
}

/** Two equal metal balls that touch at `SHARE_AT`: each ends with half of the total. */
export function sharedCharges(q1: number, q2: number, t: number): readonly [number, number] {
  const mean = (q1 + q2) / 2;
  return t < SHARE_AT ? [q1, q2] : [mean, mean];
}

/** How many elementary charges make up a charge q (C). */
export const chargesIn = (q: number): number => Math.abs(q) / ELEMENTARY_CHARGE;

/** Mass of the electrons that carry a charge of size q (kg). */
export const electronMassOf = (q: number): number => chargesIn(q) * ELECTRON_MASS;

// ── How large a charge is ──────────────────────────────────────────────────

/** Force between two equal point charges q one metre apart (N). */
export const forceAtOneMetre = (q: number): number => K_COULOMB * q * q;

/** The charge for which that force is f (C). */
export const chargeForForce = (f: number): number => Math.sqrt(f / K_COULOMB);

// ── Charging a battery: constant current, then a tail ──────────────────────

/** Share of the capacity that goes in at the full current. */
export const FULL_CURRENT_SHARE = 0.8;
/** The charger stops when the current has fallen to this share of the start. */
export const CUTOFF_SHARE = 0.05;

export interface ChargingRun {
  /** End of the constant part, s. */
  bend: number;
  /** Time constant of the tail, s. */
  tau: number;
  /** When the charger stops, s. */
  end: number;
}

/** Times of a run for a capacity (C) and a starting current (A). */
export function chargingRun(capacity: number, current: number): ChargingRun {
  const bend = (FULL_CURRENT_SHARE * capacity) / current;
  const tau = ((1 - FULL_CURRENT_SHARE) * capacity) / current;
  return { bend, tau, end: bend + tau * Math.log(1 / CUTOFF_SHARE) };
}

/** Current at time t (A). */
export function chargingCurrent(run: ChargingRun, current: number, t: number): number {
  if (t < 0 || t > run.end) return 0;
  return t <= run.bend ? current : current * Math.exp(-(t - run.bend) / run.tau);
}

/** Charge that has flowed by time t (C): the area under the current. */
export function chargeDelivered(run: ChargingRun, current: number, t: number): number {
  const at = Math.min(run.end, Math.max(0, t));
  if (at <= run.bend) return current * at;
  return current * run.bend + current * run.tau * (1 - Math.exp(-(at - run.bend) / run.tau));
}

// ── Finding the unit of charge in Millikan's drop No. 6 ────────────────────

const FALL = dropSpeed(dropWeight);

/** The charges measured on that one drop, from its printed times of rise (C). */
export const DROP_CHARGES: readonly number[] = MILLIKAN_RISES.map(([, inverse]) =>
  chargeFromSpeeds(FALL, inverse * MILLIKAN_DROP.fallDistance),
);

/**
 * How badly a trial unit u fits the charges: the typical distance to the
 * nearest whole multiple, as a share of what charges of any size would give.
 * 0 is a perfect fit, 1 no fit at all.
 */
export function unitMisfit(u: number, charges: readonly number[] = DROP_CHARGES): number {
  const mean = charges.reduce((sum, q) => sum + (q / u - Math.round(q / u)) ** 2, 0) / charges.length;
  return Math.sqrt(12 * mean);
}

// ── Cavendish's balance, 1798 ──────────────────────────────────────────────

const GRAIN = 6.479891e-5;
const INCH = 0.0254;

/** From the paper: weights of 2,439,000 grains, 8.85 in from the balls; balls 73.3 in apart. */
export const CAVENDISH = {
  weight: 2439000 * GRAIN,
  /** A lead ball two inches across, kg. */
  ball: 0.73,
  distance: 8.85 * INCH,
  halfArm: 36.65 * INCH,
  /** One division of his ivory scale, m. */
  division: INCH / 20,
} as const;

/** Pull of one weight of mass M on the ball next to it (N). */
export const cavendishPull = (M: number): number => (G_SI * M * CAVENDISH.ball) / CAVENDISH.distance ** 2;

/**
 * Stiffness of the wire (N·m per radian) from the time of one swing, end to
 * end. The balls alone count for the inertia; the light rod is left out.
 */
export function wireStiffness(swing: number): number {
  const inertia = 2 * CAVENDISH.ball * CAVENDISH.halfArm ** 2;
  return inertia * (Math.PI / swing) ** 2;
}

/** How far each ball moves to its new resting place when the weights come near (m). */
export function cavendishShift(M: number, swing: number): number {
  const torque = 2 * cavendishPull(M) * CAVENDISH.halfArm;
  return (torque / wireStiffness(swing)) * CAVENDISH.halfArm;
}

/** Each swing is this much shorter than the one before; chosen for the picture. */
export const SWING_RATIO = 0.8;

/** Place of a ball at time t after the weights come near, for a resting place `shift`. */
export function ballPlace(shift: number, swing: number, t: number): number {
  if (t <= 0) return 0;
  return shift * (1 - SWING_RATIO ** (t / swing) * Math.cos((Math.PI * t) / swing));
}

/** Weight of the ball divided by the pull on it. */
export const pullsInWeight = (M: number): number => (CAVENDISH.ball * g_SI) / cavendishPull(M);

/** Mean density of the Earth from G, and G from the density (R in m). */
export const densityFromG = (G: number, R: number): number => (3 * g_SI) / (4 * Math.PI * G * R);

// ── Two pulses that meet ───────────────────────────────────────────────────

/** Half-length of string shown, starting distance, width (m) and speed (m/s). */
export const PULSES = { half: 5, start: 3, width: 0.7, speed: 1 } as const;
export const PULSE_RUN = (2 * PULSES.start) / PULSES.speed;

/** Heights of the two pulses at x and time t: the first moves to +x, the second to −x. */
export function pulsePair(h1: number, h2: number, x: number, t: number): readonly [number, number] {
  const { start, speed, width } = PULSES;
  return [gaussianPulse(x, t, -start, speed, width, h1), gaussianPulse(x, t, start, -speed, width, h2)];
}
