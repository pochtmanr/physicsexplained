/**
 * Relativity of simultaneity (RT §01.5).
 *
 * Closed-form helpers for the time part of a Lorentz boost. The term β·Δx/c
 * mixes position into time, so two events at different places that share a
 * time in one frame do not share it in another.
 *
 * Conventions match `lib/physics/relativity/types.ts`: the primed frame moves
 * at +β along x and the origins meet at t = t′ = 0.
 */

import { SPEED_OF_LIGHT } from "@/lib/physics/constants";
import { gamma } from "./types";

/**
 * Time difference t1' − t2' between two events, measured in a frame moving
 * along +x with velocity βc relative to the lab.
 *
 *   t' = γ (t − β x / c)
 *   ⇒ t1' − t2' = γ ( (t1 − t2) − β (x1 − x2) / c )
 *
 * Inputs in SI: t in seconds, x in meters. Output: seconds.
 *
 * Sign convention: for events simultaneous in lab (t1 = t2) and x1 < x2,
 * the boosted observer sees t1' − t2' = +γ β (x2 − x1)/c > 0 when β > 0,
 * i.e. the event at smaller x (the rear one, for an observer moving along +x)
 * is later in the boosted frame, and the front event is earlier.
 */
export function tPrimeDifference(
  t1: number,
  x1: number,
  t2: number,
  x2: number,
  beta: number,
): number {
  const c = SPEED_OF_LIGHT;
  const g = gamma(beta);
  return g * ((t1 - t2) - (beta / c) * (x1 - x2));
}

/**
 * Convenience: full t' for one event under the same boost. Same algebra,
 * used to label simultaneity slices.
 */
export function tPrime(t: number, x: number, beta: number): number {
  const c = SPEED_OF_LIGHT;
  const g = gamma(beta);
  return g * (t - (beta * x) / c);
}

/**
 * Convenience: full x' for one event under the same boost.
 *
 *   x' = γ (x − β c t)
 */
export function xPrime(t: number, x: number, beta: number): number {
  const c = SPEED_OF_LIGHT;
  const g = gamma(beta);
  return g * (x - beta * c * t);
}

/**
 * Sign of t1' − t2'. -1 / 0 / +1.
 *
 * Returns 0 only when the floating-point result is exactly within `tol` of
 * zero (default 1e-15 s) — useful for asserting "simultaneous in this frame"
 * in the train-and-platform thought experiment.
 */
export function ordering(
  t1: number,
  x1: number,
  t2: number,
  x2: number,
  beta: number,
  tol: number = 1e-15,
): -1 | 0 | 1 {
  const dt = tPrimeDifference(t1, x1, t2, x2, beta);
  if (Math.abs(dt) <= tol) return 0;
  return dt > 0 ? 1 : -1;
}

/**
 * How far apart the readings of two clocks that are synchronised in their own
 * rest frame, a rest distance `restSeparation` apart, are when they are
 * compared at one time in a frame that sees them move at β along the line that
 * joins them: βL₀/c. The rear clock is ahead by this amount. No factor γ.
 */
export function restClockOffset(beta: number, restSeparation: number): number {
  return (beta * restSeparation) / SPEED_OF_LIGHT;
}

/**
 * The β of the frame in which two events (Δt, Δx) are simultaneous: cΔt/Δx.
 * Null when no frame slower than light makes them simultaneous, that is when
 * a light signal could travel from one to the other. The same event twice
 * is simultaneous in every frame; 0 is returned.
 */
export function betaOfSimultaneity(dt: number, dx: number): number | null {
  if (dt === 0) return 0;
  if (dx === 0) return null;
  const beta = (SPEED_OF_LIGHT * dt) / dx;
  return Math.abs(beta) < 1 ? beta : null;
}

/** True when some frame puts the two events in the opposite order: c|Δt| < |Δx|. */
export function orderCanFlip(dt: number, dx: number): boolean {
  return SPEED_OF_LIGHT * Math.abs(dt) < Math.abs(dx);
}
