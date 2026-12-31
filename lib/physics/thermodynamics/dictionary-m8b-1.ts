/**
 * Maths of the figures that only dictionary articles of wave 8b, term set 1,
 * use: atoms on the levels of a trap, the fringes of two overlapping
 * condensates, the helium film that empties a beaker, Landau's critical speed,
 * and evaporative cooling of a trapped gas. SI units unless a name says otherwise.
 */
import { ATOMIC_MASS_UNIT, H_BAR, PLANCK_CONSTANT } from "@/lib/physics/constants";
import { K_B } from "./distributions";

export const SODIUM_23 = 22.98977 * ATOMIC_MASS_UNIT;
const HELIUM_4 = 4.002602 * ATOMIC_MASS_UNIT;

// ---- Atoms on the levels of a trap ------------------------------------------------

/** The trap of the figure: the same strength in all directions. */
export const LEVEL_TRAP = { atoms: 2000, hertz: 100 } as const;

/** Spacing of the levels of a harmonic trap as a temperature, K. */
export const levelSpacing = (hertz: number): number => (PLANCK_CONSTANT * hertz) / K_B;

/** Number of states on level k of a round trap: 1, 3, 6, 10 … */
export const levelStates = (k: number): number => ((k + 1) * (k + 2)) / 2;

/** Above this many level spacings of energy per kT nothing is left to add. */
const TAIL = 45;

function boseTotal(t: number, a: number): number {
  let sum = 0;
  for (let k = 0; k <= TAIL * t + 5; k++) sum += levelStates(k) / Math.expm1(k / t + a);
  return sum;
}

export type Counting = "bosons" | "named";

/**
 * Mean number of atoms on each level k = 0 … levels − 1 of a round trap, for N
 * atoms at t = kT/(level spacing). Bosons: Bose–Einstein occupation with the
 * chemical potential that gives N. Named: atoms that can be told apart.
 */
export function levelOccupation(rule: Counting, N: number, t: number, levels: number): number[] {
  if (rule === "named") {
    const lowest = N * (1 - Math.exp(-1 / t)) ** 3;
    return Array.from({ length: levels }, (_, k) => lowest * levelStates(k) * Math.exp(-k / t));
  }
  // a = −µ/kT, searched on a logarithmic scale.
  let [lo, hi] = [Math.log(1e-9), Math.log(60)];
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (boseTotal(t, Math.exp(mid)) > N) lo = mid;
    else hi = mid;
  }
  const a = Math.exp((lo + hi) / 2);
  return Array.from({ length: levels }, (_, k) => levelStates(k) / Math.expm1(k / t + a));
}

/** Critical temperature of N ideal bosons in a harmonic trap, K: kT = ħω (N/ζ(3))^⅓. */
export const trapCriticalTemperature = (N: number, hertz: number): number =>
  levelSpacing(hertz) * Math.cbrt(N / ZETA_3);
export const ZETA_3 = 1.2020569;

// ---- Fringes of two condensates ----------------------------------------------------

/** Distance between bright fringes, m, a time t after two clouds a distance d apart are let go: ht/(md). */
export const fringeSpacing = (d: number, t: number, m: number = SODIUM_23): number => (PLANCK_CONSTANT * t) / (m * d);

/** How fast each cloud of the figure spreads, m/s, and its half-width at the start, m. */
export const CLOUD = { spread: 1.8e-3, start: 8e-6 } as const;

/** Density at x, m, from the middle, in units of the peak of one cloud; contrast 1 for condensates, 0 for warm clouds. */
export function fringeDensity(x: number, d: number, t: number, phase: number, contrast: number): number {
  const w = Math.hypot(CLOUD.start, CLOUD.spread * t);
  const [a, b] = [Math.exp(-((x - d / 2) ** 2) / (2 * w * w)), Math.exp(-((x + d / 2) ** 2) / (2 * w * w))];
  return a + b + 2 * contrast * Math.sqrt(a * b) * Math.cos((2 * Math.PI * x) / fringeSpacing(d, t) + phase);
}

// ---- The helium film ------------------------------------------------------------------

export const LAMBDA_POINT = 2.1768;
/** Volume that the film carries each second over a metre of rim below 1.5 K, m²/s (7.5·10⁻⁵ cm³/s per cm). */
export const FILM_RATE = 7.5e-9;
/** Thickness of the film, m. */
export const FILM_THICKNESS = 30e-9;

/** Donnelly and Barenghi 1998, table 2.4: temperature, K, and superfluid share of the density. */
const SUPERFLUID_SHARE: readonly (readonly [number, number])[] = [
  [0, 1], [0.7, 1], [0.9, 0.997], [1, 0.993], [1.1, 0.986], [1.2, 0.974], [1.3, 0.955], [1.4, 0.926], [1.5, 0.889], [1.6, 0.838],
  [1.7, 0.771], [1.8, 0.687], [1.9, 0.58], [2, 0.447], [2.05, 0.362], [2.1, 0.259], [2.13, 0.186], [2.15, 0.128], [2.17, 0.05], [LAMBDA_POINT, 0],
];

/** Share of the density of liquid helium-4 that is superfluid, between the tabulated values. */
export function superfluidShare(T: number): number {
  if (T >= LAMBDA_POINT) return 0;
  const i = Math.max(1, SUPERFLUID_SHARE.findIndex(([at]) => at >= T));
  const [[T0, s0], [T1, s1]] = [SUPERFLUID_SHARE[i - 1], SUPERFLUID_SHARE[i]];
  return s0 + ((T - T0) / (T1 - T0)) * (s1 - s0);
}

/** Film rate at T, m²/s: full below 1.5 K, and above it falling with the superfluid share (a model). */
export const filmRate = (T: number): number => FILM_RATE * Math.min(1, superfluidShare(T) / superfluidShare(1.5));

/** Mean speed of the film, m/s. */
export const filmSpeed = (T: number): number => filmRate(T) / FILM_THICKNESS;

/** Speed at which the level in a round beaker of radius r falls, m/s: rim 2πr times the rate, over πr². */
export const levelSpeed = (T: number, r: number): number => (2 * filmRate(T)) / r;

/** Level inside above the bath after t seconds, m; it stops when the two are equal. */
export const filmLevel = (start: number, T: number, r: number, t: number): number => Math.max(0, start - levelSpeed(T, r) * t);

// ---- Landau's critical speed ------------------------------------------------------------

/** Donnelly and Barenghi 1998, table 13.3: energy of an excitation over k_B, K, at Q = 0, 0.05 … 2.60 per ångström. */
const DISPERSION: readonly number[] = [
  0, 0.804, 1.747, 2.757, 3.772, 4.772, 5.749, 6.694, 7.598, 8.452, 9.249, 9.979, 10.641, 11.237, 11.767, 12.232, 12.633, 12.971, 13.248, 13.464,
  13.62, 13.717, 13.757, 13.74, 13.667, 13.54, 13.359, 13.125, 12.839, 12.503, 12.118, 11.684, 11.202, 10.68, 10.148, 9.644, 9.204, 8.866, 8.667,
  8.644, 8.833, 9.271, 9.941, 10.784, 11.742, 12.751, 13.753, 14.687, 15.492, 16.111, 16.544, 16.832, 17.019,
];
const Q_STEP = 0.05;
export const Q_MAX = (DISPERSION.length - 1) * Q_STEP;

export type Fluid = "helium" | "free";

/** Least energy of an excitation with wavenumber Q (1/Å), as a temperature, K. Free atoms: ħ²Q²/2m. */
export function excitationEnergy(fluid: Fluid, Q: number): number {
  if (fluid === "free") return ((H_BAR * Q * 1e10) ** 2) / (2 * HELIUM_4 * K_B);
  const i = Math.min(DISPERSION.length - 2, Math.max(0, Math.floor(Q / Q_STEP)));
  return DISPERSION[i] + (Q / Q_STEP - i) * (DISPERSION[i + 1] - DISPERSION[i]);
}

/** Energy that a body moving at v can give up together with the momentum ħQ, K: ħQv. */
export const energyOnOffer = (v: number, Q: number): number => (H_BAR * Q * 1e10 * v) / K_B;

/** Landau's critical speed, m/s: the least E/p. The first rows (Q < 0.2) belong to sound and are left out. */
export function criticalSpeed(fluid: Fluid): number {
  if (fluid === "free") return 0;
  let best = Infinity;
  for (let i = 4; i < DISPERSION.length; i++) best = Math.min(best, DISPERSION[i] / energyOnOffer(1, i * Q_STEP));
  return best;
}

/** Range of wavenumbers a body at speed v can excite, or null. */
export function excitableRange(fluid: Fluid, v: number): [number, number] | null {
  let range: [number, number] | null = null;
  for (let i = 1; i <= 520; i++) {
    const Q = (i / 520) * Q_MAX;
    if (energyOnOffer(v, Q) >= excitationEnergy(fluid, Q)) range = [range ? range[0] : Q, Q];
  }
  return range;
}

// ---- Evaporation in steps ------------------------------------------------------------------

/** Regularised incomplete gamma function P(n, x) for whole n. */
export function gammaShare(n: number, x: number): number {
  let [term, sum] = [1, 1];
  for (let i = 1; i < n; i++) {
    term *= x / i;
    sum += term;
  }
  return 1 - Math.exp(-x) * sum;
}

/** Share of the atoms per unit of energy (in kT) in a harmonic trap: x²e⁻ˣ/2. */
export const trapEnergyShare = (x: number): number => (x <= 0 ? 0 : (x * x * Math.exp(-x)) / 2);

/** Energy, in kT, below which a share p of the atoms in a harmonic trap lies. */
export function trapEnergyQuantile(p: number): number {
  let [lo, hi] = [0, 60];
  for (let i = 0; i < 50; i++) {
    const mid = (lo + hi) / 2;
    if (gammaShare(3, mid) < p) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/** Atoms and temperature, as shares of the start, after `cuts` cuts at η kT, each followed by enough collisions. */
export function afterCuts(eta: number, cuts: number): { atoms: number; temperature: number; phaseSpace: number } {
  const kept = gammaShare(3, eta);
  const atoms = kept ** cuts;
  const temperature = (gammaShare(4, eta) / kept) ** cuts;
  return { atoms, temperature, phaseSpace: atoms / temperature ** 3 };
}

// ---- Evaporation as a race against loss -------------------------------------------------------

/** A sodium cloud like those at MIT, in a trap of 17, 230 and 230 Hz. */
export const EVAPORATION_START = { atoms: 1e9, kelvin: 500e-6, hertz: Math.cbrt(17 * 230 * 230) } as const;

/** Peak phase-space density of a thermal cloud in a harmonic trap: N(ħω/kT)³. It condenses at 1.202. */
export const trapPhaseSpace = (N: number, T: number, hertz: number = EVAPORATION_START.hertz): number =>
  N * (levelSpacing(hertz) / T) ** 3;

/** Extra energy of an evaporated atom above the cut, in kT; harmonic trap, η ≥ 6. */
export const extraEnergy = (eta: number): number => (eta - 5) / (eta - 4);
/** Share of the elastic collisions that end in an evaporated atom; harmonic trap, η ≥ 6. */
export const evaporatedPerCollision = (eta: number): number => (eta - 4) * Math.exp(-eta);

export interface PathPoint {
  atoms: number;
  kelvin: number;
  /** Time in units of the lifetime of an atom in the trap. */
  time: number;
}

export interface EvaporationPath {
  points: PathPoint[];
  /** The cloud reached 1.202 before `floor` atoms were left. */
  condensed: boolean;
}

/**
 * Forced evaporation at a cut that stays at η kT. An atom makes `ratio` elastic
 * collisions in one lifetime at the start; the rate then goes as N/T. Steps of
 * equal size in ln N.
 */
export function evaporationPath(eta: number, ratio: number, floor = 1e4): EvaporationPath {
  const { atoms: N0, kelvin: T0 } = EVAPORATION_START;
  const gain = (eta + extraEnergy(eta)) / 3 - 1;
  const points: PathPoint[] = [{ atoms: N0, kelvin: T0, time: 0 }];
  const step = 0.02;
  let [n, tau, time] = [0, 0, 0]; // ln N/N0, ln T/T0
  while (N0 * Math.exp(n) > floor) {
    const evaporation = ratio * Math.exp(n - tau) * evaporatedPerCollision(eta);
    const share = evaporation / (evaporation + 1);
    time += step / (evaporation + 1);
    n -= step;
    tau -= step * gain * share;
    const p = { atoms: N0 * Math.exp(n), kelvin: T0 * Math.exp(tau), time };
    points.push(p);
    if (trapPhaseSpace(p.atoms, p.kelvin) >= ZETA_3) return { points, condensed: true };
  }
  return { points, condensed: false };
}
