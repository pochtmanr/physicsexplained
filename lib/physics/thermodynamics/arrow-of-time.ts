/**
 * The arrow of time (FIG.15): two films of hard discs that can be run either
 * way, the odds that a film is running forwards, and how long a fluctuation or
 * a recurrence takes.
 *
 * The rule behind the odds: the laws of motion are reversible and conserve
 * phase-space volume, so as many microstates lead from A to B as lead from B
 * back to A. Each macrostate is equally likely to be in any of its microstates,
 * so P(A → B) / P(B → A) = Ω_B / Ω_A = e^(ΔS/k).
 *
 * Lengths are in box sides, speeds in units of the root-mean-square speed.
 */

import { type Discs, runDiscs } from "./hard-discs";
import { lnBinomial } from "./multiplicity";
import { createRng, gaussian, type Rng } from "./random";

// ---- The two films ----------------------------------------------------------

export const FILM = {
  duration: 1.5,
  /** Samples per unit of time. */
  rate: 100,
  /** A few discs that start anywhere: seed picked so that the film opens and closes with two in the top half. */
  few: { count: 4, radius: 0.055, seed: 212 },
  /**
   * A crowd released from the top half. Discs this small collide seldom enough that, turned round at the end
   * and moved on by the same laws, they come back to where they began: the film run backwards is a real motion.
   */
  crowd: { radius: 0.0025, seed: 2621, columns: 16, rows: 8 },
  /** Sizes of the crowd the reader can choose. */
  sizes: [2, 5, 10, 20, 50, 100],
} as const;

function withSpeeds(x: Float64Array, y: Float64Array, radius: number, rng: Rng): Discs {
  const n = x.length;
  const vx = Float64Array.from({ length: n }, () => gaussian(rng));
  const vy = Float64Array.from({ length: n }, () => gaussian(rng));
  let square = 0;
  for (let i = 0; i < n; i++) square += vx[i] ** 2 + vy[i] ** 2;
  const scale = Math.sqrt(n / square);
  return { radius, x, y, vx: vx.map((v) => v * scale), vy: vy.map((v) => v * scale) };
}

/** `count` discs placed at random in the whole box, none touching. */
export function discsAnywhere(count: number, radius: number, rng: Rng): Discs {
  const x: number[] = [];
  const y: number[] = [];
  while (x.length < count) {
    const px = radius + rng() * (1 - 2 * radius);
    const py = radius + rng() * (1 - 2 * radius);
    if (x.every((qx, i) => Math.hypot(px - qx, py - y[i]) > 2.2 * radius)) {
      x.push(px);
      y.push(py);
    }
  }
  return withSpeeds(Float64Array.from(x), Float64Array.from(y), radius, rng);
}

/** `count` discs in the top half (y < ½), each at random inside a cell of its own. */
export function discsInTopHalf(count: number, rng: Rng): Discs {
  const { columns, rows, radius } = FILM.crowd;
  const cells = Array.from({ length: columns * rows }, (_, i) => i);
  for (let i = cells.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [cells[i], cells[j]] = [cells[j], cells[i]];
  }
  const place = (cell: number, size: number) => radius + cell * size + rng() * (size - 2 * radius);
  const x = new Float64Array(count);
  const y = new Float64Array(count);
  for (let i = 0; i < count; i++) {
    x[i] = place(cells[i] % columns, 1 / columns);
    y[i] = place(Math.floor(cells[i] / columns), 0.5 / rows);
  }
  return withSpeeds(x, y, radius, rng);
}

/** How many discs of a frame [x0, y0, x1, y1, …] are in the top half. */
export function inTopHalf(frame: ArrayLike<number>): number {
  let n = 0;
  for (let i = 1; i < frame.length; i += 2) if (frame[i] < 0.5) n++;
  return n;
}

export interface Film {
  count: number;
  radius: number;
  frames: Float64Array[];
  /** Discs in the top half at each frame. */
  top: number[];
  /** Collisions between discs. */
  collisions: number;
  /** ln(Ω_end / Ω_start) for the count in the top half: the entropy gained, in units of k. */
  gain: number;
  /** The discs as the film ends, to turn round and run on. */
  end: Discs;
}

export const filmTimes = (): number[] =>
  Array.from({ length: Math.round(FILM.duration * FILM.rate) + 1 }, (_, i) => i / FILM.rate);

function shoot(start: Discs): Film {
  const { frames, end, collisions } = runDiscs(start, filmTimes());
  const count = start.x.length;
  const top = frames.map(inTopHalf);
  const gain = lnBinomial(count, top[top.length - 1]) - lnBinomial(count, top[0]);
  return { count, radius: start.radius, frames, top, collisions, gain, end };
}

export const fewDiscsFilm = (): Film =>
  shoot(discsAnywhere(FILM.few.count, FILM.few.radius, createRng(FILM.few.seed)));

export const crowdFilm = (count: number): Film =>
  shoot(discsInTopHalf(count, createRng(FILM.crowd.seed)));

// ---- Odds, fluctuations and recurrence --------------------------------------

/** log₁₀ of the odds that a change with this entropy gain runs forwards and not in reverse. Gain in units of k. */
export function log10Odds(gain: number): number {
  return gain / Math.LN10;
}

/** Chance that N molecules moving independently are all in one chosen half: 2^(−N), as its log₁₀. */
export function log10AllInHalf(molecules: number): number {
  return -molecules * Math.log10(2);
}

/**
 * Order-of-magnitude estimate of the wait until the state comes round again:
 * the time to change state, times the number of states. As log₁₀ of seconds.
 */
export function log10RecurrenceTime(stepSeconds: number, entropyInK: number): number {
  return Math.log10(stepSeconds) + entropyInK / Math.LN10;
}
