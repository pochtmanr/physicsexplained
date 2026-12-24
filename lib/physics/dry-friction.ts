/**
 * Dry friction beyond the two textbook coefficients: where two solids really
 * touch, how static friction grows while they rest, how kinetic friction falls
 * with speed, and where the energy of a sliding block goes. SI units.
 */

import { g_SI } from "@/lib/physics/constants";

// ---------------------------------------------------------------------------
// True contact (Bowden and Tabor's picture)
// ---------------------------------------------------------------------------

/** Pressure at which the tops of a medium-carbon steel surface yield, Pa. Same value as the topic page. */
export const STEEL_HARDNESS = 1.5e9;
export const STEEL_DENSITY = 7850;
/** Side of the steel cube in the figure, m. */
export const CUBE_SIDE = 0.1;
export const CUBE_WEIGHT = STEEL_DENSITY * CUBE_SIDE ** 3 * g_SI;

/** Area on which two surfaces really touch when their tops yield: N/H (m²). */
export const trueContactArea = (load: number, hardness: number): number => load / hardness;

/**
 * Heights of the hills of a rough profile, 0 to 1: a fixed, repeatable list
 * (golden-ratio sequence), so every platform draws the same surface.
 */
export function hillHeights(count: number): number[] {
  const golden = (Math.sqrt(5) - 1) / 2;
  return Array.from({ length: count }, (_, i) => 0.35 + 0.65 * (((i + 1) * golden) % 1));
}

/**
 * How low a flat face sinks onto hills of the given heights, when each hill
 * (a triangle one unit wide at its base, of its own height) is cut off at the
 * face and the widths of the cuts must add up to `width` hill widths.
 * Returns the level of the face, 0 to 1.
 */
export function faceLevel(heights: readonly number[], width: number): number {
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 50; i++) {
    const mid = (lo + hi) / 2;
    if (contactWidth(heights, mid) > width) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/** Total width of the hilltops cut off by a face at `level`, in hill widths. */
export function contactWidth(heights: readonly number[], level: number): number {
  return heights.reduce((sum, h) => sum + Math.max(0, 1 - level / h), 0);
}

// ---------------------------------------------------------------------------
// Static friction and time at rest: Coulomb's sledge, Rochefort, 1779
// ---------------------------------------------------------------------------

/**
 * Coulomb, Théorie des machines simples, experiments XV, XIX and XXI: the pull
 * that just moved a loaded sledge after a given time at rest, over its load.
 * Times in seconds, pulls and loads in livres.
 */
export const COULOMB_REST = {
  elm: { load: 1650, points: [[0.5, 356], [2, 556], [10, 756], [60, 756], [3600, 756]] },
  ironOak: { load: 1650, points: [[0.5, 125], [10, 130], [80, 145], [14400, 200], [57600, 280], [345600, 340]] },
  iron: { load: 450, points: [[0.5, 124], [345600, 124]] },
} as const;
export type RestPairId = keyof typeof COULOMB_REST;
export const REST_MIN = 0.5;
export const REST_MAX = 345600;

/** Static coefficient after `rest` seconds: straight lines in log time between Coulomb's readings. */
export function staticAfterRest(pair: RestPairId, rest: number): number {
  const { load, points } = COULOMB_REST[pair];
  const x = Math.log(rest);
  if (rest <= points[0][0]) return points[0][1] / load;
  for (let i = 1; i < points.length; i++) {
    const [t1, f1] = points[i];
    if (rest <= t1) {
      const [t0, f0] = points[i - 1];
      const s = (x - Math.log(t0)) / (Math.log(t1) - Math.log(t0));
      return (f0 + s * (f1 - f0)) / load;
    }
  }
  return points[points.length - 1][1] / load;
}

// ---------------------------------------------------------------------------
// Kinetic friction and speed: Galton's brake trials, 1878
// ---------------------------------------------------------------------------

/** One mile per hour, m/s. */
export const MPH = 0.44704;

/**
 * Mean coefficient of cast-iron brake blocks on steel tyres at the start of
 * braking, by speed in miles per hour (Galton's Table IX, printed in
 * "The Effect of Brakes upon Railway Trains", 1894). "Just moving" is 0.
 */
export const GALTON_MEANS: readonly (readonly [number, number])[] = [
  [0, 0.33], [5, 0.273], [10, 0.242], [15, 0.223], [20, 0.192], [25, 0.166], [30, 0.164],
  [35, 0.142], [40, 0.14], [45, 0.127], [50, 0.116], [55, 0.111], [60, 0.074],
];
/** Fit printed in the same book: 0.326/(1 + 0.03532·V), V in miles per hour. */
export const GALTON_START = 0.326;
const GALTON_FALL = 0.03532 / MPH;

/** Kinetic coefficient of the brake blocks at speed `v` (m/s). */
export const brakeCoefficient = (v: number): number => GALTON_START / (1 + GALTON_FALL * v);

/**
 * A train slowed by blocks pressed on its wheels with `clamp` times its
 * weight, wheels rolling. With μ from the fit, (1 + βv) dv = −μ₀·clamp·g dt,
 * which integrates exactly. `falling` false keeps μ at its crawling value.
 */
export function brakeStop(v0: number, clamp: number, falling: boolean): { time: number; distance: number } {
  const a = GALTON_START * clamp * g_SI;
  const b = falling ? GALTON_FALL : 0;
  return { time: (v0 + (b * v0 * v0) / 2) / a, distance: (v0 ** 2 / 2 + (b * v0 ** 3) / 3) / a };
}

/** Speed and distance `t` seconds after the brakes go on. */
export function brakingAt(t: number, v0: number, clamp: number, falling: boolean): { v: number; x: number } {
  const stop = brakeStop(v0, clamp, falling);
  if (t >= stop.time) return { v: 0, x: stop.distance };
  const a = GALTON_START * clamp * g_SI;
  const b = falling ? GALTON_FALL : 0;
  // b·v²/2 + v = a·(time left)
  const left = a * (stop.time - t);
  const v = (2 * left) / (1 + Math.sqrt(1 + 2 * b * left));
  return { v, x: stop.distance - (v * v) / 2 / a - (b * v ** 3) / 3 / a };
}

// ---------------------------------------------------------------------------
// A block sliding to rest on a level floor
// ---------------------------------------------------------------------------

export interface SlideState {
  v: number;
  x: number;
  /** Kinetic energy left and heat made so far, J. */
  kinetic: number;
  heat: number;
}

/** Time and distance to stop from `v0` at deceleration μ_k·g. */
export function slideStop(v0: number, muKinetic: number): { time: number; distance: number } {
  const a = muKinetic * g_SI;
  return { time: v0 / a, distance: (v0 * v0) / (2 * a) };
}

export function slidingAt(t: number, v0: number, mass: number, muKinetic: number): SlideState {
  const a = muKinetic * g_SI;
  const s = Math.min(Math.max(0, t), v0 / a);
  const v = v0 - a * s;
  const x = v0 * s - (a * s * s) / 2;
  return { v, x, kinetic: (mass * v * v) / 2, heat: muKinetic * mass * g_SI * x };
}
