/**
 * Maths of the dictionary figures of wave 4, term set 1: a gas written out as a
 * list, two dice as 36 microstates, a gauge that averages over molecules, the
 * peak of a multiplicity, and a system that visits all its microstates.
 *
 * React-free; the iOS port mirrors this file. Units are given with each function.
 */
import { ATOMIC_MASS_UNIT, BOLTZMANN_CONSTANT } from "@/lib/physics/constants";
import { lnBinomial } from "./multiplicity";
import { createRng, gaussian, randomInt } from "./random";
import { bounced, samplesBy } from "./state-counting";

// ---- Microstate: a gas as a list ---------------------------------------------

export const GAS_LIST = {
  max: 6,
  /** Side of the flat box, nm. */
  side: 10,
  temperature: 300,
  /** Mass of a nitrogen molecule, kg: 28.0134 u. */
  mass: 28.0134 * ATOMIC_MASS_UNIT,
  /** Picoseconds of the gas shown in one second. */
  rate: 5,
  /** Length of the run, ps. */
  span: 80,
  seed: 77,
} as const;

export interface ListedMolecule {
  /** Place, nm. */
  x: number;
  y: number;
  /** Velocity, m/s. */
  vx: number;
  vy: number;
}

/** Spread of one velocity component at temperature T, m/s: √(kT/m). */
export const thermalSpread = (T: number, mass: number) => Math.sqrt((BOLTZMANN_CONSTANT * T) / mass);

/** The first `n` molecules at the start: places at random, velocities thermal. */
export function listedGas(n: number): ListedMolecule[] {
  const rng = createRng(GAS_LIST.seed);
  const sigma = thermalSpread(GAS_LIST.temperature, GAS_LIST.mass);
  return Array.from({ length: GAS_LIST.max }, () => ({
    x: rng() * GAS_LIST.side,
    y: rng() * GAS_LIST.side,
    vx: gaussian(rng) * sigma,
    vy: gaussian(rng) * sigma,
  })).slice(0, n);
}

/** Free flight between the walls for `ps` picoseconds. 1 m/s is 0.001 nm/ps. */
export function listedGasAt(gas: readonly ListedMolecule[], ps: number): ListedMolecule[] {
  const L = GAS_LIST.side;
  const axis = (s: number, v: number) => {
    const travelled = s / L + (v * 1e-3 * ps) / L;
    const folded = ((travelled % 2) + 2) % 2;
    return { s: bounced(s / L, (v * 1e-3) / L, ps) * L, v: folded <= 1 ? v : -v };
  };
  return gas.map((m) => {
    const x = axis(m.x, m.vx);
    const y = axis(m.y, m.vy);
    return { x: x.s, y: y.s, vx: x.v, vy: y.v };
  });
}

/** Energy of motion of the whole list, J. */
export const listEnergy = (gas: readonly ListedMolecule[]) =>
  gas.reduce((sum, m) => sum + 0.5 * GAS_LIST.mass * (m.vx ** 2 + m.vy ** 2), 0);

// ---- Microstate: two dice ----------------------------------------------------

export const DICE = { throws: 3600, seed: 1714 } as const;
export type DiceCount = "ordered" | "unordered";

/** Results of two dice that give this sum. "unordered" takes 5+6 and 6+5 for one. */
export function diceWays(sum: number, count: DiceCount): number {
  const ordered = Math.max(0, 6 - Math.abs(7 - sum));
  return count === "ordered" ? ordered : Math.ceil(ordered / 2);
}
export const diceTotal = (count: DiceCount) => (count === "ordered" ? 36 : 21);

/** How often each sum came up in a run of seeded throws; index 0 is the sum 2. */
export function diceThrows(throws: number = DICE.throws, seed: number = DICE.seed): number[] {
  const rng = createRng(seed);
  const out = new Array<number>(11).fill(0);
  for (let i = 0; i < throws; i++) out[randomInt(rng, 6) + randomInt(rng, 6)]++;
  return out;
}

// ---- Macrostate: a pressure gauge --------------------------------------------

export const GAUGE = {
  sizes: [10, 30, 100, 300, 1000, 3000, 10000],
  /** Length of the run, in times a typical molecule needs to cross the box. */
  duration: 16,
  /** Finest step in which blows are added up. */
  bin: 0.05,
  /** Averaging times offered, in bins. */
  windows: [2, 4, 10, 20, 40],
  seed: 1738,
  drawn: 120,
} as const;

export interface GaugeMolecule {
  /** Place at time 0, in box sides. */
  x: number;
  y: number;
  /** Velocity, box sides per unit of time; one component has spread 1. */
  vx: number;
  vy: number;
}

/** n molecules, with the total energy across the gauge wall set exactly to its thermal value. */
export function gaugeGas(n: number, seed: number = GAUGE.seed): GaugeMolecule[] {
  const rng = createRng(seed + n);
  const gas = Array.from({ length: n }, () => ({ x: rng(), y: rng(), vx: gaussian(rng), vy: gaussian(rng) }));
  const scale = Math.sqrt(n / gas.reduce((s, m) => s + m.vx * m.vx, 0));
  for (const m of gas) m.vx *= scale;
  return gas;
}

const LEAD_BINS = GAUGE.windows[GAUGE.windows.length - 1];

/**
 * Pressure on the wall x = 1 in every bin, as a share of its long-time mean.
 * Each blow gives the wall 2|v|; the mean over long times is n for unit mass.
 * The first `LEAD_BINS` bins lie before time 0, so the gauge has a past to average.
 */
export function wallBlows(gas: readonly GaugeMolecule[]): { share: Float64Array; blows: Float64Array } {
  const bins = LEAD_BINS + Math.round(GAUGE.duration / GAUGE.bin);
  const share = new Float64Array(bins);
  const blows = new Float64Array(bins);
  const from = -LEAD_BINS * GAUGE.bin;
  for (const m of gas) {
    const v = Math.abs(m.vx);
    if (v === 0) continue;
    // Unfolded path: moving away from the gauge wall is the same as starting behind the other wall.
    const s0 = m.vx > 0 ? m.x : -m.x;
    let k = Math.ceil((s0 + v * from - 1) / 2);
    for (;;) {
      const t = (1 + 2 * k - s0) / v;
      const bin = Math.floor((t - from) / GAUGE.bin);
      if (bin >= bins) break;
      if (bin >= 0) {
        share[bin] += (2 * v) / (gas.length * GAUGE.bin);
        blows[bin] += 1;
      }
      k++;
    }
  }
  return { share, blows };
}

/** What a gauge shows that averages over the last `window` bins; one value for every bin from time 0 on. */
export function gaugeReading(share: ArrayLike<number>, window: number): number[] {
  const out: number[] = [];
  let sum = 0;
  for (let i = LEAD_BINS - window; i < LEAD_BINS; i++) sum += share[i];
  out.push(sum / window);
  for (let i = LEAD_BINS; i < share.length; i++) {
    sum += share[i] - share[i - window];
    out.push(sum / window);
  }
  return out;
}

export const readingAt = (reading: readonly number[], time: number) =>
  reading[Math.min(reading.length - 1, Math.max(0, Math.floor(time / GAUGE.bin + 1e-9)))];

/** Root-mean-square distance of a reading from 1. */
export const readingSwing = (reading: readonly number[]) =>
  Math.sqrt(reading.reduce((s, r) => s + (r - 1) ** 2, 0) / reading.length);

/** Blows on one square metre in one second: P / √(2π m kT). */
export const wallFlux = (P: number, T: number, mass: number) =>
  P / Math.sqrt(2 * Math.PI * mass * BOLTZMANN_CONSTANT * T);

// ---- Multiplicity: the peak that sharpens ------------------------------------

export const MAGNETS = { sizes: [10, 30, 100, 300, 1000, 10_000, 100_000, 1_000_000], drawn: 100, seed: 5 } as const;

export interface PeakReading {
  /** Magnets that point up, a whole number. */
  up: number;
  lnWays: number;
  lnPeak: number;
}

/** Ways to have the share `up` (0 to 1) of n magnets pointing up, and the ways at the even split. */
export function peakReading(n: number, share: number): PeakReading {
  const up = Math.round(n * share);
  return { up, lnWays: lnBinomial(n, up), lnPeak: lnBinomial(n, Math.floor(n / 2)) };
}

/** Ω as a share of its largest value, for a share of up-magnets that need not be a whole number of them. */
export const relativeWays = (n: number, share: number) =>
  Math.exp(lnBinomial(n, n * Math.min(1, Math.max(0, share))) - lnBinomial(n, n / 2));

/** Full width of the peak at half its height, as a share of n. */
export function peakWidth(n: number): number {
  let near = 0;
  let far = 0.5;
  for (let i = 0; i < 60; i++) {
    const mid = (near + far) / 2;
    if (relativeWays(n, 0.5 + mid) > 0.5) near = mid;
    else far = mid;
  }
  return near + far;
}

/** Order in which magnets turn up, so that one more up flips one magnet only. */
export function flipOrder(count: number): number[] {
  const rng = createRng(MAGNETS.seed);
  const keyed = Array.from({ length: count }, (_, i) => ({ i, key: rng() })).sort((a, b) => a.key - b.key);
  const rank = new Array<number>(count);
  keyed.forEach((d, n) => { rank[d.i] = n; });
  return rank;
}

// ---- Fundamental postulate: a tour of the microstates ------------------------

export type HopRule = "fair" | "cut" | "loaded";
export const TOUR = { duration: 14, steps: 200_000, frames: 280, maxQuanta: 5, seed: 1871 } as const;

/** All ways to share q quanta among three oscillators, those with most in the first one first. */
export function sharings(q: number): [number, number, number][] {
  const out: [number, number, number][] = [];
  for (let a = q; a >= 0; a--) for (let b = q - a; b >= 0; b--) out.push([a, b, q - a - b]);
  return out;
}

/** Where every tour begins: the energy spread as evenly as it goes, spare quanta to the first ones. */
export const tourStart = (q: number): [number, number, number] =>
  [Math.ceil(q / 3), Math.ceil((q - 1) / 3), Math.floor(q / 3)];

/**
 * Share of a very long time spent in each microstate. Fair hops: all equal.
 * Third oscillator cut off: equal among those with its energy unchanged, none elsewhere.
 * Loaded (a quantum leaves the first oscillator only at every second chance): in proportion to 2^a.
 */
export function tourShares(q: number, rule: HopRule): number[] {
  const held = tourStart(q)[2];
  const weight = sharings(q).map(([a, , c]) => (rule === "loaded" ? 2 ** a : rule === "cut" && c !== held ? 0 : 1));
  const total = weight.reduce((s, w) => s + w, 0);
  return weight.map((w) => w / total);
}

export interface Tour {
  /** Steps taken, the microstate the system is in, and the steps spent in each so far. */
  frames: { steps: number; at: number; visits: Uint32Array }[];
}

/** Lets quanta hop between random pairs of oscillators and counts the steps spent in each microstate. */
export function tour(q: number, rule: HopRule): Tour {
  const states = sharings(q);
  const index = new Map(states.map((s, i) => [s[0] * 100 + s[1] * 10 + s[2], i]));
  const rng = createRng(TOUR.seed + q);
  const n: number[] = [...tourStart(q)];
  const visits = new Uint32Array(states.length);
  const frames: Tour["frames"] = [];
  let steps = 0;
  let at = 0;
  const sources = rule === "cut" ? 2 : 3;
  for (let f = 0; f <= TOUR.frames; f++) {
    const until = samplesBy(f, TOUR.frames, TOUR.steps);
    while (steps < until) {
      if (steps > 0) {
        const from = randomInt(rng, sources);
        const to = (from + 1 + randomInt(rng, sources - 1)) % sources;
        if (n[from] > 0 && !(rule === "loaded" && from === 0 && rng() < 0.5)) {
          n[from]--;
          n[to]++;
        }
      }
      at = index.get(n[0] * 100 + n[1] * 10 + n[2])!;
      visits[at]++;
      steps++;
    }
    frames.push({ steps, at, visits: visits.slice() });
  }
  return { frames };
}

export const tourAt = (t: Tour, time: number) =>
  t.frames[Math.min(TOUR.frames, Math.max(0, Math.round((time / TOUR.duration) * TOUR.frames)))];
