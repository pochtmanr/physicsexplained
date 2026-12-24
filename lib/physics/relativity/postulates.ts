/**
 * Einstein's two postulates (Ann. Phys. 17 (1905) 891), and the two older pictures of light that each keep only one of them.
 *
 * Postulate 1, the principle of relativity: the laws of physics are the same in every inertial frame.
 * Postulate 2, as Einstein stated it: light in empty space moves with a definite speed c that does not depend on the motion of
 * the body that emits it. That every inertial observer measures the same c is not in the second postulate alone; it follows
 * from the two together.
 *
 * Speeds of light returned by `measuredLightSpeed` are in units of c.
 */

import { SPEED_OF_LIGHT } from "@/lib/physics/constants";

/**
 * What an observer who moves at v along a light beam would measure if light had speed c in one frame and velocities simply
 * subtracted (Galileo's rule): c − v. Not limited to |v| < c, because Galileo's rule has no speed limit.
 */
export function galileanCAdd(c: number, v: number): number {
  return c - v;
}

/** What the two postulates together say that observer measures: c, whatever v is. Throws for |v| ≥ c, where no inertial observer exists. */
export function einsteinCAdd(c: number, v: number): number {
  if (Math.abs(v) >= c) {
    throw new RangeError(`no inertial observer can have |v| >= c (got v=${v}, c=${c})`);
  }
  return c;
}

export interface PostulateComparisonSample {
  /** β = v/c of the observer. */
  beta: number;
  /** Galileo's rule, c − βc, in the units of the input c. */
  galilean: number;
  /** Relativity: c, or NaN where |β| ≥ 1. */
  einstein: number;
}

/** Both predictions for an observer moving at each β. */
export function compareAtVariousV(c: number = SPEED_OF_LIGHT, betas: readonly number[]): PostulateComparisonSample[] {
  return betas.map((beta) => ({
    beta,
    galilean: galileanCAdd(c, beta * c),
    einstein: Math.abs(beta) >= 1 ? Number.NaN : einsteinCAdd(c, beta * c),
  }));
}

/** Whether Galileo's rule and relativity give an observer at β the same speed of light: only at β = 0. */
export function postulatesAgreeAt(beta: number, tol: number = 1e-12): boolean {
  if (Math.abs(beta) >= 1) return false;
  return Math.abs(galileanCAdd(1, beta) - einsteinCAdd(1, beta)) < tol;
}

/**
 * - `aether`: light has speed c in the frame of a medium; velocities add by Galileo's rule. Keeps postulate 2, drops 1.
 * - `emission`: light leaves its source at c relative to the source (Ritz, 1908); Galileo's rule. Keeps postulate 1, drops 2.
 * - `einstein`: both postulates.
 */
export type LightTheory = "aether" | "emission" | "einstein";

/** Who moves. The other one is at rest, and so is the aether. */
export type Mover = "observer" | "source";

/**
 * Speed of light that the observer measures, in units of c, for light that travels from the source toward the observer.
 * β > 0 means: an observer moving away from the source, along the light; or a source moving toward the observer.
 */
export function measuredLightSpeed(theory: LightTheory, mover: Mover, beta: number): number {
  if (theory === "einstein") return einsteinCAdd(1, beta);
  if (mover === "observer") return galileanCAdd(1, beta);
  return theory === "emission" ? 1 + beta : 1;
}

/**
 * Alväger, Farley, Kjellman and Wallin, Phys. Lett. 12 (1964) 260: gamma rays above 6 GeV from neutral pions in flight at CERN,
 * timed over a known distance.
 */
export const PION_TEST = {
  /** Least speed of the source, v/c. */
  sourceBeta: 0.99975,
  /** Measured speed of the gamma rays and its error, m/s. */
  speed: 2.9977e8,
  sigma: 0.0004e8,
  /** Distance between the two detector positions, m. */
  baseline: 31.45,
  /** Fitted k in c′ = c + kv, and its error. */
  k: -3e-5,
  kSigma: 13e-5,
} as const;
