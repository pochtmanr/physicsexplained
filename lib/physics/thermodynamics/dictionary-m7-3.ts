/**
 * Maths of the dictionary figures of wave 7, term set 3: renormalisation group,
 * order parameter, mean-field theory, correlation length. React-free.
 *
 * Ising quantities use J = 1 and k_B = 1, lengths are counted in sites.
 */
import { ISING_3D, MEAN_FIELD, correlationLength } from "./critical";
import { CO2_CRITICAL, SATURATED_FLUIDS } from "./critical-figures";
import { TC_2D, onsagerMagnetization } from "./ising";
import { createRng, type Rng } from "./random";

// ── Square lattices in equilibrium, by clusters ─────────────────────────────

/**
 * One step of Swendsen and Wang's method (1987) on a square lattice whose
 * opposite edges are joined: equal neighbours are tied with chance 1 − e^{−2/T},
 * and every cluster of tied spins is turned or kept at random. It keeps the
 * Boltzmann distribution and stays quick at the critical point.
 */
export function clusterSweep(spins: Int8Array, side: number, temperature: number, rng: Rng): void {
  const size = side * side;
  const tie = 1 - Math.exp(-2 / temperature);
  const parent = new Int32Array(size);
  for (let i = 0; i < size; i++) parent[i] = i;
  const root = (i: number) => {
    while (parent[i] !== i) {
      parent[i] = parent[parent[i]];
      i = parent[i];
    }
    return i;
  };
  const join = (a: number, b: number) => {
    if (spins[a] !== spins[b] || rng() >= tie) return;
    const ra = root(a);
    const rb = root(b);
    if (ra < rb) parent[rb] = ra;
    else parent[ra] = rb;
  };
  for (let y = 0; y < side; y++) {
    for (let x = 0; x < side; x++) {
      const i = y * side + x;
      join(i, y * side + ((x + 1) % side));
      join(i, ((y + 1) % side) * side + x);
    }
  }
  // A root always has the lowest index of its cluster, so it is met first.
  const turn = new Int8Array(size);
  for (let i = 0; i < size; i++) {
    const r = root(i);
    if (r === i) turn[i] = rng() < 0.5 ? -1 : 1;
    spins[i] *= turn[r];
  }
}

/** A typical state of the square lattice at one temperature. */
export function equilibriumSquare(side: number, temperature: number, seed: number, sweeps: number): Int8Array {
  if (!(temperature > 0)) throw new RangeError("temperature must be positive");
  const rng = createRng(seed);
  const cold = temperature <= TC_2D;
  const spins = Int8Array.from({ length: side * side }, () => (cold || rng() < 0.5 ? 1 : -1));
  for (let s = 0; s < sweeps; s++) clusterSweep(spins, side, temperature, rng);
  return spins;
}

// ── Renormalisation group: blocks of spins ──────────────────────────────────

/** Replaces each block of 3 × 3 spins by one spin that follows the majority. */
export function blockSpins(spins: ArrayLike<number>, side: number): Int8Array {
  if (side % 3 !== 0) throw new RangeError("the side must be a multiple of 3");
  const half = side / 3;
  const out = new Int8Array(half * half);
  for (let y = 0; y < half; y++) {
    for (let x = 0; x < half; x++) {
      let sum = 0;
      for (let dy = 0; dy < 3; dy++) for (let dx = 0; dx < 3; dx++) sum += spins[(3 * y + dy) * side + 3 * x + dx];
      out[y * half + x] = sum > 0 ? 1 : -1;
    }
  }
  return out;
}

/** Share of neighbouring pairs that agree. */
export function neighbourAgreement(spins: ArrayLike<number>, side: number): number {
  let same = 0;
  for (let y = 0; y < side; y++) {
    for (let x = 0; x < side; x++) {
      const s = spins[y * side + x];
      if (s === spins[y * side + ((x + 1) % side)]) same++;
      if (s === spins[((y + 1) % side) * side + x]) same++;
    }
  }
  return same / (2 * side * side);
}

export type BlockCase = "below" | "critical" | "above";

export const BLOCK_FIGURE = {
  /** 3⁵ spins along a side. */
  side: 243,
  /** Block steps that are shown: 243, 81, 27 and 9 spins along a side. */
  steps: 3,
  sweeps: 60,
  temperature: { below: 2.2, critical: TC_2D, above: 2.4 } as Readonly<Record<BlockCase, number>>,
} as const;

/** The lattice of the figure and its block lattices, finest first. */
export function blockSequence(which: BlockCase, seed: number): Int8Array[] {
  const list = [equilibriumSquare(BLOCK_FIGURE.side, BLOCK_FIGURE.temperature[which], seed, BLOCK_FIGURE.sweeps)];
  for (let i = 0; i < BLOCK_FIGURE.steps; i++) list.push(blockSpins(list[i], BLOCK_FIGURE.side / 3 ** i));
  return list;
}

/**
 * Mean share of agreeing neighbours after 0, 1, 2 and 3 block steps. Simulated:
 * the mean of 400 lattices of 243 × 243 spins at each temperature, made with
 * `blockSequence` and seeds 1 to 400. The tests repeat a part of it.
 */
export const BLOCK_AGREEMENT: Readonly<Record<BlockCase, readonly number[]>> = {
  below: [0.887, 0.9309, 0.9764, 0.9987],
  critical: [0.8547, 0.8651, 0.8723, 0.8877],
  above: [0.8015, 0.7512, 0.6604, 0.5627],
};

// ── Renormalisation group: a map that can be solved by hand ─────────────────

export type SpinModel = "chain" | "square";

/** Strength of a coupling as v = tanh(J/k_BT): 0 when infinitely hot, 1 at T = 0. */
export const couplingStrength = (temperature: number) => Math.tanh(1 / temperature);
/** The temperature that belongs to a strength v, in J/k_B. */
export const strengthTemperature = (v: number) => (v <= 0 ? Infinity : v >= 1 ? 0 : 1 / Math.atanh(v));

/**
 * Strength of the coupling after every second spin has been summed over.
 * Chain: v′ = v², exact. Square lattice: v′ = (2v/(1 + v²))², Migdal's and
 * Kadanoff's approximation, in which bonds are first moved together in pairs.
 */
export const halveSpins = (model: SpinModel, v: number) => (model === "chain" ? v * v : ((2 * v) / (1 + v * v)) ** 2);

/** The strengths v₀, v₁, … vₙ met on the way. */
export function couplingPath(model: SpinModel, temperature: number, steps: number): number[] {
  const path = [couplingStrength(temperature)];
  for (let i = 0; i < steps; i++) path.push(halveSpins(model, path[i]));
  return path;
}

/** The strength that the square-lattice map leaves unchanged, between hot and cold. */
export const SQUARE_FIXED_POINT = (() => {
  let lo = 0.1;
  let hi = 0.9;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (halveSpins("square", mid) < mid) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
})();

/** Factor by which a small distance from that fixed point grows in one step. */
export const SQUARE_GROWTH = (() => {
  const v = SQUARE_FIXED_POINT;
  return (8 * v * (1 - v * v)) / (1 + v * v) ** 3;
})();

// ── Order parameter ─────────────────────────────────────────────────────────

/**
 * An alloy of two kinds of atoms on a square lattice, each preferring the other
 * kind as neighbour, is the magnet in disguise: s = +1 when an atom sits on the
 * kind of place it has in the perfect pattern. The atom is copper when s equals
 * the colour of the place on a chessboard.
 */
export const isCopper = (place: number, column: number, row: number) => ((column + row) % 2 === 0 ? 1 : -1) === place;

export function copperShare(places: ArrayLike<number>, side: number): number {
  let copper = 0;
  for (let i = 0; i < places.length; i++) if (isCopper(places[i], i % side, Math.floor(i / side))) copper++;
  return copper / places.length;
}

const CO2 = SATURATED_FLUIDS.find((f) => f.id === "carbonDioxide")!;
/** T/T_c and (ρ_liq − ρ_gas)/(ρ_liq + ρ_gas) of carbon dioxide, from the NIST tables, hottest first. */
export const FLUID_ORDER: readonly (readonly [number, number])[] = CO2.saturation.map(([T, liquid, gas]) => [T / CO2.tcK, (liquid - gas) / (liquid + gas)]);

/** The same at any temperature: straight lines between the table's points on logarithmic axes, with β = 0.326 closer to T_c. */
export function fluidOrder(ratio: number): number {
  if (ratio >= 1) return 0;
  const x = Math.log(1 - ratio);
  const points = FLUID_ORDER.map(([r, s]) => [Math.log(1 - r), Math.log(s)] as const);
  if (x <= points[0][0]) return Math.exp(points[0][1] + ISING_3D.beta * (x - points[0][0]));
  const i = Math.min(points.length - 2, points.findIndex((p) => p[0] >= x) - 1);
  const [a, b] = i < 0 ? [points[points.length - 2], points[points.length - 1]] : [points[i], points[i + 1]];
  return Math.exp(a[1] + ((x - a[0]) / (b[0] - a[0])) * (b[1] - a[1]));
}

/** Magnetisation of the square lattice at T/T_c, exact. */
export const squareOrder = (ratio: number) => onsagerMagnetization(ratio * TC_2D);

/** Z(a) = ∫₀¹ exp(a P₂(x)) dx and the mean of P₂ with that weight, by Simpson's rule. */
function alignment(a: number): { z: number; mean: number } {
  const n = 200;
  let z = 0;
  let sum = 0;
  for (let i = 0; i <= n; i++) {
    const x = i / n;
    const p = (3 * x * x - 1) / 2;
    const w = (i === 0 || i === n ? 1 : i % 2 ? 4 : 2) * Math.exp(a * (p - 1));
    z += w;
    sum += w * p;
  }
  return { z: (z / (3 * n)) * Math.exp(a), mean: sum / z };
}

/**
 * Where the liquid crystal of Maier and Saupe melts: its free energy
 * US²/2 − k_BT ln Z equals that of the ordinary liquid, 0.
 */
export const NEMATIC_MELTING = (() => {
  const excess = (a: number) => {
    const { z, mean } = alignment(a);
    return (a * mean) / 2 - Math.log(z);
  };
  let lo = 1;
  let hi = 3;
  for (let i = 0; i < 50; i++) {
    const mid = (lo + hi) / 2;
    if (excess(mid) > 0) lo = mid;
    else hi = mid;
  }
  const a = (lo + hi) / 2;
  const order = alignment(a).mean;
  return { a, order, temperature: order / a };
})();

/** Order S of the liquid crystal at T/T_melting: 1 when all molecules are parallel, 0 when they point anywhere. */
export function nematicOrder(ratio: number): number {
  if (ratio > 1) return 0;
  let lo: number = NEMATIC_MELTING.a;
  let hi = 400;
  for (let i = 0; i < 50; i++) {
    const mid = (lo + hi) / 2;
    if (alignment(mid).mean / mid > ratio * NEMATIC_MELTING.temperature) lo = mid;
    else hi = mid;
  }
  return alignment((lo + hi) / 2).mean;
}

// ── Mean-field theory ───────────────────────────────────────────────────────

/**
 * The average that a spin takes when its neighbours have the average m:
 * tanh((m + h)/τ), with τ = k_BT/zJ and the outside field h in units of zJ.
 */
export const answerToAverage = (m: number, tau: number, h = 0) => Math.tanh((m + h) / tau);

/** All m that reproduce themselves, lowest first. */
export function selfConsistent(tau: number, h = 0): number[] {
  const f = (m: number) => answerToAverage(m, tau, h) - m;
  if (h === 0) {
    const m = meanFieldMagnetisation(tau);
    return m > 0 ? [-m, 0, m] : [0];
  }
  const found: number[] = [];
  const n = 4000;
  for (let i = 0; i < n; i++) {
    let lo = -1 + (2 * i) / n;
    let hi = -1 + (2 * (i + 1)) / n;
    if (f(lo) * f(hi) > 0) continue;
    const sign = Math.sign(f(lo)) || 1;
    for (let k = 0; k < 40; k++) {
      const mid = (lo + hi) / 2;
      if (f(mid) * sign > 0) lo = mid;
      else hi = mid;
    }
    found.push((lo + hi) / 2);
  }
  return found;
}

/** Magnetisation without a field in mean-field theory: 0 from τ = 1 on. */
export function meanFieldMagnetisation(tau: number): number {
  if (tau >= 1) return 0;
  let lo = 1e-9;
  let hi = 1;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (answerToAverage(mid, tau) > mid) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/** The guess and the answers that follow when each answer is put back in. */
export function repeatedAnswers(guess: number, tau: number, h: number, rounds: number): number[] {
  const list = [guess];
  for (let i = 0; i < rounds; i++) list.push(answerToAverage(list[i], tau, h));
  return list;
}

/** J/k_BT_c of the Ising model on the cubic lattice (Talapov and Blöte 1996). */
export const CUBIC_KC = 0.2216544;

/**
 * Magnetisation of the cubic lattice. Up to 38 % below T_c the formula that
 * Talapov and Blöte fitted to their simulations (stated range 26 %, but it meets
 * the series below within 0.1 % at 38 %); colder, the first terms of the series
 * in u = e^{−4J/k_BT}, m = 1 − 2u³ − 12u⁵ + 14u⁶ − 90u⁷ + 192u⁸ − 792u⁹ + 2148u¹⁰.
 */
export function cubicMagnetisation(temperature: number): number {
  const t = 1 - temperature * CUBIC_KC;
  if (t <= 0) return 0;
  if (t < 0.38) return t ** 0.32694109 * (1.6919045 - 0.34357731 * t ** 0.50842026 - 0.42572366 * t);
  const u = Math.exp(-4 / temperature);
  return 1 - 2 * u ** 3 - 12 * u ** 5 + 14 * u ** 6 - 90 * u ** 7 + 192 * u ** 8 - 792 * u ** 9 + 2148 * u ** 10;
}

export type LatticeKind = "chain" | "square" | "cubic";
export const LATTICES: Readonly<Record<LatticeKind, { neighbours: number; tc: number; m: (temperature: number) => number }>> = {
  chain: { neighbours: 2, tc: 0, m: () => 0 },
  square: { neighbours: 4, tc: TC_2D, m: onsagerMagnetization },
  cubic: { neighbours: 6, tc: 1 / CUBIC_KC, m: cubicMagnetisation },
};
/** True T_c as a share of the mean-field one, zJ/k_B. */
export const criticalShare = (kind: LatticeKind) => LATTICES[kind].tc / LATTICES[kind].neighbours;

// ── Correlation length ──────────────────────────────────────────────────────

export const CORRELATION_FIGURE = { side: 96, reach: 24, settle: 40, samples: 40, seed: 19140 } as const;

/** Mean product of two spins r sites apart along the axes, r = 0 … reach. */
export function pairCorrelation(spins: ArrayLike<number>, side: number, reach: number): number[] {
  const sums = new Array<number>(reach + 1).fill(0);
  for (let y = 0; y < side; y++) {
    for (let x = 0; x < side; x++) {
      const s = spins[y * side + x];
      for (let r = 0; r <= reach; r++) sums[r] += s * (spins[y * side + ((x + r) % side)] + spins[((y + r) % side) * side + x]);
    }
  }
  return sums.map((v) => v / (2 * side * side));
}

/** One state of the lattice above T_c, and the correlation averaged over many states. */
export function correlationSample(temperature: number): { spins: Int8Array; correlation: number[] } {
  const { side, reach, settle, samples, seed } = CORRELATION_FIGURE;
  const rng = createRng(seed);
  const spins = Int8Array.from({ length: side * side }, () => (rng() < 0.5 ? 1 : -1));
  for (let s = 0; s < settle; s++) clusterSweep(spins, side, temperature, rng);
  const correlation = new Array<number>(reach + 1).fill(0);
  for (let s = 0; s < samples; s++) {
    clusterSweep(spins, side, temperature, rng);
    pairCorrelation(spins, side, reach).forEach((v, r) => (correlation[r] += v / samples));
  }
  return { spins, correlation };
}

/** Fall of the correlation at long distance above T_c in two dimensions, up to a constant: e^{−r/ξ}/√r. */
export const planarDecay = (r: number, xi: number) => Math.exp(-r / xi) / Math.sqrt(r);

/** The constant in front of that law, from the points between 2 sites and 2ξ (at least 4 sites). */
export function decayAmplitude(correlation: readonly number[], xi: number): number {
  const last = Math.min(correlation.length - 1, Math.max(4, Math.round(2 * xi)));
  let sum = 0;
  let n = 0;
  for (let r = 2; r <= last; r++) {
    if (correlation[r] <= 0) continue;
    sum += Math.log(correlation[r] / planarDecay(r, xi));
    n++;
  }
  return n === 0 ? 0 : Math.exp(sum / n);
}

/**
 * Critical temperature and amplitude ξ₀ above it. Carbon dioxide as in FIG.26;
 * xenon: 0.184 nm (Garrabos et al., arXiv:0707.3889), T_c from the NIST tables.
 */
export const REACH_FLUIDS = {
  co2: { tcK: CO2_CRITICAL.tcK, xi0: CO2_CRITICAL.xi0 },
  xenon: { tcK: SATURATED_FLUIDS.find((f) => f.id === "xenon")!.tcK, xi0: 1.84e-10 },
} as const;
export type ReachFluid = keyof typeof REACH_FLUIDS;

/** Correlation length, m, at a number of kelvins above T_c; also with the exponent ½ of mean-field theory. */
export const reachAbove = (fluid: ReachFluid, kelvins: number, theory: "measured" | "meanField" = "measured") =>
  correlationLength(kelvins / REACH_FLUIDS[fluid].tcK, theory === "measured" ? ISING_3D.nu : MEAN_FIELD.nu, REACH_FLUIDS[fluid].xi0);

/** Kelvins above T_c at which the correlation length reaches a given size. */
export const kelvinsForReach = (fluid: ReachFluid, length: number) =>
  REACH_FLUIDS[fluid].tcK * (length / REACH_FLUIDS[fluid].xi0) ** (-1 / ISING_3D.nu);
