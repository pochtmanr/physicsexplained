/**
 * Maths of the dictionary figures of wave 5, term set 5: Brownian motion,
 * random walk, diffusion, Einstein relation. SI units throughout. Everything
 * random comes from the seeded generator, so a figure is the same on every
 * visit and does not depend on the frame rate.
 */

import { BOLTZMANN_CONSTANT, g_SI } from "../constants";
import { ETA_WATER } from "../viscosity";
import { einsteinStokesD } from "./brownian";
import { diffusionTime, rmsAlongAxis } from "./brownian-figures";
import { createRng, gaussian } from "./random";

// ---- Brownian motion: wandering against sinking ------------------------------

/** Density of water at 20 °C, kg/m³. */
export const WATER_DENSITY = 998.2;

/** kg/m³. Resin: Perrin's gamboge (1909). Quartz stands for sand and clay. */
export const GRAIN_DENSITY = { quartz: 2650, resin: 1207, plastic: 1050 } as const;
export type GrainStuff = keyof typeof GRAIN_DENSITY;

export const WANDER = {
  temperature: 293.15,
  /** Diameters shown, m. */
  diameter: [1e-8, 1e-5],
  /** Times to choose from, s. */
  times: [1, 60, 3600, 86400],
} as const;

/** Root mean square displacement along one line, m, of a grain in water at 20 °C. */
export const wanderDistance = (diameter: number, time: number): number =>
  rmsAlongAxis(einsteinStokesD(WANDER.temperature, ETA_WATER, diameter / 2), time);

/** Steady sinking speed of a small sphere in water (Stokes), m/s. */
export const sinkSpeed = (diameter: number, density: number): number =>
  ((density - WATER_DENSITY) * g_SI * diameter * diameter) / (18 * ETA_WATER);

/** Diameter at which a grain sinks as far as it wanders in the given time, m. */
export function evenDiameter(density: number, time: number): number {
  const wander = wanderDistance(1, time);
  const sink = sinkSpeed(1, density) * time;
  return (wander / sink) ** 0.4;
}

// ---- Random walk: many walkers on a line --------------------------------------

export const COIN_WALK = { steps: 400, counts: [20, 100, 1000], seed: 1905, traces: 40, bin: 4, duration: 12 } as const;

/** Places of each walker after 0, 1, 2, … steps of +1 or −1. */
export function coinWalks(walkers: number, run: number): Int16Array[] {
  const rng = createRng(COIN_WALK.seed + 7919 * run);
  return Array.from({ length: walkers }, () => {
    const path = new Int16Array(COIN_WALK.steps + 1);
    for (let i = 1; i <= COIN_WALK.steps; i++) path[i] = path[i - 1] + (rng() < 0.5 ? 1 : -1);
    return path;
  });
}

export function walkStatistics(walks: readonly Int16Array[], step: number): { mean: number; rms: number } {
  let sum = 0;
  let squares = 0;
  for (const w of walks) {
    sum += w[step];
    squares += w[step] ** 2;
  }
  return { mean: sum / walks.length, rms: Math.sqrt(squares / walks.length) };
}

/** Share of the walkers in each interval of `COIN_WALK.bin` steps; interval i is centred on i·bin. */
export function walkShares(walks: readonly Int16Array[], step: number): Map<number, number> {
  const shares = new Map<number, number>();
  for (const w of walks) {
    // An even place on the border between two intervals belongs half to each.
    for (const side of [-1, 1]) {
      const i = Math.round((w[step] + side * 0.5) / COIN_WALK.bin);
      shares.set(i, (shares.get(i) ?? 0) + 0.5 / walks.length);
    }
  }
  return shares;
}

/** The bell curve: probability per unit length at x for a spread s. */
export const bell = (x: number, s: number): number => Math.exp(-(x * x) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));

// ---- Random walk: the way home --------------------------------------------------

export type Dimension = 1 | 2 | 3;

/** Pólya's constant: the chance ever to return in three dimensions. */
export const POLYA_3D = 0.340537;
export const HOME_STEPS = 10_000;

/** Chance to stand at the start after 2n steps, n = 0 … pairs, on the line, the square and the cubic lattice. */
export function atHome(dimension: Dimension, pairs: number): Float64Array {
  const line = new Float64Array(pairs + 1);
  line[0] = 1;
  for (let n = 1; n <= pairs; n++) line[n] = (line[n - 1] * (2 * n - 1)) / (2 * n);
  if (dimension === 1) return line;
  // A step on the square lattice is one step on each of two lines turned by 45°.
  if (dimension === 2) return line.map((p) => p * p);
  // Cubic lattice: line[n] · a(n)/9ⁿ with a(n) = Σ C(n,k)² C(2k,k).
  const a = new Float64Array(pairs + 1);
  a[0] = 1;
  if (pairs > 0) a[1] = 3 / 9;
  for (let n = 1; n < pairs; n++) {
    a[n + 1] = (((10 * n * n + 10 * n + 3) * a[n]) / 9 - (9 * n * n * a[n - 1]) / 81) / (n + 1) ** 2;
  }
  return line.map((p, n) => p * a[n]);
}

/**
 * Chance to have been back at the start at least once within 2n steps. Every
 * visit home is a first visit followed by a walk that ends at home:
 * u(n) = Σ f(k) u(n − k), solved for the first visits f.
 */
export function returnedWithin(dimension: Dimension, pairs: number): Float64Array {
  const u = atHome(dimension, pairs);
  const first = new Float64Array(pairs + 1);
  const total = new Float64Array(pairs + 1);
  for (let n = 1; n <= pairs; n++) {
    let known = 0;
    for (let k = 1; k < n; k++) known += first[k] * u[n - k];
    first[n] = u[n] - known;
    total[n] = total[n - 1] + first[n];
  }
  return total;
}

const homeCache = new Map<Dimension, Float64Array>();
/** The same for the figure, worked out once. `steps` is rounded down to an even number. */
export function returnChance(dimension: Dimension, steps: number): number {
  let table = homeCache.get(dimension);
  if (!table) homeCache.set(dimension, (table = returnedWithin(dimension, HOME_STEPS / 2)));
  return table[Math.min(HOME_STEPS / 2, Math.floor(steps / 2))];
}

// ---- Diffusion: dye let into the clear half ---------------------------------------

/** m²/s near room temperature: oxygen (Wikipedia, Mass diffusivity), sucrose and GFP (BioNumbers 100614, 100301). */
export const DIFFUSION = {
  oxygenAir: 2.1e-5,
  oxygenWater: 2.1e-9,
  sugar: 5.2e-10,
  protein: 8.7e-11,
  grain: einsteinStokesD(293.15, ETA_WATER, 0.5e-6),
} as const;
export type Diffuser = keyof typeof DIFFUSION;

export const TANK = {
  /** m */
  length: 1e-3,
  /** s of the film, and of the reader */
  time: 600,
  duration: 12,
  /** s between two random steps */
  every: 2,
  grains: [100, 400, 1600],
  bins: 20,
  seed: 1855,
} as const;

/** Fold a place on the endless line back into 0 … 1, as walls do. */
export function reflect(x: number): number {
  const m = ((x % 2) + 2) % 2;
  return m > 1 ? 2 - m : m;
}

/**
 * Places along the tank (0 … 1) of every grain at each step, row by row:
 * entry [step · grains + i]. All start in the first half, spread evenly.
 */
export function tankRun(D: number, grains: number): Float32Array {
  const rng = createRng(TANK.seed);
  const steps = TANK.time / TANK.every;
  const spread = rmsAlongAxis(D, TANK.every) / TANK.length;
  const out = new Float32Array((steps + 1) * grains);
  for (let i = 0; i < grains; i++) out[i] = ((i + 0.5) / grains) * 0.5;
  for (let s = 1; s <= steps; s++) {
    for (let i = 0; i < grains; i++) {
      out[s * grains + i] = reflect(out[(s - 1) * grains + i] + spread * gaussian(rng));
    }
  }
  return out;
}

/** Share of the grains in the half that was clear, at a step. */
export function clearShare(run: Float32Array, grains: number, step: number): number {
  let n = 0;
  for (let i = 0; i < grains; i++) if (run[step * grains + i] > 0.5) n++;
  return n / grains;
}

/** How many crossed the middle in each direction during the last `steps` steps. */
export function crossings(run: Float32Array, grains: number, step: number, steps: number): { over: number; back: number } {
  let over = 0;
  let back = 0;
  for (let s = Math.max(1, step - steps + 1); s <= step; s++) {
    for (let i = 0; i < grains; i++) {
      const was = run[(s - 1) * grains + i] > 0.5;
      const is = run[s * grains + i] > 0.5;
      if (!was && is) over++;
      if (was && !is) back++;
    }
  }
  return { over, back };
}

/**
 * Concentration at x (0 … 1) after a time t, as a share of the first one:
 * Fick's equation for a closed tank filled in its first half.
 */
export function tankConcentration(x: number, D: number, t: number): number {
  const fourier = (Math.PI ** 2 * D * t) / TANK.length ** 2;
  if (fourier < 1e-6) return x < 0.5 ? 1 : x > 0.5 ? 0 : 0.5;
  let sum = 0.5;
  for (let n = 1; n * n * fourier < 40; n += 2) {
    sum += ((n % 4 === 1 ? 2 : -2) / (n * Math.PI)) * Math.cos(n * Math.PI * x) * Math.exp(-n * n * fourier);
  }
  return sum;
}

/** Share of the substance in the clear half by the same equation. */
export function clearShareByFick(D: number, t: number): number {
  const fourier = (Math.PI ** 2 * D * t) / TANK.length ** 2;
  if (fourier < 1e-6) return 0;
  let sum = 0.5;
  for (let n = 1; n * n * fourier < 40; n += 2) sum -= (4 / (n * Math.PI) ** 2) * Math.exp(-n * n * fourier);
  return sum;
}

// ---- Diffusion: how long it takes -----------------------------------------------------

export const CLOCK = {
  /** log₁₀ of the distance in metres */
  distance: [-6, 1],
  /** log₁₀ of the time in seconds */
  time: [-8, 13],
  /** log₁₀ of the speed of the current in m/s */
  current: [-6, 0],
} as const;

export { diffusionTime };

/** Distance at which a current of speed v is as quick as diffusion, m. */
export const evenDistance = (D: number, v: number): number => (2 * D) / v;

export type TimeUnit = "µs" | "ms" | "s" | "min" | "h" | "day" | "year";
const UNITS: readonly [TimeUnit, number][] = [
  ["year", 365.25 * 86400],
  ["day", 86400],
  ["h", 3600],
  ["min", 60],
  ["s", 1],
  ["ms", 1e-3],
  ["µs", 1e-6],
];

/** A time in the largest unit of which there is at least one, to two digits: 14 days. */
export function readableTime(seconds: number): { n: number; unit: TimeUnit } {
  const [unit, size] = UNITS.find(([, s]) => seconds >= 0.995 * s) ?? UNITS[UNITS.length - 1];
  return { n: Number((seconds / size).toPrecision(2)), unit };
}

// ---- Einstein relation: a cloud under a push --------------------------------------------

export const PUSH = {
  radius: 0.5e-6,
  grains: 800,
  /** s */
  time: 60,
  duration: 12,
  seed: 1952,
  /** fN */
  force: { min: 0, max: 4, start: 2 },
  /** mPa·s */
  viscosity: { min: 1, max: 5, start: 1 },
  temperature: { min: 275, max: 350, start: 293 },
  /** µm */
  window: [-25, 50],
  bin: 2.5,
} as const;

/** Mobility of a sphere, speed per force, m/(N·s). */
export const sphereMobility = (viscosity: number, radius: number): number => 1 / (6 * Math.PI * viscosity * radius);

/** D = μkT, m²/s. */
export const einsteinD = (mobility: number, T: number): number => mobility * BOLTZMANN_CONSTANT * T;

/** Random part of each grain's place at every whole second, for D = 1/2 (steps of unit spread); [second][grain]. */
export function unitKicks(): Float32Array[] {
  const rng = createRng(PUSH.seed);
  const rows = [new Float32Array(PUSH.grains)];
  for (let s = 1; s <= PUSH.time; s++) rows.push(rows[s - 1].map((x) => x + gaussian(rng)));
  return rows;
}

/** Places of all grains at time t, m: the push moves them together, the kicks spread them. */
export function cloudAt(kicks: readonly Float32Array[], t: number, mobility: number, force: number, D: number): number[] {
  const i = Math.min(Math.floor(t), PUSH.time - 1);
  const f = t - i;
  const step = rmsAlongAxis(D, 1);
  const drift = mobility * force * t;
  return Array.from(kicks[i], (x, g) => drift + step * (x + f * (kicks[i + 1][g] - x)));
}

/** What a microscope would find: mean place, spread about it, and D from the spread. */
export function readCloud(places: readonly number[], t: number): { mean: number; spread: number; D: number } {
  const mean = places.reduce((a, b) => a + b, 0) / places.length;
  const variance = places.reduce((a, b) => a + (b - mean) ** 2, 0) / places.length;
  return { mean, spread: Math.sqrt(variance), D: t > 0 ? variance / (2 * t) : NaN };
}
