/**
 * Maths of the figures and problems of FIG.27, The Ising Model. The model
 * itself (energies, single flips, Onsager's magnetisation) is in `ising.ts`.
 *
 * Units throughout: energies in J, temperatures in J/k_B, lengths in sites.
 * One sweep is as many attempted flips as there are spins. React-free.
 */
import { TC_2D, acceptanceProbability, createIsingState, type IsingState } from "./ising";
import { createLattice2D } from "./lattice";
import { createRng, type Rng } from "./random";

function positive(temperature: number): void {
  if (!(temperature > 0)) throw new RangeError("temperature must be positive");
}

// ── The chain, exactly ──────────────────────────────────────────────────────

/** Correlation length of the chain, ξ = −1/ln tanh(J/k_BT). */
export function chainCorrelationLength(temperature: number): number {
  positive(temperature);
  return -1 / Math.log(Math.tanh(1 / temperature));
}

/** Share of bonds that hold a wall in a long chain, 1/(1 + e^{2J/k_BT}). */
export function chainWallShare(temperature: number): number {
  positive(temperature);
  return 1 / (1 + Math.exp(2 / temperature));
}

/** Root mean square magnetisation per spin of a ring much longer than ξ, √(e^{2J/k_BT}/N). */
export function chainRmsMagnetization(temperature: number, spins: number): number {
  positive(temperature);
  return Math.min(1, Math.sqrt(Math.exp(2 / temperature) / spins));
}

/** Sweeps in which the magnetisation of the chain decays by e under Glauber's rule, 1/(1 − tanh(2J/k_BT)). */
export function chainRelaxationSweeps(temperature: number): number {
  positive(temperature);
  return 1 / (1 - Math.tanh(2 / temperature));
}

/** Number of walls on a ring: neighbours that disagree. Always even. */
export function countWalls(spins: ArrayLike<number>): number {
  let walls = 0;
  for (let i = 0; i < spins.length; i++) if (spins[i] !== spins[(i + 1) % spins.length]) walls++;
  return walls;
}

// ── A wall: what it costs and what its freedom gains ────────────────────────

/** Free energy of one wall in a chain that offers N places, ΔF = 2J − k_BT ln N. */
export function chainWallFreeEnergy(temperature: number, places: number): number {
  return 2 - temperature * Math.log(places);
}

/** Number of places at which that free energy passes zero, e^{2J/k_BT}. */
export function chainBalanceLength(temperature: number): number {
  positive(temperature);
  return Math.exp(2 / temperature);
}

/**
 * Growth constant of closed paths on the square lattice that never touch
 * themselves: their number grows as this to the power of their length.
 */
export const LOOP_GROWTH = 2.638;

/** Leading free energy of a closed wall of ℓ steps, ΔF = ℓ (2J − k_BT ln µ). */
export function loopWallFreeEnergy(temperature: number, steps: number): number {
  return steps * (2 - temperature * Math.log(LOOP_GROWTH));
}

/** Temperature at which that estimate changes sign, 2/ln µ. The true T_c is 2.269. */
export const LOOP_BALANCE_TEMPERATURE = 2 / Math.log(LOOP_GROWTH);

// ── The square lattice, exactly ─────────────────────────────────────────────

/**
 * Correlation length of the square lattice along an axis: 1/(ln coth K − 2K)
 * above T_c and half that expression's size below it, with K = J/k_BT.
 */
export function squareCorrelationLength(temperature: number): number {
  positive(temperature);
  const k = 1 / temperature;
  const inverse = Math.log(1 / Math.tanh(k)) - 2 * k;
  if (Math.abs(inverse) < 1e-12) return Infinity;
  return inverse > 0 ? 1 / inverse : -1 / (2 * inverse);
}

export type SquareRegime = "ordered" | "critical" | "disordered";

/** "critical" while the correlation length is more than a quarter of the lattice. */
export function squareRegime(temperature: number, side: number): SquareRegime {
  if (squareCorrelationLength(temperature) > side / 4) return "critical";
  return temperature < TC_2D ? "ordered" : "disordered";
}

/** Mean |m| of N spins that point at random, √(2/πN). */
export const randomResidue = (spins: number) => Math.sqrt(2 / (Math.PI * spins));

// ── Fast simulation at zero field ───────────────────────────────────────────

/** One sweep of a state at zero field and J = 1, with the flip chances looked up instead of computed. */
export function sweepAt(state: IsingState, temperature: number, rng: Rng): void {
  const { spins, neighbors, coordination, size } = state;
  const chance = new Float64Array(2 * coordination + 1);
  for (let s = -coordination; s <= coordination; s++) {
    chance[s + coordination] = acceptanceProbability(2 * s, temperature);
  }
  for (let n = 0; n < size; n++) {
    const i = Math.floor(rng() * size);
    let agreement = 0;
    for (let k = 0; k < coordination; k++) agreement += spins[neighbors[i * coordination + k]];
    agreement *= spins[i];
    if (rng() >= chance[agreement + coordination]) continue;
    spins[i] = -spins[i];
    state.energy += 2 * agreement;
    state.magnetization += 2 * spins[i];
  }
}

// ── The cooling run of FIG.27d ──────────────────────────────────────────────

export const COOLING = {
  hottest: 4,
  coldest: 0.8,
  points: 41,
  /** Sweeps at each temperature that are thrown away, and those that are averaged. */
  settle: 200,
  measure: 600,
} as const;

export const COOLING_TEMPERATURES: readonly number[] = Array.from(
  { length: COOLING.points },
  (_, i) => COOLING.hottest - (i * (COOLING.hottest - COOLING.coldest)) / (COOLING.points - 1),
);

/** A lattice cooled step by step, with the mean |m| found at each temperature. */
export interface CoolingRun {
  /** Mean |m| for the temperatures finished so far, hottest first. */
  readonly means: number[];
  readonly spins: number;
  isDone(): boolean;
  /** Continue by whole sweeps. The result does not depend on how they are grouped. */
  advance(sweeps: number): void;
}

export function createCoolingRun(side: number, seed: number): CoolingRun {
  const rng = createRng(seed);
  const state = createIsingState(createLattice2D(side, side), { j: 1, h: 0, temperature: COOLING.hottest }, rng);
  const means: number[] = [];
  let done = 0;
  let sum = 0;
  const isDone = () => means.length >= COOLING.points;
  return {
    means,
    spins: state.size,
    isDone,
    advance(sweeps) {
      for (let s = 0; s < sweeps && !isDone(); s++) {
        sweepAt(state, COOLING_TEMPERATURES[means.length], rng);
        done++;
        if (done > COOLING.settle) sum += Math.abs(state.magnetization) / state.size;
        if (done === COOLING.settle + COOLING.measure) {
          means.push(sum / COOLING.measure);
          done = 0;
          sum = 0;
        }
      }
    },
  };
}
