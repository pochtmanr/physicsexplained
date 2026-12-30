/**
 * Maths of the dictionary figures of wave 6, term set 3: fluctuation,
 * fluctuation–dissipation theorem, Johnson noise, Bose–Einstein and
 * Fermi–Dirac distribution. React-free, SI unless a name says otherwise.
 * Random figures use the seeded generator, so they are the same on every visit.
 */
import { BOLTZMANN_CONSTANT, ELECTRON_VOLT, PLANCK_CONSTANT, SPEED_OF_LIGHT } from "../constants";
import { boseEinsteinOccupation, fermiDiracOccupation } from "./distributions";
import { stokesMobility } from "./noise-figures";
import { createRng, gaussian } from "./random";

// ── Fluctuation: Westgren's counts of gold particles ───────────────────────

/**
 * Arne Westgren counted colloidal gold particles in a fixed small volume of
 * water every 1.39 s. Printed in S. Chandrasekhar, Rev. Mod. Phys. 15, 1 (1943),
 * p. 50: a sample of one sequence, eq. (392), and the totals, table III. The
 * review gives a mean square deviation of 1.35 for them; its table gives 1.51,
 * which is what `tableMoments` returns.
 */
export const WESTGREN = {
  interval: 1.39,
  mean: 1.428,
  /** Seventy-three counts in a row. */
  sample: [..."2111110221112323000000110010111223345" + "342212132022102221232223222222133422"].map(Number),
  /** How often 0, 1, 2 … particles were counted. */
  totals: [381, 568, 357, 175, 67, 28, 5, 2],
} as const;

/** Chance of counting n when independent particles average `mean`: e^(−ν) νⁿ/n!. */
export function poisson(n: number, mean: number): number {
  let log = -mean;
  for (let i = 1; i <= n; i++) log += Math.log(mean / i);
  return Math.exp(log);
}

/** Mean and mean square deviation of a table of how often 0, 1, 2 … occurred. */
export function tableMoments(totals: readonly number[]): { count: number; mean: number; variance: number } {
  const count = totals.reduce((a, b) => a + b, 0);
  const mean = totals.reduce((a, b, n) => a + n * b, 0) / count;
  const variance = totals.reduce((a, b, n) => a + (n - mean) ** 2 * b, 0) / count;
  return { count, mean, variance };
}

/** Share of the counts that lie in a different column than the law with this mean puts them. */
export function misplacedShare(totals: readonly number[], mean: number): number {
  const all = totals.reduce((a, b) => a + b, 0);
  const inside = totals.reduce((a, b, n) => a + Math.abs(b / all - poisson(n, mean)), 0);
  const beyond = 1 - totals.reduce((a, _b, n) => a + poisson(n, mean), 0);
  return (inside + beyond) / 2;
}

// ── Theorem, figure 1: kicks against drag ──────────────────────────────────

/**
 * Many grains, each shoved at the start. Velocity in units of √(k_BT/m) at
 * 300 K, time in units of the memory mμ of an ordinary drag. `drag` and `kicks`
 * are multiples of the ordinary drag and of the mean square random force that
 * belongs to it: dv = −drag·v dt + √(2·kicks) dW.
 */
export const KICKS = { grains: 400, duration: 12, perTime: 10, shove: 2, liquid: 300, seed: 1951, max: 3 } as const;

/** Standard normal numbers, one row of steps per grain. */
export function kickNoise(): Float64Array {
  const rng = createRng(KICKS.seed);
  return Float64Array.from({ length: KICKS.grains * KICKS.duration * KICKS.perTime }, () => gaussian(rng));
}

/** Velocity of the first grain, and the mean of v² over all grains, at every step. */
export function kickedGrains(noise: Float64Array, drag: number, kicks: number): { one: number[]; meanSquare: number[] } {
  const steps = KICKS.duration * KICKS.perTime;
  const h = 1 / KICKS.perTime;
  const keep = Math.exp(-drag * h);
  const kick = Math.sqrt(drag > 0 ? (kicks * (1 - keep * keep)) / drag : 2 * kicks * h);
  const one: number[] = [KICKS.shove];
  const sums = new Float64Array(steps + 1);
  for (let g = 0; g < KICKS.grains; g++) {
    let v: number = KICKS.shove;
    sums[0] += v * v;
    for (let i = 1; i <= steps; i++) {
      v = keep * v + kick * noise[g * steps + i - 1];
      sums[i] += v * v;
      if (g === 0) one.push(v);
    }
  }
  return { one, meanSquare: Array.from(sums, (s) => s / KICKS.grains) };
}

/** Exact mean of v² at time t. */
export function meanSquareAt(t: number, drag: number, kicks: number): number {
  const start = KICKS.shove ** 2;
  if (drag === 0) return start + 2 * kicks * t;
  const settled = kicks / drag;
  return settled + (start - settled) * Math.exp(-2 * drag * t);
}

/** Temperature the grains settle at, K; null when no drag holds them. */
export const settledTemperature = (drag: number, kicks: number): number | null =>
  drag === 0 ? null : (KICKS.liquid * kicks) / drag;

// ── Theorem, figure 2: a grain in a trap, watched and released ─────────────

/** A grain of radius 0.5 µm held in water by a light trap that pulls back like a spring. */
export const TRAP = {
  radius: 0.5e-6,
  /** Time between two readings of the resting grain, s, and how many there are. */
  dt: 2e-4,
  readings: 120000,
  /** The steady push before the release, N, and the number of releases. */
  push: 0.2e-12,
  releases: 400,
  /** Readings between two points of the curves, and the number of points. */
  every: 8,
  points: 16,
  /** pN/µm, mPa·s and K. */
  stiffness: { min: 1, max: 6, start: 2 },
  viscosity: { min: 0.5, max: 3, start: 1 },
  temperature: { min: 275, max: 370, start: 293 },
  seed: 1957,
} as const;

export interface TrapState {
  /** N/m */
  stiffness: number;
  /** Time in which a displacement fades to 1/e, s. */
  fade: number;
  /** Root mean square displacement at rest, m. */
  rms: number;
}

/** Stiffness in pN/µm, viscosity in mPa·s, T in K. */
export function trapState(stiffness: number, viscosity: number, T: number): TrapState {
  const k = stiffness * 1e-6;
  return {
    stiffness: k,
    fade: 1 / (k * stokesMobility(viscosity * 1e-3, TRAP.radius)),
    rms: Math.sqrt((BOLTZMANN_CONSTANT * T) / k),
  };
}

export const trapNoise = (): { rest: Float64Array; released: Float64Array } => {
  const rng = createRng(TRAP.seed);
  return {
    rest: Float64Array.from({ length: TRAP.readings }, () => gaussian(rng)),
    released: Float64Array.from({ length: TRAP.releases * TRAP.points }, () => gaussian(rng)),
  };
};

/** Displacement of the resting grain at every reading, m: the exact step of a fading displacement with random kicks. */
export function restingGrain(noise: Float64Array, s: TrapState): Float64Array {
  const keep = Math.exp(-TRAP.dt / s.fade);
  const kick = s.rms * Math.sqrt(1 - keep * keep);
  const x = new Float64Array(noise.length);
  x[0] = s.rms * noise[0];
  for (let i = 1; i < x.length; i++) x[i] = keep * x[i - 1] + kick * noise[i];
  return x;
}

/** Mean of x(0)·x(t) divided by k_BT, m/N, at every point of the curve. Uses the resting grain only. */
export function jitterCurve(x: Float64Array, T: number): number[] {
  return Array.from({ length: TRAP.points }, (_, p) => {
    const lag = p * TRAP.every;
    let sum = 0;
    for (let i = 0; i + lag < x.length; i++) sum += x[i] * x[i + lag];
    return sum / (x.length - lag) / (BOLTZMANN_CONSTANT * T);
  });
}

/** Mean displacement after the push ends, divided by the push, m/N. Uses the releases only. */
export function releaseCurve(noise: Float64Array, s: TrapState): number[] {
  const { points, releases, push, dt, every } = TRAP;
  const keep = Math.exp((-dt * every) / s.fade);
  const kick = s.rms * Math.sqrt(1 - keep * keep);
  const sums = new Array<number>(points).fill(0);
  for (let r = 0; r < releases; r++) {
    let x = push / s.stiffness + s.rms * noise[r * points];
    sums[0] += x;
    for (let p = 1; p < points; p++) {
      x = keep * x + kick * noise[r * points + p];
      sums[p] += x;
    }
  }
  return sums.map((v) => v / releases / push);
}

/** What both curves should be, m/N: e^(−t/fade)/stiffness. */
export const trapLaw = (t: number, s: TrapState): number => Math.exp(-t / s.fade) / s.stiffness;

// ── Johnson noise: Johnson's own readings ──────────────────────────────────

/**
 * Points read from the printed graphs of J. B. Johnson, Phys. Rev. 32, 97
 * (1928), to about 1 % of the axis. `resistance`: figure 4, resistance in MΩ
 * against mean square voltage in 10⁻¹² V², at room temperature. `temperature`:
 * figure 6, kelvin against mean square voltage over resistance in 10⁻¹⁸ V²/Ω.
 */
export const JOHNSON_READINGS = {
  resistance: {
    carbon: [[0.101, 1.05], [0.102, 0.98], [0.196, 1.95], [0.358, 3.5], [0.425, 4.1], [0.456, 4.39]],
    wire: [[0.152, 1.61], [0.271, 2.69], [0.37, 3.56], [0.373, 3.37]],
    copperSulphate: [[0.112, 1.18], [0.469, 4.36]],
    salt: [[0.117, 1.15], [0.479, 4.6]],
    chromate: [[0.122, 1.15], [0.454, 4.32]],
    nitrate: [[0.109, 1.1]],
  },
  temperature: {
    r15: [[88, 3.15], [193, 7.08], [295, 10.29], [371, 13.12]],
    r29: [[88, 3.06], [193, 6.81], [295, 10.11], [371, 12.93]],
    r44: [[88, 3.25], [193, 6.64], [296, 10.28], [371, 12.33]],
  },
} as const satisfies Record<string, Record<string, readonly (readonly [number, number])[]>>;
export type JohnsonGraph = keyof typeof JOHNSON_READINGS;

export const johnsonPoints = (graph: JohnsonGraph): (readonly [number, number])[] =>
  Object.values(JOHNSON_READINGS[graph] as Record<string, readonly (readonly [number, number])[]>).flat();

/** Slope of the line through the origin with the smallest typical miss (see `lineMiss`): Σq² ÷ Σq with q = y/x. */
export function bestSlope(points: readonly (readonly [number, number])[]): number {
  const q = points.map(([x, y]) => y / x);
  return q.reduce((a, v) => a + v * v, 0) / q.reduce((a, v) => a + v, 0);
}

/** Typical miss of a line through the origin: root mean square of (reading ÷ line − 1). */
export function lineMiss(points: readonly (readonly [number, number])[], slope: number): number {
  return Math.sqrt(points.reduce((a, [x, y]) => a + (y / (slope * x) - 1) ** 2, 0) / points.length);
}

// ── Bose–Einstein: photons in one wave ─────────────────────────────────────

export const LIGHT_WAVE = {
  /** log10 of the wavelength in metres, and the temperature in kelvin. */
  logWavelength: { min: -6.4, max: -2.5, start: -5 },
  logT: { min: 0.4, max: 3.8, start: 3 },
} as const;

/** Energy of a photon over k_BT. */
export const photonRatio = (wavelength: number, T: number): number =>
  (PLANCK_CONSTANT * SPEED_OF_LIGHT) / (wavelength * BOLTZMANN_CONSTANT * T);

/** Mean number of photons in one wave: the Bose–Einstein law with μ = 0. */
export const meanPhotons = (wavelength: number, T: number): number => boseEinsteinOccupation(photonRatio(wavelength, T));

/** Chance of exactly n bosons in a state that holds `mean` on average: a fixed ratio from each number to the next. */
export const bosonShare = (n: number, mean: number): number => Math.pow(mean / (1 + mean), n) / (1 + mean);

/** Standard deviation of the number of bosons in one state. */
export const bosonSpread = (mean: number): number => Math.sqrt(mean * (mean + 1));

// ── Fermi–Dirac: levels around the chemical potential ──────────────────────

export const FERMI_STEP = {
  /** Energies shown to each side of μ, eV; distance between two levels, eV. */
  reach: 0.4,
  spacing: 0.02,
  /** States drawn at each level. */
  states: 24,
  temperature: { min: 0, max: 2000, start: 300, step: 20 },
  seed: 1926,
} as const;

/** Share of the states filled at `eV` above the chemical potential. At 0 K a step, one half exactly at μ. */
export function filledShare(eV: number, T: number): number {
  if (T <= 0) return eV < 0 ? 1 : eV > 0 ? 0 : 0.5;
  return fermiDiracOccupation((eV * ELECTRON_VOLT) / (BOLTZMANN_CONSTANT * T));
}

/** Energy over which the filled share falls from 90 % to 10 %, eV: 2 ln 9 · k_BT. */
export const stepWidth = (T: number): number => (2 * Math.log(9) * BOLTZMANN_CONSTANT * T) / ELECTRON_VOLT;

export interface FermiLevel {
  eV: number;
  /** One fixed random number per state: filled when it is below the filled share. */
  draws: number[];
}

export function fermiLevels(): FermiLevel[] {
  const { reach, spacing, states, seed } = FERMI_STEP;
  const rng = createRng(seed);
  const n = Math.round(reach / spacing);
  return Array.from({ length: 2 * n + 1 }, (_, i) => ({
    eV: (i - n) * spacing,
    draws: Array.from({ length: states }, () => rng()),
  }));
}
