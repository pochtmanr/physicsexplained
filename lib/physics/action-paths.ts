/**
 * The action S = ∫(T − V) dt of whole families of trial paths, in closed form,
 * for the two figures of the dictionary article "action".
 *
 * A trial path is the real one plus a wave that vanishes at both ends,
 *   ε · sin(nπt/T),   n = 1 (one bend) or 2 (two bends).
 * For gravity and for a spring the action is quadratic in the path, and the
 * real path obeys Newton's law, so the change of S is exactly ∝ ε².
 */

import { g_SI } from "./constants";

/** Planck's constant, J·s (exact since 2019). */
export const PLANCK_H = 6.62607015e-34;

export type Bends = 1 | 2;

// ---- A ball thrown straight up and caught at the same height ----

export interface Throw {
  /** Mass, kg. */
  m: number;
  /** Time in the air, s. */
  T: number;
  g?: number;
}

/** Height of the trial path at time t, m. ε = 0 is the real throw. */
export function throwHeight({ T, g = g_SI }: Throw, t: number, epsilon: number, n: Bends): number {
  return 0.5 * g * t * (T - t) + epsilon * Math.sin((n * Math.PI * t) / T);
}

/** Its velocity, m/s. */
export function throwVelocity({ T, g = g_SI }: Throw, t: number, epsilon: number, n: Bends): number {
  const k = (n * Math.PI) / T;
  return g * (T / 2 - t) + epsilon * k * Math.cos(k * t);
}

/** T − V along the trial path at time t, J, with V = 0 at the hand. */
export function throwLagrangian(ball: Throw, t: number, epsilon: number, n: Bends): number {
  const v = throwVelocity(ball, t, epsilon, n);
  return 0.5 * ball.m * v * v - ball.m * (ball.g ?? g_SI) * throwHeight(ball, t, epsilon, n);
}

/** Action of the real throw: −m g² T³ / 24, J·s. */
export function throwRealAction({ m, T, g = g_SI }: Throw): number {
  return (-m * g * g * T ** 3) / 24;
}

/** Action of a trial throw: the real one plus m n²π²ε² / 4T, J·s. */
export function throwAction(ball: Throw, epsilon: number, n: Bends): number {
  return throwRealAction(ball) + (ball.m * (n * Math.PI * epsilon) ** 2) / (4 * ball.T);
}

// ---- A mass on a spring, let go through the middle ----

export interface Spring {
  /** Mass, kg. */
  m: number;
  /** Period, s. */
  period: number;
  /** Amplitude of the real motion, m. */
  amplitude: number;
}

/** Trial path for a stretch of duration T: A sin ωt + ε sin(nπt/T), m. */
export function springPosition(s: Spring, T: number, t: number, epsilon: number, n: Bends): number {
  return s.amplitude * Math.sin((2 * Math.PI * t) / s.period) + epsilon * Math.sin((n * Math.PI * t) / T);
}

/** Action of the trial path minus that of the real one, J·s: (m ε² / 4T)(n²π² − ω²T²). */
export function springActionChange(s: Spring, T: number, epsilon: number, n: Bends): number {
  const wT = (2 * Math.PI * T) / s.period;
  return ((s.m * epsilon * epsilon) / (4 * T)) * ((n * Math.PI) ** 2 - wT * wT);
}

/**
 * What the real path is among its neighbours: least up to half a period, a
 * saddle after it. It is never greatest, because fast enough wiggles always
 * raise S.
 */
export function springPathKind(s: Spring, T: number): "least" | "level" | "saddle" {
  const x = (2 * T) / s.period;
  if (Math.abs(x - 1) < 1e-9) return "level";
  return x < 1 ? "least" : "saddle";
}
