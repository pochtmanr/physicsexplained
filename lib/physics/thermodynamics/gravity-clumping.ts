/**
 * Particles in a closed box, with and without gravity between them (FIG.32b).
 *
 * Units: the side of the box is 1, the total mass is 1 and k_B = 1, so the
 * "temperature" is the mean kinetic energy per direction, m⟨v²⟩/3, with m = 1/N.
 * Without gravity the particles pass each other and spread out. With it they
 * fall together, and the potential energy they lose becomes motion.
 *
 * The force is softened (Plummer), as in any such simulation, so that two
 * particles that pass very close do not need an extremely small time step.
 * Leapfrog in fixed steps, so the run does not depend on the frame rate.
 */
import { createRng, gaussian } from "./random";

export const PARTICLES = 160;
/** Softening length, box sides. */
export const SOFTENING = 0.05;
/** Length of one step in box units of time. */
export const TIME_STEP = 0.004;
/** Side of the cube in which the particles start: a lump in the middle, or the whole box. */
export const START_SIDES = { lump: 0.5, even: 1 } as const;
export type CloudStart = keyof typeof START_SIDES;
/** Standard deviation of each velocity component at the start. */
export const START_SPREAD = 0.3;
/** Cells along one side of the box for `spatialEntropy`. */
const CELLS = 4;

export interface Cloud {
  /** Positions x₀ y₀ z₀ x₁ …, each from 0 to 1. */
  x: Float64Array;
  /** Velocities in the same order. */
  v: Float64Array;
  /** Steps taken. */
  steps: number;
}

export function startCloud(start: CloudStart, seed = 7): Cloud {
  const rng = createRng(seed);
  const x = new Float64Array(3 * PARTICLES);
  const v = new Float64Array(3 * PARTICLES);
  for (let i = 0; i < x.length; i++) {
    x[i] = 0.5 + (rng() - 0.5) * START_SIDES[start];
    v[i] = gaussian(rng) * START_SPREAD;
  }
  // No drift of the cloud as a whole.
  for (let d = 0; d < 3; d++) {
    let mean = 0;
    for (let i = d; i < v.length; i += 3) mean += v[i] / PARTICLES;
    for (let i = d; i < v.length; i += 3) v[i] -= mean;
  }
  return { x, v, steps: 0 };
}

function accelerations(x: Float64Array, gravity: number): Float64Array {
  const a = new Float64Array(x.length);
  if (gravity === 0) return a;
  const m = gravity / PARTICLES;
  for (let i = 0; i < x.length; i += 3)
    for (let j = i + 3; j < x.length; j += 3) {
      const dx = x[j] - x[i];
      const dy = x[j + 1] - x[i + 1];
      const dz = x[j + 2] - x[i + 2];
      const r2 = dx * dx + dy * dy + dz * dz + SOFTENING * SOFTENING;
      const f = m / (r2 * Math.sqrt(r2));
      a[i] += f * dx; a[i + 1] += f * dy; a[i + 2] += f * dz;
      a[j] -= f * dx; a[j + 1] -= f * dy; a[j + 2] -= f * dz;
    }
  return a;
}

/** Moves the cloud on by one step, in place. `gravity` is G × total mass. */
export function stepCloud(cloud: Cloud, gravity: number): void {
  const { x, v } = cloud;
  const half = TIME_STEP / 2;
  let a = accelerations(x, gravity);
  for (let i = 0; i < x.length; i++) {
    v[i] += a[i] * half;
    x[i] += v[i] * TIME_STEP;
    // The walls throw a particle back with the same speed.
    if (x[i] < 0) { x[i] = -x[i]; v[i] = -v[i]; }
    else if (x[i] > 1) { x[i] = 2 - x[i]; v[i] = -v[i]; }
  }
  a = accelerations(x, gravity);
  for (let i = 0; i < x.length; i++) v[i] += a[i] * half;
  cloud.steps++;
}

/** Kinetic energy of all particles (total mass 1). */
export function kineticEnergy(cloud: Cloud): number {
  let sum = 0;
  for (const v of cloud.v) sum += v * v;
  return sum / (2 * PARTICLES);
}

export function potentialEnergy(cloud: Cloud, gravity: number): number {
  const { x } = cloud;
  let sum = 0;
  for (let i = 0; i < x.length; i += 3)
    for (let j = i + 3; j < x.length; j += 3)
      sum -= 1 / Math.sqrt((x[j] - x[i]) ** 2 + (x[j + 1] - x[i + 1]) ** 2 + (x[j + 2] - x[i + 2]) ** 2 + SOFTENING ** 2);
  return (gravity * sum) / PARTICLES ** 2;
}

/** Mean distance between two particles, box sides. Evenly filled box: 0.66. */
export function meanSeparation(cloud: Cloud): number {
  const { x } = cloud;
  let sum = 0;
  for (let i = 0; i < x.length; i += 3)
    for (let j = i + 3; j < x.length; j += 3) sum += Math.hypot(x[j] - x[i], x[j + 1] - x[i + 1], x[j + 2] - x[i + 2]);
  return (2 * sum) / (PARTICLES * (PARTICLES - 1));
}

/** Entropy per particle that belongs to the places, −Σ p ln p over 64 cells, in k_B. */
export function spatialEntropy(cloud: Cloud): number {
  const counts = new Float64Array(CELLS ** 3);
  const cell = (q: number) => Math.min(CELLS - 1, Math.max(0, Math.floor(q * CELLS)));
  for (let i = 0; i < cloud.x.length; i += 3)
    counts[(cell(cloud.x[i]) * CELLS + cell(cloud.x[i + 1])) * CELLS + cell(cloud.x[i + 2])]++;
  let s = 0;
  for (const n of counts) if (n > 0) s -= (n / PARTICLES) * Math.log(n / PARTICLES);
  return s;
}

/** Entropy per particle that belongs to the speeds, relative to a kinetic energy K₀: (3/2) ln(K/K₀), in k_B. */
export const speedEntropy = (kinetic: number, start: number) => 1.5 * Math.log(kinetic / start);
