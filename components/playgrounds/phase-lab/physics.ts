/**
 * The magnet bench: a two-dimensional Ising model on a square lattice whose
 * edges join, with its own Monte Carlo step, and the exact results it can be
 * held against.
 *
 *     E = −J Σ s_i s_j − h Σ s_i,   s = ±1, each pair of neighbours once
 *
 * Units: J = 1 and k_B = 1, so temperatures are in J/k_B, and energies and
 * the field in J.
 *
 * The step is the heat bath: pick a site at random, forget its spin and set it
 * up with the Boltzmann probability its four neighbours and the field give.
 * It obeys detailed balance, so the lattice settles into thermal equilibrium.
 */
import { TC_2D, onsagerMagnetization } from "@/lib/physics/thermodynamics/ising";
import { createRng, type Rng } from "@/lib/physics/thermodynamics/random";

/** Critical temperature of the endless lattice without a field, 2/ln(1 + √2). */
export const CRITICAL = TC_2D;

export const SIZE_IDS = ["16", "32", "64", "128"] as const;
export type SizeId = (typeof SIZE_IDS)[number];
export const START_IDS = ["random", "up"] as const;
export type StartId = (typeof START_IDS)[number];

export interface MagnetSetup {
  size: SizeId;
  start: StartId;
  /** J/k_B */
  temperature: number;
  /** J */
  field: number;
}

/** Probability that the heat bath sets a spin up, for the sum of its four neighbours. */
export function upChance(neighbours: number, temperature: number, field: number): number {
  return 1 / (1 + Math.exp((-2 * (neighbours + field)) / temperature));
}

/** Complete elliptic integral of the first kind K(k), by the arithmetic–geometric mean. */
export function ellipticK(k: number): number {
  let a = 1;
  let b = Math.sqrt(1 - k * k);
  for (let i = 0; i < 40 && Math.abs(a - b) > 1e-15 * a; i++) [a, b] = [(a + b) / 2, Math.sqrt(a * b)];
  return Math.PI / (2 * a);
}

/** Onsager's energy per spin of the endless lattice without a field, in J. It is −√2 at the critical temperature. */
export function exactEnergy(temperature: number): number {
  const x = 2 / temperature;
  const factor = 2 * Math.tanh(x) ** 2 - 1;
  const coth = 1 / Math.tanh(x);
  // The factor vanishes at the critical point faster than K grows.
  if (Math.abs(factor) < 1e-12) return -coth;
  const k = Math.min(1 - 1e-16, (2 * Math.sinh(x)) / Math.cosh(x) ** 2);
  return -coth * (1 + (2 / Math.PI) * factor * ellipticK(k));
}

/** Spontaneous magnetisation of the endless lattice without a field, 0 to 1. */
export const exactMagnetisation = onsagerMagnetization;

export interface Sample {
  sweep: number;
  /** Magnetisation per spin, −1 to 1. */
  m: number;
  /** Energy per spin, J. */
  e: number;
}

/** Samples kept, one a sweep. */
export const KEPT = 800;
/** Sweeps before the first mean is formed. */
export const FIRST_WINDOW = 32;
const SEED = 20261230;

interface Sums {
  count: number;
  m: number;
  absM: number;
  e: number;
}
const noSums = (): Sums => ({ count: 0, m: 0, absM: 0, e: 0 });

export class Magnet {
  /** Spins along an edge, a power of two. */
  readonly L: number;
  /** +1 up, −1 down, row by row. */
  readonly spins: Int8Array;
  /** Sum of all spins. */
  total = 0;
  /** Sum of s_i s_j over all pairs of neighbours. */
  bonds = 0;
  sweeps = 0;
  temperature: number;
  field: number;
  readonly record: Sample[] = [];
  private tries = 0;
  private owed = 0;
  private readonly rng: Rng;
  private chance: number[] = [];
  /**
   * Means over the later part of the run since the last change: whenever that
   * run has doubled, the older half is dropped, so the approach to equilibrium
   * goes out of the mean.
   */
  private older = noSums();
  private newer = noSums();
  private window = FIRST_WINDOW;

  constructor(setup: MagnetSetup, seed = SEED) {
    this.L = Number(setup.size);
    this.rng = createRng(seed);
    this.spins = new Int8Array(this.L * this.L);
    for (let i = 0; i < this.spins.length; i++) this.spins[i] = setup.start === "up" || this.rng() < 0.5 ? 1 : -1;
    this.temperature = setup.temperature;
    this.field = setup.field;
    this.configure(setup);
    [this.total, this.bonds] = this.count();
    this.sample(false);
  }

  /** Changes the bath or the field; the spins stay as they are. */
  configure({ temperature, field }: Pick<MagnetSetup, "temperature" | "field">): void {
    this.temperature = temperature;
    this.field = field;
    this.chance = [-4, -2, 0, 2, 4].map((n) => upChance(n, temperature, field));
    this.older = noSums();
    this.newer = noSums();
    this.window = FIRST_WINDOW;
  }

  /** Sum of the four neighbours of site i. */
  neighbours(i: number): number {
    const { L, spins } = this;
    const mask = L - 1;
    const x = i & mask;
    const row = i - x;
    const end = spins.length - 1;
    return spins[row + ((x + 1) & mask)] + spins[row + ((x - 1) & mask)] + spins[(i + L) & end] + spins[(i - L) & end];
  }

  /** One step of the heat bath at a site chosen at random. */
  step(): void {
    const i = Math.floor(this.rng() * this.spins.length);
    const around = this.neighbours(i);
    const next = this.rng() < this.chance[(around + 4) >> 1] ? 1 : -1;
    const change = next - this.spins[i];
    if (change === 0) return;
    this.spins[i] = next;
    this.total += change;
    this.bonds += change * around;
  }

  /** Moves on by `sweeps`, whole or not: a sweep is one step per spin on average. */
  advance(sweeps: number): void {
    const N = this.spins.length;
    this.owed += sweeps * N;
    while (this.owed >= 1) {
      this.owed--;
      this.step();
      if (++this.tries === N) {
        this.tries = 0;
        this.sweeps++;
        this.sample(true);
      }
    }
  }

  /** Magnetisation per spin. */
  m(): number {
    return this.total / this.spins.length;
  }

  /** Energy per spin, J. */
  e(): number {
    return -(this.bonds + this.field * this.total) / this.spins.length;
  }

  /** Means since the lattice had time to settle, or null while it has not. */
  means(): { m: number; absM: number; e: number; sweeps: number } | null {
    const count = this.older.count + this.newer.count;
    if (this.older.count === 0) return null;
    const mean = (key: "m" | "absM" | "e") => (this.older[key] + this.newer[key]) / count;
    return { m: mean("m"), absM: mean("absM"), e: mean("e"), sweeps: count };
  }

  /** Both sums counted afresh: what `total` and `bonds` must equal. */
  count(): [total: number, bonds: number] {
    let total = 0;
    let twice = 0;
    this.spins.forEach((s, i) => {
      total += s;
      twice += s * this.neighbours(i);
    });
    return [total, twice / 2];
  }

  private sample(add: boolean): void {
    const m = this.m();
    const e = this.e();
    this.record.push({ sweep: this.sweeps, m, e });
    if (this.record.length > KEPT) this.record.shift();
    if (!add) return;
    if (this.newer.count === this.window) {
      // From the second window on, each new one is as long as all before it.
      if (this.older.count > 0) this.window *= 2;
      this.older = this.newer;
      this.newer = noSums();
    }
    this.newer.count++;
    this.newer.m += m;
    this.newer.absM += Math.abs(m);
    this.newer.e += e;
  }
}
