/**
 * Maths of FIG.20a and FIG.20b (BrownianWalkScene, BrownianEnsembleScene).
 *
 * Every track is drawn from the seeded generator in steps of one second, so it
 * is the same on every visit and does not depend on the frame rate. A step is
 * an independent Gaussian displacement on each axis with variance 2D·1 s, which
 * is exact for free diffusion however long the step.
 *
 * SI units throughout.
 */

import { ETA_WATER } from "../viscosity";
import { einsteinStokesD, simulateWalk2D, type Walk2D } from "./brownian";
import { createRng } from "./random";

/** Root mean square displacement along one axis after a time t, m. */
export const rmsAlongAxis = (D: number, t: number): number => Math.sqrt(2 * D * t);

/** Root mean square distance in the plane after a time t, m. */
export const rmsInPlane = (D: number, t: number): number => Math.sqrt(4 * D * t);

/** Mean time to spread by diffusion as far as L along one axis, s. */
export const diffusionTime = (L: number, D: number): number => (L * L) / (2 * D);

/** Place of a tracked grain at a time t (s): on the straight line between two seconds. */
export function trackAt(track: Walk2D, t: number): { x: number; y: number } {
  const last = track.xs.length - 1;
  const clamped = Math.min(Math.max(t, 0), last);
  const i = Math.min(Math.floor(clamped), last - 1);
  const f = clamped - i;
  return {
    x: track.xs[i] + f * (track.xs[i + 1] - track.xs[i]),
    y: track.ys[i] + f * (track.ys[i + 1] - track.ys[i]),
  };
}

// ---- FIG.20a: one grain, marked at intervals --------------------------------

/** Perrin's 1909 drawing has 50 marks, one every 30 s: 25 minutes. */
export const TRACK = {
  radius: 0.5e-6,
  viscosity: ETA_WATER,
  temperature: 293.15,
  duration: 1500,
  /** Seconds between two marks, coarse to fine. */
  marks: [30, 10, 3, 1],
  grains: 8,
  seed: 1827,
} as const;

/** Diffusion coefficient of the grain in FIG.20a, m²/s. */
export const TRACK_D = einsteinStokesD(TRACK.temperature, TRACK.viscosity, TRACK.radius);

/** Track of grain number 1 to 8, one point per second, in metres from its start. */
export function grainTrack(grain: number): Walk2D {
  return simulateWalk2D(createRng(TRACK.seed + 101 * grain), TRACK.duration, rmsAlongAxis(TRACK_D, 1));
}

/** Length of the line through the marks made up to time t, m. */
export function markedLength(track: Walk2D, every: number, t: number): number {
  let length = 0;
  for (let i = every; i <= t + 1e-9; i += every) {
    length += Math.hypot(track.xs[i] - track.xs[i - every], track.ys[i] - track.ys[i - every]);
  }
  return length;
}

/** The farthest any of the eight grains gets from its start along an axis, m. */
export const TRACK_REACH = Array.from({ length: TRACK.grains }, (_, i) => grainTrack(i + 1)).reduce(
  (far, { xs, ys }) => Math.max(far, ...xs.map(Math.abs), ...ys.map(Math.abs)),
  0,
);

// ---- FIG.20b: many grains, and the constant read from their tracks ----------

/** Each grain is followed for two minutes and marked every 30 s, as in Perrin's laboratory. */
export const ENSEMBLE = {
  duration: 120,
  every: 30,
  seed: 1908,
  counts: [10, 20, 50, 100, 200, 500],
  radius: { min: 0.2, max: 1, start: 0.5 },
  /** mPa·s */
  viscosity: { min: 0.5, max: 5, start: 1 },
  temperature: { min: 275, max: 350, start: 293 },
} as const;

/**
 * Tracks of `grains` grains in steps of √(2·1 s) at unit D: multiply by √D to
 * get metres. A new `run` is a fresh set of kicks.
 */
export function unitTracks(grains: number, run: number): Walk2D[] {
  const rng = createRng(ENSEMBLE.seed + 7919 * run);
  return Array.from({ length: grains }, () => simulateWalk2D(rng, ENSEMBLE.duration, Math.SQRT2));
}

/** The same tracks for a diffusion coefficient D, in metres. */
export function scaleTracks(tracks: readonly Walk2D[], D: number): Walk2D[] {
  const s = Math.sqrt(D);
  return tracks.map(({ xs, ys }) => ({ xs: xs.map((x) => x * s), ys: ys.map((y) => y * s) }));
}

/** Mean of r² over the grains at each whole second, m². */
export function meanSquareByTime(tracks: readonly Walk2D[]): number[] {
  return tracks[0].xs.map((_, k) => tracks.reduce((sum, w) => sum + w.xs[k] ** 2 + w.ys[k] ** 2, 0) / tracks.length);
}

export interface DiffusionReading {
  /** Displacements measured. */
  count: number;
  /** ⟨r²⟩/(4τ), m²/s; NaN before the first displacement is complete. */
  D: number;
  /** Relative statistical error (one standard deviation). */
  error: number;
}

/**
 * D from the marks made every `every` seconds up to time t, as Perrin did it:
 * square each displacement, average, divide by 4τ. The squares of a plane
 * displacement scatter by their own mean, so n of them give D to 1/√n.
 */
export function diffusionFromTracks(tracks: readonly Walk2D[], every: number, t: number): DiffusionReading {
  let sum = 0;
  let count = 0;
  for (const { xs, ys } of tracks) {
    for (let i = every; i <= t + 1e-9; i += every) {
      sum += (xs[i] - xs[i - every]) ** 2 + (ys[i] - ys[i - every]) ** 2;
      count++;
    }
  }
  return { count, D: count ? sum / count / (4 * every) : NaN, error: count ? 1 / Math.sqrt(count) : NaN };
}
