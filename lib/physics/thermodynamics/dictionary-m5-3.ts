/**
 * Figures of the dictionary terms rms-speed, most-probable-speed,
 * maxwell-boltzmann-distribution, boltzmann-factor and boltzmann-distribution.
 * Pure TS, SI units, no React.
 */
import { H_BAR, PLANCK_CONSTANT, SPEED_OF_LIGHT, g_SI } from "@/lib/physics/constants";
import { K_B, boltzmannFactor, maxwellBoltzmannSpeed } from "@/lib/physics/thermodynamics/distributions";
import { AMU, vMostProbable } from "@/lib/physics/thermodynamics/maxwell-boltzmann";
import { createRng, gaussian } from "@/lib/physics/thermodynamics/random";

/** Molecular masses, kg. */
export const MASS = {
  "H₂": 2.016 * AMU,
  He: 4.003 * AMU,
  "H₂O": 18.015 * AMU,
  "N₂": 28.01 * AMU,
  Xe: 131.3 * AMU,
} as const;
export type GasName = keyof typeof MASS;

// ── Share of molecules slower than a speed ─────────────────────────────────

/** Share of a gas with speeds from v0 to v1, by Simpson's rule on f(v). */
export function speedShare(v0: number, v1: number, T: number, m: number): number {
  const n = 200;
  const h = (v1 - v0) / n;
  let sum = maxwellBoltzmannSpeed(v0, T, m) + maxwellBoltzmannSpeed(v1, T, m);
  for (let i = 1; i < n; i++) sum += (i % 2 ? 4 : 2) * maxwellBoltzmannSpeed(v0 + i * h, T, m);
  return (sum * h) / 3;
}

// ── rms-speed: square, average, root ───────────────────────────────────────

/** Eight nitrogen molecules at 300 K: the middle speed of each eighth of the gas. */
export function eightSpeeds(): number[] {
  const [T, m] = [300, MASS["N₂"]];
  return Array.from({ length: 8 }, (_, i) => {
    let [lo, hi] = [0, 5 * vMostProbable(T, m)];
    for (let k = 0; k < 50; k++) {
      const mid = (lo + hi) / 2;
      if (speedShare(0, mid, T, m) < (i + 0.5) / 8) lo = mid;
      else hi = mid;
    }
    return (lo + hi) / 2;
  });
}

/** The same speeds, pulled together (spread < 1) or apart, with the same mean. */
export function spreadSpeeds(speeds: readonly number[], spread: number): number[] {
  const mean = average(speeds);
  return speeds.map((v) => mean + spread * (v - mean));
}

export const average = (xs: readonly number[]) => xs.reduce((s, x) => s + x, 0) / xs.length;

export function rmsRecipe(speeds: readonly number[]) {
  const meanSquare = average(speeds.map((v) => v * v));
  return { mean: average(speeds), meanSquare, rms: Math.sqrt(meanSquare) };
}

// ── most-probable-speed: more ways against thinner crowds ──────────────────

/**
 * What a speed 1 % higher changes, as fractions: the room for velocities
 * (∝ v²), the crowding of molecules in it (∝ e^(−mv²/2kT)), and their product.
 */
export function onePercentFaster(v: number, T: number, m: number) {
  const x2 = (v / vMostProbable(T, m)) ** 2;
  const ways = 1.01 ** 2;
  const crowd = Math.exp(-x2 * (1.01 ** 2 - 1));
  return { ways: ways - 1, crowd: crowd - 1, both: ways * crowd - 1 };
}

// ── maxwell-boltzmann-distribution: a census of speeds ─────────────────────

export const CENSUS = { sizes: [100, 1000, 10000, 100000], T: 300, vMax: 1600, seed: 1859 } as const;

/** Speeds of simulated nitrogen molecules: three independent bell-curve components each. */
export function censusSpeeds(count: number): Float64Array {
  const rng = createRng(CENSUS.seed);
  const sigma = Math.sqrt((K_B * CENSUS.T) / MASS["N₂"]);
  const out = new Float64Array(count);
  for (let i = 0; i < count; i++) {
    out[i] = Math.hypot(gaussian(rng, 0, sigma), gaussian(rng, 0, sigma), gaussian(rng, 0, sigma));
  }
  return out;
}

/** How many speeds fall in each range of the given width, from 0 to CENSUS.vMax. */
export function censusCounts(speeds: Float64Array, width: number): number[] {
  const counts = new Array<number>(Math.round(CENSUS.vMax / width)).fill(0);
  for (const v of speeds) {
    const i = Math.floor(v / width);
    if (i < counts.length) counts[i]++;
  }
  return counts;
}

// ── boltzmann-factor: molecules at two heights ─────────────────────────────

/** Height at which the density of a gas at one temperature has fallen to 1/e, m. */
export const scaleHeight = (T: number, m: number) => (K_B * T) / (m * g_SI);

/** Density at a height, compared with the ground. */
export const heightFactor = (h: number, T: number, m: number) => boltzmannFactor(m * g_SI * h, T);

export const AIR = { top: 20000, layer: 1000, points: 1300, seed: 1868 } as const;

/** Places in the column (x from 0 to 1, height in m); one is filled when `mark` is below the factor there. */
export function columnPlaces(): { x: number; h: number; mark: number }[] {
  const rng = createRng(AIR.seed);
  return Array.from({ length: AIR.points }, () => ({ x: rng(), h: rng() * AIR.top, mark: rng() }));
}

// ── boltzmann-distribution: shares that add up to 1 ────────────────────────

/** Energies of the states of three small systems, in units of the step ε. */
export const SYSTEMS = {
  two: [0, 1],
  ladder: [0, 1, 2, 3, 4, 5],
  crowd: [0, 1, 1, 1, 1, 1],
} as const;
export type SystemName = keyof typeof SYSTEMS;

/** Weights, their sum Z and the shares, for energies and kT in the same unit. */
export function stateShares(energies: readonly number[], kT: number) {
  const weights = energies.map((e) => Math.exp(-e / kT));
  const Z = weights.reduce((s, w) => s + w, 0);
  const shares = weights.map((w) => w / Z);
  return { weights, Z, shares, mean: shares.reduce((s, p, i) => s + p * energies[i], 0) };
}

/**
 * Rotational constant of carbon monoxide in its lowest vibration, 1/m:
 * B₀ = Bₑ − αₑ/2 with 1.93128 and 0.017504 cm⁻¹ (NIST WebBook).
 */
export const CO_B0 = 192.2529;
/** hcB/k: the temperature that belongs to the rotation of CO, K. */
export const CO_THETA = (PLANCK_CONSTANT * SPEED_OF_LIGHT * CO_B0) / K_B;
/** Distance between the atoms that this B stands for, m (a check on the constant). */
export const bondLength = (B: number, reducedMass: number) =>
  Math.sqrt(H_BAR / (4 * Math.PI * SPEED_OF_LIGHT * B * reducedMass));

/** Shares of the rotational levels J = 0, 1, 2 … of CO; level J is made of 2J + 1 states. */
export function rotorLevels(T: number) {
  const factors = Array.from({ length: 150 }, (_, J) => Math.exp((-J * (J + 1) * CO_THETA) / T));
  const weights = factors.map((f, J) => (2 * J + 1) * f);
  const Z = weights.reduce((s, w) => s + w, 0);
  const shares = weights.map((w) => w / Z);
  return { factors, shares, Z, top: shares.indexOf(Math.max(...shares)) };
}
