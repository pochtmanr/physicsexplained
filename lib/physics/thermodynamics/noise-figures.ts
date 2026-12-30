/**
 * Maths of FIG.23a and FIG.23b (FluctuationScalingScene, JohnsonNyquistScene).
 *
 * Both traces come from the seeded generator, so they are the same on every
 * visit and do not depend on the frame rate. A control only rescales or filters
 * a trace; it never draws new random numbers.
 *
 * SI units throughout, unless a name says otherwise.
 */

import { BOLTZMANN_CONSTANT, PLANCK_CONSTANT } from "../constants";
import { createRng, gaussian } from "./random";
import { johnsonNyquistVoltageSquared } from "./fluctuations";

// ---- FIG.23a: the energy of N atoms in contact with a heat bath -------------

export const ENERGY_TRACE = {
  /** Length of the trace, in relaxation times. */
  duration: 60,
  /** Samples per relaxation time. */
  perTime: 10,
  temperature: 300,
  /** log10 of the number of atoms. */
  logN: { min: 2, max: 23, start: 2 },
  seed: 1904,
} as const;

/**
 * Deviation of the energy from its mean in units of its standard deviation,
 * for a system that forgets a deviation as e^(−t). Each step is the exact
 * solution of that relaxation with random exchange (Ornstein–Uhlenbeck), so the
 * spread is 1 whatever the step.
 */
export function unitEnergyTrace(run: number): number[] {
  const rng = createRng(ENERGY_TRACE.seed + 7919 * run);
  const keep = Math.exp(-1 / ENERGY_TRACE.perTime);
  const kick = Math.sqrt(1 - keep * keep);
  const out = [gaussian(rng)];
  for (let i = 1; i <= ENERGY_TRACE.duration * ENERGY_TRACE.perTime; i++) out.push(keep * out[i - 1] + kick * gaussian(rng));
  return out;
}

/** Root mean square of the samples up to and including index `last` (about the known mean 0). */
export function rmsUpTo(samples: ArrayLike<number>, last: number): number {
  const n = Math.min(Math.max(0, Math.floor(last)), samples.length - 1);
  let sum = 0;
  for (let i = 0; i <= n; i++) sum += samples[i] ** 2;
  return Math.sqrt(sum / (n + 1));
}

// ---- FIG.23b: thermal noise of a resistor on an oscilloscope ----------------

export const NOISE_TRACE = {
  /** The screen shows this much time, s. */
  window: 2e-3,
  /** The noise is built from waves that fit a longer time a whole number of times, s. */
  period: 10e-3,
  /** Points across the screen: five for the shortest wave of the widest band. */
  points: 1000,
  temperature: { min: 4, max: 600, start: 300 },
  /** log10 of the resistance in ohms. */
  logR: { min: 2, max: 6, start: 4 },
  /** log10 of the bandwidth in hertz. */
  logBand: { min: 3, max: 5, start: 4 },
  seed: 1928,
} as const;

/**
 * Noise of unit mean square per wave, in the band from 0 to `bandwidth`: the sum
 * of all waves of frequency k/period up to the bandwidth, each with two
 * independent Gaussian amplitudes. A wider band adds waves and leaves the slower
 * ones as they were. Multiply by √(4k_BTR/period) to get volts.
 */
export function unitNoise(bandwidth: number, run: number): Float64Array {
  const { window, period, points, seed } = NOISE_TRACE;
  const rng = createRng(seed + 7919 * run);
  const waves = Math.round(bandwidth * period);
  const out = new Float64Array(points + 1);
  for (let k = 1; k <= waves; k++) {
    const a = gaussian(rng);
    const b = gaussian(rng);
    // cos and sin at equal steps by rotation.
    const step = (2 * Math.PI * k * window) / (period * points);
    const c = Math.cos(step);
    const s = Math.sin(step);
    let x = a;
    let y = b;
    for (let i = 0; i <= points; i++) {
      out[i] += x;
      const next = x * c + y * s;
      y = y * c - x * s;
      x = next;
    }
  }
  return out;
}

/** Volts per unit of `unitNoise`: the root mean square voltage of a single wave. */
export const voltsPerWave = (T: number, R: number): number =>
  Math.sqrt(johnsonNyquistVoltageSquared(T, R, 1 / NOISE_TRACE.period));

/** Half the height of the screen: the next of 1, 2, 5, 10, … at or above x. */
export function scopeRange(x: number): number {
  const power = 10 ** Math.floor(Math.log10(x) + 1e-9);
  return ([1, 2, 5].find((n) => n * power >= x * (1 - 1e-9)) ?? 10) * power;
}

/** Frequency at which hf equals k_BT, Hz: well below it the noise is 4k_BTR per hertz. */
export const thermalFrequency = (T: number): number => (BOLTZMANN_CONSTANT * T) / PLANCK_CONSTANT;

/** Mean square thermal noise of a mode-by-mode quantum resistor per hertz, V²/Hz (Nyquist 1928, last equation). */
export function noisePerHertz(T: number, R: number, f: number): number {
  const x = f / thermalFrequency(T);
  const classical = johnsonNyquistVoltageSquared(T, R, 1);
  return x === 0 ? classical : (classical * x) / Math.expm1(x);
}

// ---- The grain of the text: mobility, memory and D --------------------------

/** Mobility of a ball in a viscous liquid, speed per force: 1/(6πηr), m/(N·s). */
export const stokesMobility = (eta: number, r: number): number => 1 / (6 * Math.PI * eta * r);

/** Time in which a particle of mass m forgets its velocity, s. */
export const velocityMemory = (m: number, mobility: number): number => m * mobility;
