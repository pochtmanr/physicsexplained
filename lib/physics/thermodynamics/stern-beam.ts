/**
 * FIG.18b — Otto Stern's rotating silver beam (Frankfurt, 1920). Pure TS, SI.
 *
 * A silver-coated wire glows on the axis of a frame. Two slits let a narrow
 * beam through to a plate, and wire, slits and plate turn together. While an
 * atom flies, the plate moves on, so slow atoms land further from the place
 * they would hit with the frame at rest.
 *
 * Dimensions from the reconstruction at Frankfurt: Gruppe et al., ch. 9 of
 * "Molecular Beams in Physics and Chemistry" (Springer, 2021, open access).
 */

import { AMU, vMostProbable } from "@/lib/physics/thermodynamics/maxwell-boltzmann";
import { K_B } from "@/lib/physics/thermodynamics/distributions";
import type { Rng } from "@/lib/physics/thermodynamics/random";

/** Mass of a silver atom, kg (standard atomic weight 107.8682). */
export const SILVER_MASS = 107.8682 * AMU;
/** Melting point of silver, K (961.78 °C). */
export const SILVER_MELTING_K = 1234.93;

/** Distances from the wire, and the width of the line on a plate at rest, m. */
export const STERN = { slit1: 0.008, slit2: 0.03, plate: 0.06, line: 0.0004 } as const;

/**
 * Sideways distance, seen from the turning frame, between an atom that passes
 * both slits and the straight line through them, at distance `x` from the
 * wire: y = (ω/v)(x − x₁)(x − x₂). This is the Coriolis parabola Stern used.
 */
export function sternPath(x: number, v: number, turnsPerSecond: number): number {
  return ((2 * Math.PI * turnsPerSecond) / v) * (x - STERN.slit1) * (x - STERN.slit2);
}

/** Shift of the landing point on the plate, m. */
export function sternShift(v: number, turnsPerSecond: number): number {
  return sternPath(STERN.plate, v, turnsPerSecond);
}

/** Speed that a shift stands for: the inverse of `sternShift`. */
export function sternSpeed(shift: number, turnsPerSecond: number): number {
  return shift > 0 ? sternPath(STERN.plate, 1, turnsPerSecond) / shift : Infinity;
}

/** Which speeds are counted: those in the beam (∝ v³e^…) or in a gas (∝ v²e^…). */
export type SpeedWeight = "beam" | "gas";

/**
 * Probability density of speed among the atoms that leave through a small
 * hole. Fast atoms reach the hole more often, so the gas density is weighted
 * by v once more: 2v³/v_mp⁴ · exp(−v²/v_mp²).
 */
export function beamSpeedDensity(v: number, T: number, m: number): number {
  if (v <= 0) return 0;
  const vp = vMostProbable(T, m);
  const x = v / vp;
  return (2 * x ** 3 * Math.exp(-x * x)) / vp;
}

/** Root-mean-square speed in such a beam: √(4kT/m), where the gas has √(3kT/m). */
export function beamRms(T: number, m: number): number {
  return Math.sqrt((4 * K_B * T) / m);
}

/** One speed drawn from the beam: v²/v_mp² is the sum of two exponentials. */
export function sampleBeamSpeed(rng: Rng, T: number, m: number): number {
  const u = Math.max(1e-300, (1 - rng()) * (1 - rng()));
  return vMostProbable(T, m) * Math.sqrt(-Math.log(u));
}

/** The line itself: a triangle of base `STERN.line`, area 1. */
function lineShape(s: number): number {
  const half = STERN.line / 2;
  return Math.max(0, 1 - Math.abs(s) / half) / half;
}

/** A place within the line, for one atom. */
export function sampleLine(rng: Rng): number {
  return ((rng() + rng() - 1) * STERN.line) / 2;
}

const STEPS = 700;
const X_MAX = 4.5;

/**
 * Silver per metre of plate at distance `s` from the resting place, for one
 * sense of rotation. The area under it is 1.
 */
export function depositDensity(
  s: number,
  turnsPerSecond: number,
  T: number,
  weight: SpeedWeight = "beam",
): number {
  if (turnsPerSecond === 0) return lineShape(s);
  const scale = sternShift(vMostProbable(T, SILVER_MASS), turnsPerSecond);
  const norm = weight === "beam" ? 2 : 4 / Math.sqrt(Math.PI);
  const dx = X_MAX / STEPS;
  let sum = 0;
  for (let i = 0; i < STEPS; i++) {
    const x = (i + 0.5) * dx;
    const line = lineShape(s - scale / x);
    if (line > 0) sum += norm * x ** (weight === "beam" ? 3 : 2) * Math.exp(-x * x) * line * dx;
  }
  return sum;
}

/** Where the deposit is densest, m from the resting place. */
export function depositPeak(turnsPerSecond: number, T: number, weight: SpeedWeight = "beam"): number {
  if (turnsPerSecond === 0) return 0;
  const scale = sternShift(vMostProbable(T, SILVER_MASS), turnsPerSecond);
  const f = (s: number) => depositDensity(s, turnsPerSecond, T, weight);
  let lo = 0.3 * scale;
  let hi = 1.3 * scale;
  // The density has one maximum: golden-section search.
  const g = (Math.sqrt(5) - 1) / 2;
  let a = hi - g * (hi - lo);
  let b = lo + g * (hi - lo);
  let fa = f(a);
  let fb = f(b);
  for (let i = 0; i < 30; i++) {
    if (fa > fb) {
      hi = b;
      b = a;
      fb = fa;
      a = hi - g * (hi - lo);
      fa = f(a);
    } else {
      lo = a;
      a = b;
      fa = fb;
      b = lo + g * (hi - lo);
      fb = f(b);
    }
  }
  return (lo + hi) / 2;
}

/**
 * Share of the molecules of a gas whose kinetic energy is above `x` = E/kT.
 * Not e^(−x): with the many directions of a fast molecule counted, it is
 * erfc(√x) + (2/√π)√x e^(−x). Integrated in speed, u from √x upwards.
 */
export function fractionAboveEnergy(x: number): number {
  const from = Math.sqrt(Math.max(0, x));
  const n = 2000;
  const du = 8 / n;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const u = from + (i + 0.5) * du;
    sum += (4 / Math.sqrt(Math.PI)) * u * u * Math.exp(-u * u) * du;
  }
  return sum;
}
