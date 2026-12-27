/**
 * Counting microstates one sample at a time: throws of N coins (FIG.13a) and
 * counts of a gas in a box thought of as two halves (FIG.13b).
 *
 * Every sample has its own seeded stream, so no sample depends on the one
 * before it, and any one of them can be drawn again coin by coin.
 * React-free; the iOS port mirrors this file.
 */
import { createRng, gaussian, type Rng } from "./random";

/** Odd constant that spreads the seeds of successive samples. */
const SEED_STEP = 0x9e3779b1;

const streamOf = (seed: number, index: number): Rng => createRng((seed + Math.imul(index + 1, SEED_STEP)) >>> 0);
const bits32 = (rng: Rng) => Math.floor(rng() * 4294967296) >>> 0;

/** One microstate: for each of n objects, 1 if it is in the first state (heads), else 0. */
export function microstate(seed: number, index: number, n: number): Uint8Array {
  const rng = streamOf(seed, index);
  const out = new Uint8Array(n);
  let word = 0;
  for (let i = 0; i < n; i++) {
    if (i % 32 === 0) word = bits32(rng);
    out[i] = (word >>> (i % 32)) & 1;
  }
  return out;
}

/** The macrostate of each of `samples` microstates: how many of the n objects are in the first state. */
export function sampleCounts(seed: number, n: number, samples: number): Uint16Array {
  const out = new Uint16Array(samples);
  for (let s = 0; s < samples; s++) {
    const rng = streamOf(seed, s);
    let sum = 0;
    for (let left = n; left > 0; left -= 32) {
      let word = bits32(rng);
      if (left < 32) word = (word & (2 ** left - 1)) >>> 0;
      while (word) {
        word = (word & (word - 1)) >>> 0;
        sum++;
      }
    }
    out[s] = sum;
  }
  return out;
}

/** How many of the first `taken` samples gave each k = 0 … n. */
export function tally(counts: ArrayLike<number>, n: number, taken: number): number[] {
  const bins = new Array<number>(n + 1).fill(0);
  for (let i = 0; i < Math.min(taken, counts.length); i++) bins[counts[i]]++;
  return bins;
}

/** Standard deviation of the tallied k about its own mean. */
export function tallySpread(bins: readonly number[]): number {
  let total = 0;
  let sum = 0;
  let squares = 0;
  bins.forEach((c, k) => {
    total += c;
    sum += c * k;
    squares += c * k * k;
  });
  if (total === 0) return 0;
  const mean = sum / total;
  return Math.sqrt(Math.max(0, squares / total - mean * mean));
}

/** Samples taken by time t: one at the start, then ever faster, `samples` at the end. */
export function samplesBy(time: number, duration: number, samples: number): number {
  const f = Math.min(1, Math.max(0, time / duration));
  return Math.max(1, Math.min(samples, Math.round(samples ** f)));
}

export const COINS = { duration: 12, throws: 5000, seed: 1940 } as const;
export const TWO_BOX = {
  duration: 16,
  samples: 5000,
  seed: 23,
  /** Sizes offered, from a few molecules to many. */
  sizes: [4, 10, 20, 50, 100, 200, 500],
  /** Spread of each velocity component, box widths per second. */
  speed: 0.14,
} as const;

export interface FreeMolecule {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

/** Molecules spread evenly over a box of unit size, with thermal velocities. */
export function makeFreeGas(n: number, seed: number): FreeMolecule[] {
  const rng = createRng(seed + n);
  return Array.from({ length: n }, () => ({
    x: rng(),
    y: rng(),
    vx: gaussian(rng) * TWO_BOX.speed,
    vy: gaussian(rng) * TWO_BOX.speed,
  }));
}

/** Position along one axis after free flight between two walls at 0 and 1. */
export function bounced(start: number, velocity: number, time: number): number {
  const s = start + velocity * time;
  const m = ((s % 2) + 2) % 2;
  return m <= 1 ? m : 2 - m;
}

export const gasAt = (gas: readonly FreeMolecule[], time: number) =>
  gas.map((m) => ({ x: bounced(m.x, m.vx, time), y: bounced(m.y, m.vy, time) }));
