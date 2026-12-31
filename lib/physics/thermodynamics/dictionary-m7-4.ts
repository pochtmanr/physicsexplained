/**
 * Maths of the figures that the dictionary articles of wave 7, term set 4, use:
 * all states of a 4 × 4 Ising lattice, the magnetisation curves of four metals,
 * an Ising lattice in a swept field, silver atoms in Stern and Gerlach's magnet,
 * a second magnet at an angle, and π from random points.
 *
 * Ising units: energies in J, temperatures in J/k_B. Everything else is SI.
 * React-free.
 */
import { ATOMIC_MASS_UNIT, BOHR_MAGNETON, BOLTZMANN_CONSTANT } from "../constants";
import { acceptanceProbability, createIsingState, type IsingState } from "./ising";
import { createLattice2D } from "./lattice";
import { createRng, type Rng } from "./random";

// ── Ising model: every state of a 4 × 4 lattice ─────────────────────────────

export const TINY = { side: 4, spins: 16, bonds: 32, states: 65536 } as const;

/** Energy in J of a pattern of 16 spins, bit i set for up; opposite edges are joined. */
export function tinyEnergy(pattern: number): number {
  let unequal = 0;
  for (let y = 0; y < 4; y++) {
    for (let x = 0; x < 4; x++) {
      const s = (pattern >> (4 * y + x)) & 1;
      unequal += s ^ ((pattern >> (4 * y + ((x + 1) % 4))) & 1);
      unequal += s ^ ((pattern >> (4 * ((y + 1) % 4) + x)) & 1);
    }
  }
  return 2 * unequal - TINY.bonds;
}

/** Average of the 16 spins. */
export function tinyMagnetization(pattern: number): number {
  let up = 0;
  for (let i = 0; i < TINY.spins; i++) up += (pattern >> i) & 1;
  return (2 * up - TINY.spins) / TINY.spins;
}

export interface EnergyClass {
  energy: number;
  /** How many of the 65 536 states have it. */
  states: number;
  /** Sum of |m| over those states. */
  order: number;
}

let classes: readonly EnergyClass[] | null = null;

/** Counts all 65 536 states once, grouped by energy, lowest first. */
export function tinyClasses(): readonly EnergyClass[] {
  if (classes) return classes;
  const byEnergy = new Map<number, EnergyClass>();
  for (let p = 0; p < TINY.states; p++) {
    const energy = tinyEnergy(p);
    const found = byEnergy.get(energy) ?? { energy, states: 0, order: 0 };
    found.states++;
    found.order += Math.abs(tinyMagnetization(p));
    byEnergy.set(energy, found);
  }
  return (classes = [...byEnergy.values()].sort((a, b) => a.energy - b.energy));
}

/** Boltzmann's chance of each energy at a temperature, the mean energy and the mean |m|. */
export function tinyThermal(temperature: number): { chances: number[]; energy: number; order: number } {
  if (!(temperature > 0)) throw new RangeError("temperature must be positive");
  const all = tinyClasses();
  // Measured from the lowest energy, so that no exponential overflows.
  const factors = all.map((c) => Math.exp(-(c.energy + TINY.bonds) / temperature));
  const z = all.reduce((sum, c, i) => sum + c.states * factors[i], 0);
  const chances = all.map((c, i) => (c.states * factors[i]) / z);
  return {
    chances,
    energy: all.reduce((sum, c, i) => sum + c.energy * chances[i], 0),
    order: all.reduce((sum, c, i) => sum + (c.order * factors[i]) / z, 0),
  };
}

// ── Ferromagnets: spontaneous magnetisation of four metals ──────────────────

/**
 * Curie temperature in K, and the exponent a of the curve m^a + (T/T_c)^a = 1
 * that follows the measurements (arXiv:2604.03704). Cobalt's T_c is quoted
 * between 1388 and 1400 K.
 */
export const METALS = {
  iron: { curie: 1043, shape: 3.0 },
  cobalt: { curie: 1388, shape: 2.7 },
  nickel: { curie: 627, shape: 2.7 },
  gadolinium: { curie: 292, shape: 2.05 },
} as const;
export type Metal = keyof typeof METALS;

/** Magnetisation of a domain as a share of its value at absolute zero. */
export function domainMagnetization(metal: Metal, kelvin: number): number {
  const { curie, shape } = METALS[metal];
  if (kelvin >= curie) return 0;
  return (1 - (Math.max(0, kelvin) / curie) ** shape) ** (1 / shape);
}

// ── Ferromagnet: a lattice in a field that swings ───────────────────────────

export const FIELD_SWEEP = {
  side: 64,
  /** Largest field, in J per spin. */
  peak: 1.5,
  /** Sweeps over the lattice in one full swing of the field. */
  period: 2400,
  /** The field first rises from zero (a quarter swing), then makes this many full swings. */
  swings: 1.25,
  /** Sweeps between two samples of the curve. */
  every: 6,
} as const;

/** The field after a number of sweeps: up from zero, then down and up in straight lines. */
export function sweptField(sweeps: number): number {
  const phase = (sweeps / FIELD_SWEEP.period) % 1;
  const wave = phase < 0.25 ? 4 * phase : phase < 0.75 ? 2 - 4 * phase : 4 * phase - 4;
  return FIELD_SWEEP.peak * wave;
}

/** One sweep of single flips by Glauber's rule in a field, J = 1. */
export function sweepInField(state: IsingState, temperature: number, field: number, rng: Rng): void {
  const { spins, neighbors, coordination, size } = state;
  // Chance to flip, by spin (down, up) and by the sum over its neighbours.
  const chance = [-1, 1].map((s) =>
    Float64Array.from({ length: 2 * coordination + 1 }, (_, k) =>
      acceptanceProbability(2 * s * (k - coordination + field), temperature),
    ),
  );
  for (let n = 0; n < size; n++) {
    const i = Math.floor(rng() * size);
    let sum = 0;
    for (let k = 0; k < coordination; k++) sum += spins[neighbors[i * coordination + k]];
    if (rng() >= chance[spins[i] === 1 ? 1 : 0][sum + coordination]) continue;
    spins[i] = -spins[i];
    state.magnetization += 2 * spins[i];
  }
}

export interface FieldRun {
  readonly state: IsingState;
  readonly samples: { field: number; m: number }[];
  /** Magnetisation when the field last passed zero, and the field at which m last changed its sign. */
  remanence: number | null;
  coercive: number | null;
  field: number;
  isDone(): boolean;
  advance(sweeps: number, temperature: number): void;
}

/** A lattice that starts without a magnetisation, in a field that swings between ±peak. */
export function createFieldRun(seed: number): FieldRun {
  const rng = createRng(seed);
  const state = createIsingState(createLattice2D(FIELD_SWEEP.side, FIELD_SWEEP.side), { j: 1, h: 0, temperature: 1 }, rng);
  const total = FIELD_SWEEP.period * FIELD_SWEEP.swings;
  let done = 0;
  const run: FieldRun = {
    state,
    samples: [{ field: 0, m: state.magnetization / state.size }],
    remanence: null,
    coercive: null,
    field: 0,
    isDone: () => done >= total,
    advance(sweeps, temperature) {
      for (let s = 0; s < sweeps && done < total; s++) {
        const [fieldBefore, before] = [run.field, state.magnetization];
        run.field = sweptField(++done);
        sweepInField(state, temperature, run.field, rng);
        // The first rise from zero is not part of the loop.
        if (done > FIELD_SWEEP.period / 4) {
          if (fieldBefore * run.field <= 0 && fieldBefore !== 0) run.remanence = Math.abs(state.magnetization) / state.size;
          if (before * state.magnetization <= 0 && before !== 0) run.coercive = Math.abs(run.field);
        }
        if (done % FIELD_SWEEP.every === 0) run.samples.push({ field: run.field, m: state.magnetization / state.size });
      }
    },
  };
  return run;
}

// ── Spin: silver atoms in Stern and Gerlach's magnet ────────────────────────

/** The apparatus of 1922 (Friedrich and Herschbach 2003); 107.87 u is the mass of a silver atom. */
export const STERN_GERLACH = {
  kelvin: 1273,
  magnet: 0.035,
  slit: 3e-5,
  mass: 107.87 * ATOMIC_MASS_UNIT,
  moment: BOHR_MAGNETON,
} as const;

/** Height reached at the end of the magnet by an atom of speed v whose magnet points along the field, in metres. */
export function beamDeflection(gradient: number, speed: number): number {
  const { moment, mass, magnet } = STERN_GERLACH;
  return (moment * gradient * magnet ** 2) / (2 * mass * speed ** 2);
}

/** The same for the thermal speed √(2kT/m). An atom with x times its energy is deflected x times less. */
export function thermalDeflection(gradient: number): number {
  const { moment, magnet, kelvin } = STERN_GERLACH;
  return (moment * gradient * magnet ** 2) / (4 * BOLTZMANN_CONSTANT * kelvin);
}

/** Median of the energy in a beam, in units of kT: half the atoms are deflected more than 1/1.678 of the above. */
export const MEDIAN_BEAM_ENERGY = 1.67835;

/** Distance between the middles of the two traces, in metres. */
export const traceSplitting = (gradient: number) => (2 * thermalDeflection(gradient)) / MEDIAN_BEAM_ENERGY;

export interface BeamAtom {
  /** Energy in units of kT. In a beam its density is x e^{−x}. */
  energy: number;
  /** Place in the slit, −½ to ½ of its width. */
  slit: number;
  /** Direction of a free little magnet: cosine of its angle to the field, −1 to 1. */
  tilt: number;
  /** Place along the trace on the plate, 0 to 1. */
  along: number;
}

export function beamAtoms(count: number, seed: number): readonly BeamAtom[] {
  const rng = createRng(seed);
  return Array.from({ length: count }, () => ({
    energy: -Math.log(1 - rng()) - Math.log(1 - rng()),
    slit: rng() - 0.5,
    tilt: 2 * rng() - 1,
    along: rng(),
  }));
}

export type BeamRule = "spin" | "arrows";

/** Where an atom lands, in metres from the middle. Spin allows only the two ends of the scale of tilts. */
export function landing(atom: BeamAtom, gradient: number, rule: BeamRule): number {
  const share = rule === "arrows" ? atom.tilt : atom.tilt < 0 ? -1 : 1;
  return atom.slit * STERN_GERLACH.slit + (share * thermalDeflection(gradient)) / atom.energy;
}

// ── Spin: a second magnet at an angle ───────────────────────────────────────

/** Chance that an atom found "up" by one magnet is found "up" by a magnet turned by θ, cos²(θ/2). */
export const upChance = (degrees: number) => Math.cos((degrees * Math.PI) / 360) ** 2;

/** A list of atoms, each with a random number that settles its result at every angle. */
export function spinDraws(count: number, seed: number): readonly number[] {
  const rng = createRng(seed);
  return Array.from({ length: count }, () => rng());
}

// ── Monte Carlo: π from random points ───────────────────────────────────────

export const PI_POINTS = 10000;

export interface PiRun {
  x: Float64Array;
  y: Float64Array;
  /** Number of the first n points that lie inside the quarter circle, for n = 0 … PI_POINTS. */
  inside: Int32Array;
}

export function piRun(seed: number, count: number = PI_POINTS): PiRun {
  const rng = createRng(seed);
  const run: PiRun = { x: new Float64Array(count), y: new Float64Array(count), inside: new Int32Array(count + 1) };
  for (let i = 0; i < count; i++) {
    run.x[i] = rng();
    run.y[i] = rng();
    run.inside[i + 1] = run.inside[i] + (run.x[i] ** 2 + run.y[i] ** 2 < 1 ? 1 : 0);
  }
  return run;
}

export const piEstimate = (run: PiRun, n: number) => (n > 0 ? (4 * run.inside[n]) / n : 0);

/** Standard error of that estimate, √(π(4 − π)/N) ≈ 1.64/√N. */
export const piError = (n: number) => Math.sqrt((Math.PI * (4 - Math.PI)) / n);
