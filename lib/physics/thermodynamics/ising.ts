/**
 * FIG.27 THE ISING MODEL — a Monte Carlo simulator, plus the exact results it
 * has to reproduce.
 *
 * The model is almost nothing. Put a variable on each site of a lattice that can
 * take only two values, σ_i = ±1. Let each one interact only with its nearest
 * neighbours, and only through whether they agree:
 *
 *     H = −J Σ_⟨ij⟩ σ_i σ_j − h Σ_i σ_i
 *
 * With J > 0 neighbours want to agree (ferromagnetic); h is an external field.
 * That is the whole specification — no molecules, no forces, no dynamics.
 *
 * From this nothing comes a phase transition, and the history is famous:
 * Wilhelm Lenz proposed it in 1920 and gave it to Ernst Ising in 1922; Ising solved the 1D case in his
 * 1924 thesis, found **no** transition at any T > 0, wrongly guessed the same
 * would hold in higher dimensions, and left the subject. Lars Onsager solved the
 * 2D case without a field exactly in 1944 — one of the hardest calculations ever completed in
 * physics — and found a transition at
 *
 *     T_c = 2J / (k_B ln(1 + √2)) ≈ 2.269 J/k_B
 *
 * (located by Kramers and Wannier in 1941). The magnetisation, announced by
 * Onsager in 1948 and proved by Yang in 1952, vanishes as (T_c − T)^{1/8}. Since the 3D model has no
 * exact solution, simulation is the only way to see it — which is what this
 * module is for.
 *
 * Units: J and h are in energy units, temperature is in units of J/k_B, so
 * k_B = 1 throughout and T = 2.269 means T_c. React-free, typed. The Monte Carlo
 * uses an injected {@link Rng} so runs are reproducible and testable.
 */

import type { Lattice1D, Lattice2D } from "./lattice";
import type { Rng } from "./random";

// ── Exact results ───────────────────────────────────────────────────────────

/**
 * Onsager's critical temperature for the 2D square-lattice Ising model,
 * T_c = 2/ln(1 + √2) ≈ 2.269185, in units of J/k_B.
 */
export const TC_2D = 2 / Math.log(1 + Math.SQRT2);

/** The 2D Ising order-parameter exponent — Onsager's exact β = 1/8. */
export const BETA_2D = 0.125;

/**
 * Onsager's exact spontaneous magnetisation for the 2D square lattice at zero
 * field:
 *
 *     m(T) = [1 − sinh⁻⁴(2J/k_BT)]^{1/8}   for T < T_c,   0 otherwise
 *
 * Two things worth noticing. It is exactly zero above T_c — not small, zero. And
 * just below T_c it rises as (T_c − T)^{1/8}, an eighth-root: a curve with an
 * *infinite* slope at the transition, which is why the onset looks like a wall
 * rather than a ramp.
 *
 * @param temperature T in units of J/k_B (must be positive)
 * @returns spontaneous magnetisation per site, in [0, 1]
 * @throws RangeError for a non-positive temperature
 */
export function onsagerMagnetization(temperature: number): number {
  if (temperature <= 0) throw new RangeError("temperature must be positive");
  if (temperature >= TC_2D) return 0;
  const s = Math.sinh(2 / temperature);
  const inner = 1 - Math.pow(s, -4);
  return inner <= 0 ? 0 : Math.pow(inner, 1 / 8);
}

/**
 * The exact energy per site of the **1D** Ising chain at zero field:
 *
 *     E/N = −J tanh(J/k_BT)
 *
 * Ising's own result, and the reason he abandoned the model. It is smooth and
 * analytic for every T > 0 — no kink, no singularity, no transition. Order only
 * appears at T = 0 exactly. The one-dimensional chain simply cannot hold a
 * magnetisation: a single flipped bond costs a fixed energy 2J but gains
 * entropy that grows with the length of the chain, so at any finite temperature
 * the free energy always prefers to break the order.
 *
 * @param temperature T in units of J/k_B (must be positive)
 * @param j coupling J
 * @throws RangeError for a non-positive temperature
 */
export function ising1dEnergyPerSite(temperature: number, j = 1): number {
  if (temperature <= 0) throw new RangeError("temperature must be positive");
  return -j * Math.tanh(j / temperature);
}

/**
 * The exact zero-field magnetisation of the 1D chain: identically zero for every
 * T > 0. Kept as a function rather than a constant because it is the *claim* of
 * Ising's thesis, and the 1D scene checks its simulation against it.
 */
export function ising1dMagnetization(temperature: number): number {
  if (temperature <= 0) throw new RangeError("temperature must be positive");
  return 0;
}

// ── The simulator ───────────────────────────────────────────────────────────

/** Model parameters. Temperature is in units of J/k_B (k_B = 1). */
export interface IsingParams {
  /** Coupling J. Positive is ferromagnetic (neighbours prefer to agree). */
  j: number;
  /** External field h. */
  h: number;
  /** Temperature in units of J/k_B. Must be positive. */
  temperature: number;
}

/**
 * A live Ising configuration with its running totals.
 *
 * `energy` and `magnetization` are **extensive** (whole-lattice sums) and are
 * updated incrementally as spins flip, never recomputed. That is what makes the
 * simulation fast enough to animate — but it also means a bookkeeping bug would
 * drift silently rather than crash, which is why {@link computeEnergy} exists
 * and why the tests compare the two after thousands of flips.
 */
export interface IsingState {
  spins: Int8Array;
  /** Flat neighbour table, `coordination` entries per site. */
  neighbors: Int32Array;
  coordination: number;
  size: number;
  /** Total energy (all bonds counted once, plus the field term). */
  energy: number;
  /** Total magnetisation, Σσ_i — an integer in [−size, +size]. */
  magnetization: number;
}

/** How to seed a fresh configuration. */
export type IsingStart = "random" | "up" | "down";

/**
 * Create a configuration on a lattice (1D or 2D — only the neighbour table and
 * coordination number differ, which is the whole reason the two cases can share
 * one simulator).
 *
 * @param lattice geometry from `lattice.ts`
 * @param params model parameters (energy is evaluated with these)
 * @param rng random stream, used only for `start: "random"`
 * @param start initial configuration — "random" is a T = ∞ quench, "up"/"down" a
 *   T = 0 one
 */
export function createIsingState(
  lattice: Lattice2D | Lattice1D,
  params: IsingParams,
  rng: Rng,
  start: IsingStart = "random",
): IsingState {
  const size = lattice.size;
  const coordination = lattice.neighbors.length / size;
  const spins = new Int8Array(size);

  for (let i = 0; i < size; i++) {
    spins[i] = start === "random" ? (rng() < 0.5 ? -1 : 1) : start === "up" ? 1 : -1;
  }

  const state: IsingState = {
    spins,
    neighbors: lattice.neighbors,
    coordination,
    size,
    energy: 0,
    magnetization: 0,
  };
  state.energy = computeEnergy(state, params);
  state.magnetization = computeMagnetization(state);
  return state;
}

/**
 * Recompute the total energy from scratch: H = −J Σ_⟨ij⟩ σ_iσ_j − h Σ_i σ_i.
 *
 * The bond sum runs over each *pair* once, so the neighbour-table double count
 * is divided out by two. Used to seed a state and to audit the incremental
 * bookkeeping.
 */
export function computeEnergy(state: IsingState, params: IsingParams): number {
  const { spins, neighbors, coordination, size } = state;
  let bonds = 0;
  for (let i = 0; i < size; i++) {
    const si = spins[i];
    const o = i * coordination;
    for (let k = 0; k < coordination; k++) bonds += si * spins[neighbors[o + k]];
  }
  let field = 0;
  for (let i = 0; i < size; i++) field += spins[i];
  return (-params.j * bonds) / 2 - params.h * field;
}

/** Recompute the total magnetisation from scratch, Σσ_i. */
export function computeMagnetization(state: IsingState): number {
  let m = 0;
  for (let i = 0; i < state.size; i++) m += state.spins[i];
  return m;
}

/** Magnetisation per site, in [−1, 1]. */
export function magnetizationPerSite(state: IsingState): number {
  return state.magnetization / state.size;
}

/** Energy per site. */
export function energyPerSite(state: IsingState): number {
  return state.energy / state.size;
}

/**
 * The energy cost of flipping site `i`.
 *
 * Flipping σ_i → −σ_i reverses the sign of every term it appears in, so the cost
 * is twice its current contribution:
 *
 *     ΔE = 2J σ_i Σ_neighbours σ_j + 2h σ_i
 *
 * Local, O(coordination), and independent of lattice size — the property that
 * makes Monte Carlo on a million sites tractable at all.
 */
export function flipEnergyDelta(
  state: IsingState,
  i: number,
  params: IsingParams,
): number {
  const { spins, neighbors, coordination } = state;
  const si = spins[i];
  const o = i * coordination;
  let sum = 0;
  for (let k = 0; k < coordination; k++) sum += spins[neighbors[o + k]];
  return 2 * params.j * si * sum + 2 * params.h * si;
}

/** Which single-spin update rule to use. */
export type IsingDynamics = "glauber" | "metropolis";

/**
 * The acceptance probability for a proposed flip.
 *
 * - **Glauber**: p = 1/(1 + e^{ΔE/T}). Smooth, always in (0, 1), and the rule
 *   the 2D scene uses — it gives more natural-looking domain motion.
 * - **Metropolis**: p = min(1, e^{−ΔE/T}). Accepts every downhill move outright,
 *   so it equilibrates faster.
 *
 * Both satisfy detailed balance with respect to the Boltzmann distribution, so
 * both sample the same equilibrium ensemble — they differ only in how quickly
 * they get there and in what the path looks like.
 */
export function acceptanceProbability(
  deltaE: number,
  temperature: number,
  dynamics: IsingDynamics = "glauber",
): number {
  if (temperature <= 0) throw new RangeError("temperature must be positive");
  if (dynamics === "metropolis") {
    return deltaE <= 0 ? 1 : Math.exp(-deltaE / temperature);
  }
  return 1 / (1 + Math.exp(deltaE / temperature));
}

/**
 * Attempt one single-spin update at a randomly chosen site, updating the running
 * energy and magnetisation in place if it is accepted.
 *
 * @returns whether the flip was accepted
 */
export function isingStep(
  state: IsingState,
  params: IsingParams,
  rng: Rng,
  dynamics: IsingDynamics = "glauber",
): boolean {
  const i = Math.floor(rng() * state.size);
  const dE = flipEnergyDelta(state, i, params);
  if (rng() >= acceptanceProbability(dE, params.temperature, dynamics)) {
    return false;
  }
  state.spins[i] = -state.spins[i] as -1 | 1;
  state.energy += dE;
  state.magnetization += 2 * state.spins[i];
  return true;
}

/**
 * One Monte Carlo **sweep**: `size` attempted flips, so on average every site is
 * offered a flip once. Sweeps rather than steps are the natural unit of Monte
 * Carlo time, because they are what makes runs on different lattice sizes
 * comparable.
 *
 * @returns the number of accepted flips this sweep
 */
export function isingSweep(
  state: IsingState,
  params: IsingParams,
  rng: Rng,
  dynamics: IsingDynamics = "glauber",
): number {
  let accepted = 0;
  for (let k = 0; k < state.size; k++) {
    if (isingStep(state, params, rng, dynamics)) accepted++;
  }
  return accepted;
}

/**
 * Run `sweeps` sweeps and return the mean |m| per site over the last
 * `measureFraction` of them, discarding the rest as equilibration.
 *
 * Why the absolute value: on a finite lattice below T_c, the system has two
 * equally good ordered states and will occasionally tunnel between them, so the
 * signed mean magnetisation tends to zero given enough time even in a perfectly
 * ordered phase. ⟨|m|⟩ is the standard finite-size stand-in for the spontaneous
 * magnetisation, and it is what the FIG.27d curve plots.
 *
 * @param state configuration, mutated in place
 * @param params model parameters
 * @param rng random stream
 * @param sweeps total sweeps to run
 * @param measureFraction fraction of the run to average over (0, 1]
 * @returns mean |m| per site
 */
export function meanAbsMagnetization(
  state: IsingState,
  params: IsingParams,
  rng: Rng,
  sweeps: number,
  measureFraction = 0.5,
  dynamics: IsingDynamics = "glauber",
): number {
  if (sweeps < 1) throw new RangeError("need at least one sweep");
  if (measureFraction <= 0 || measureFraction > 1) {
    throw new RangeError("measureFraction must be in (0, 1]");
  }
  const measureFrom = Math.floor(sweeps * (1 - measureFraction));
  let acc = 0;
  let n = 0;
  for (let s = 0; s < sweeps; s++) {
    isingSweep(state, params, rng, dynamics);
    if (s >= measureFrom) {
      acc += Math.abs(magnetizationPerSite(state));
      n++;
    }
  }
  return n === 0 ? 0 : acc / n;
}
