/**
 * Maths of the figures that only dictionary articles of wave 5, term set 1,
 * use: Boyle's law under water, the lift of a hot-air balloon, the gas
 * constant as a limit, the ideal gas law as a machine that answers for one
 * quantity, one mole of anything, and a reaction counted in moles.
 */
import { g_SI } from "../constants";
import { ABSOLUTE_ZERO_C, N_A, R_GAS } from "./ideal-gas";
import type { LineGas } from "./gas-isobars";
import { STANDARD_ATMOSPHERE } from "./temperature";

// ── boyles-law: a balloon under water ──────────────────────────────────────

/** Sea water at the surface, kg/m³. */
export const SEA_WATER = 1025;

/** Pressure at a depth in the sea, in atmospheres. */
export function pressureAtDepth(metres: number): number {
  return 1 + (SEA_WATER * g_SI * metres) / STANDARD_ATMOSPHERE;
}

/** Volume at `metres` of a soft bag that held `litres` at the depth `filledAt`. */
export function volumeAtDepth(litres: number, filledAt: number, metres: number): number {
  return (litres * pressureAtDepth(filledAt)) / pressureAtDepth(metres);
}

// ── charles-law: a hot-air balloon ─────────────────────────────────────────

/** Molar mass of dry air, kg/mol. */
export const AIR_MOLAR_MASS = 0.02896;
/** Volume of the balloon in the figure, m³. */
export const BALLOON_VOLUME = 2800;

export const toKelvin = (celsius: number) => celsius - ABSOLUTE_ZERO_C;

/** Density of dry air at one atmosphere, kg/m³. */
export function airDensity(celsius: number): number {
  return (STANDARD_ATMOSPHERE * AIR_MOLAR_MASS) / (R_GAS * toKelvin(celsius));
}

/** Volume that one cubic metre of air takes when it is warmed at constant pressure. */
export function warmedCubicMetre(from: number, to: number): number {
  return toKelvin(to) / toKelvin(from);
}

export interface BalloonState {
  /** Mass of the hot air inside, kg. */
  inside: number;
  /** Share of the cool air that has left through the mouth, 0 to 1. */
  spilled: number;
  /** Mass the balloon can hold up, its own included, kg. */
  lift: number;
}

export function balloonState(outside: number, inside: number): BalloonState {
  const cool = BALLOON_VOLUME * airDensity(outside);
  const hot = BALLOON_VOLUME * airDensity(inside);
  return { inside: hot, spilled: 1 - hot / cool, lift: cool - hot };
}

// ── gas-constant: PV/nT at 300 K as the gas gets thinner ───────────────────

export const LIMIT_KELVIN = 300;
export const LIMIT_P_MAX = 40;

/**
 * Volume of one mole at 300 K and 1, 2, 3 … 40 bar, in litres. NIST Chemistry
 * WebBook, "Thermophysical Properties of Fluid Systems", read 2026-12-27.
 */
const MOLAR_LITRES: Readonly<Record<LineGas, readonly number[]>> = {
  helium: [
    24.9552, 12.4835, 8.32629, 6.24768, 5.00051, 4.16906, 3.57517, 3.12975, 2.78331, 2.50616, 2.2794, 2.09044,
    1.93054, 1.79349, 1.67471, 1.57078, 1.47907, 1.39756, 1.32462, 1.25898, 1.19959, 1.1456, 1.0963, 1.05111,
    1.00954, 0.971162, 0.935629, 0.902634, 0.871914, 0.843242, 0.81642, 0.791274, 0.767652, 0.745419, 0.724457,
    0.704659, 0.685932, 0.66819, 0.651357, 0.635367,
  ],
  hydrogen: [
    24.958, 12.4863, 8.32905, 6.25043, 5.00327, 4.17182, 3.57794, 3.13252, 2.78609, 2.50894, 2.28219, 2.09323,
    1.93334, 1.79629, 1.67751, 1.57358, 1.48188, 1.40037, 1.32744, 1.26181, 1.20242, 1.14843, 1.09914, 1.05396,
    1.01239, 0.974017, 0.938488, 0.905497, 0.874782, 0.846115, 0.819298, 0.794157, 0.770539, 0.748312, 0.727354,
    0.707562, 0.688839, 0.671102, 0.654274, 0.638288,
  ],
  nitrogen: [
    24.939, 12.4673, 8.31012, 6.23155, 4.98443, 4.15304, 3.5592, 3.11384, 2.76745, 2.49036, 2.26366, 2.07475,
    1.91491, 1.77791, 1.65919, 1.55532, 1.46367, 1.38221, 1.30933, 1.24375, 1.18442, 1.13048, 1.08125, 1.03612,
    0.9946, 0.956283, 0.920808, 0.887871, 0.85721, 0.828597, 0.801834, 0.776747, 0.753184, 0.73101, 0.710107,
    0.690369, 0.671701, 0.654018, 0.637245, 0.621314,
  ],
  carbonDioxide: [
    24.8219, 12.3497, 8.19201, 6.11296, 4.86535, 4.03346, 3.43913, 2.99326, 2.64636, 2.36874, 2.14151, 1.95206,
    1.79168, 1.65413, 1.53484, 1.43039, 1.33816, 1.25611, 1.18263, 1.11643, 1.05647, 1.0019, 0.952011, 0.906218,
    0.864027, 0.82502, 0.788842, 0.755187, 0.723792, 0.694429, 0.666898, 0.641026, 0.61666, 0.593663, 0.571916,
    0.551312, 0.531755, 0.513159, 0.495448, 0.47855,
  ],
};

/** PV/nT of a real gas at 300 K and a whole number of bar, J/(mol·K). */
export function gasRatio(gas: LineGas, bar: number): number {
  // bar × litre = 100 J
  return (100 * bar * MOLAR_LITRES[gas][Math.round(bar) - 1]!) / LIMIT_KELVIN;
}

/** Where a straight line through the readings at P and P/2 meets zero pressure; P is even. */
export function limitFromTwoReadings(gas: LineGas, bar: number): number {
  return 2 * gasRatio(gas, bar / 2) - gasRatio(gas, bar);
}

// ── ideal-gas-law: three quantities chosen, the fourth answers ─────────────

export interface GasState {
  /** bar */
  P: number;
  /** litres */
  V: number;
  /** kelvin */
  T: number;
  /** moles */
  n: number;
}
export type GasKey = keyof GasState;
/** The quantity that answers. The amount is always set by hand. */
export type Answer = Exclude<GasKey, "n">;

export const GAS_RANGE: Readonly<Record<GasKey, readonly [number, number]>> = {
  P: [0.5, 6],
  V: [10, 50],
  T: [200, 600],
  n: [0.25, 1.5],
};

/** The value of one quantity that PV = nRT asks for, given the other three. */
export function solveGas(state: GasState, key: GasKey): number {
  const { P, V, T, n } = state;
  if (key === "P") return (n * R_GAS * T) / (100 * V);
  if (key === "V") return (n * R_GAS * T) / (100 * P);
  if (key === "T") return (100 * P * V) / (n * R_GAS);
  return (100 * P * V) / (R_GAS * T);
}

const clamp = (v: number, [low, high]: readonly [number, number]) => Math.min(high, Math.max(low, v));

/**
 * Sets one quantity and lets another answer. If the answer would leave its
 * range, it stops at the end and the quantity just set gives way instead, so
 * the state always obeys PV = nRT.
 */
export function moveGas(state: GasState, changed: GasKey, value: number, answer: Answer): GasState {
  const next = { ...state, [changed]: clamp(value, GAS_RANGE[changed]) };
  const wanted = solveGas(next, answer);
  next[answer] = clamp(wanted, GAS_RANGE[answer]);
  if (next[answer] !== wanted) next[changed] = solveGas(next, changed);
  return next;
}

/** PV in joules, for bar and litres. */
export const gasProduct = (state: GasState) => 100 * state.P * state.V;

// ── mole: one mole of anything ─────────────────────────────────────────────

export const MOLE_SAMPLES = ["water", "sugar", "salt", "iron", "gold", "hydrogen", "nitrogen"] as const;
export type MoleSample = (typeof MOLE_SAMPLES)[number];

/** Molar mass, g/mol, and density of the solid or liquid at about 20 °C, g/cm³. Gases follow the ideal gas law. */
export const MOLE_DATA: Readonly<Record<MoleSample, { mass: number; density: number | null; formula: string }>> = {
  water: { mass: 18.015, density: 0.998, formula: "H₂O" },
  sugar: { mass: 342.3, density: 1.587, formula: "C₁₂H₂₂O₁₁" },
  salt: { mass: 58.44, density: 2.17, formula: "NaCl" },
  iron: { mass: 55.845, density: 7.874, formula: "Fe" },
  gold: { mass: 196.967, density: 19.283, formula: "Au" },
  hydrogen: { mass: 2.016, density: null, formula: "H₂" },
  nitrogen: { mass: 28.014, density: null, formula: "N₂" },
};

/** Volume of a mole of any ideal gas at 300 K and one atmosphere, cm³. */
export const GAS_MOLE_CM3 = ((R_GAS * 300) / STANDARD_ATMOSPHERE) * 1e6;

export interface MoleAmount {
  /** g */
  grams: number;
  particles: number;
  /** cm³ */
  volume: number;
  /** Edge of a cube of that volume, cm. */
  edge: number;
}

export function moleAmount(sample: MoleSample, moles: number): MoleAmount {
  const { mass, density } = MOLE_DATA[sample];
  const volume = moles * (density === null ? GAS_MOLE_CM3 : mass / density);
  return { grams: moles * mass, particles: moles * N_A, volume, edge: Math.cbrt(volume) };
}

// ── mole: 2 H₂ + O₂ → 2 H₂O ────────────────────────────────────────────────

/** g/mol */
export const H2_MASS = 2.016;
export const O2_MASS = 31.998;

export interface Burn {
  /** Moles of water made. */
  moles: number;
  /** Grams. */
  water: number;
  hydrogenLeft: number;
  oxygenLeft: number;
}

/** What is there after hydrogen has burnt in oxygen until one of them is gone. */
export function burnHydrogen(hydrogenGrams: number, oxygenGrams: number): Burn {
  const h = hydrogenGrams / H2_MASS;
  const o = oxygenGrams / O2_MASS;
  const moles = Math.min(h, 2 * o);
  const hydrogenLeft = (h - moles) * H2_MASS;
  const oxygenLeft = (o - moles / 2) * O2_MASS;
  return { moles, water: hydrogenGrams + oxygenGrams - hydrogenLeft - oxygenLeft, hydrogenLeft, oxygenLeft };
}
