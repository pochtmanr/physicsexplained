/**
 * Dictionary figures of wave 2, term set 4: isobaric, isochoric and isothermal
 * processes, and the two heat capacities of a gas.
 *
 * Sign convention: W is work done BY the gas, Q is heat INTO the gas, so
 * ΔU = Q − W. SI units (m³, Pa, K, J) unless a name says otherwise. React-free.
 */
import { DIATOMIC, MONATOMIC, R_GAS } from "./calorimetry";
import { cvOverR, GAMMA_GASES, type GammaGas } from "./gas-gamma";
import { isothermalWork } from "./processes";

// ── Constant pressure: heat put into gas under a loaded piston ──────────────

export type AtomCount = "monatomic" | "diatomic";
export const ISOBAR_START_T = 300;

export interface IsobaricHeating {
  /** Volume and temperature after the heating. */
  V1: number;
  V2: number;
  T2: number;
  /** Work done by the gas, change of internal energy, J. */
  W: number;
  dU: number;
  /** The part of the heat that leaves as work, R/C_P. */
  share: number;
}

/** One mole of ideal gas at 300 K takes in Q joules at constant pressure P. */
export function isobaricHeating(Q: number, P: number, kind: AtomCount): IsobaricHeating {
  if (P <= 0) throw new RangeError("P must be positive");
  const { cp } = kind === "monatomic" ? MONATOMIC : DIATOMIC;
  const T2 = ISOBAR_START_T + Q / cp;
  const share = R_GAS / cp;
  const V1 = (R_GAS * ISOBAR_START_T) / P;
  return { V1, V2: (R_GAS * T2) / P, T2, W: share * Q, dU: Q - share * Q, share };
}

// ── Constant volume: air in a closed jar ────────────────────────────────────

export const JAR = {
  /** Volume, m³ (one litre), and area of the lid, m² (8 cm across). */
  volume: 1e-3,
  lidArea: 50e-4,
  /** Pressure of the room, Pa: one standard atmosphere. */
  outside: 101_325,
} as const;

const ZERO_C = 273.15;

export interface JarState {
  /** Pressure of the air inside, Pa. */
  P: number;
  /** Heat taken in since the jar was closed, J; equal to ΔU. */
  Q: number;
  /** Net outward push on the lid, N; negative when the room pushes it in. */
  push: number;
}

/** Dry air closed in at `closedC` under room pressure and then brought to `nowC`. */
export function closedJar(closedC: number, nowC: number): JarState {
  const T0 = closedC + ZERO_C;
  const T = nowC + ZERO_C;
  if (T0 <= 0 || T <= 0) throw new RangeError("temperatures must be above absolute zero");
  const P = (JAR.outside * T) / T0;
  const n = (JAR.outside * JAR.volume) / (R_GAS * T0);
  return { P, Q: n * DIATOMIC.cv * (T - T0), push: (P - JAR.outside) * JAR.lidArea };
}

// ── Constant temperature: equal ratios of volume, equal work ────────────────

export interface DoublingStrip {
  from: number;
  to: number;
  /** Area under the isotherm between the two volumes, J (positive). */
  work: number;
}

/** Cut the span between two volumes at every doubling of the smaller one. */
export function doublingStrips(T: number, Va: number, Vb: number, n = 1): DoublingStrip[] {
  const lo = Math.min(Va, Vb);
  const hi = Math.max(Va, Vb);
  const strips: DoublingStrip[] = [];
  for (let from = lo; from < hi * (1 - 1e-12); from *= 2) {
    const to = Math.min(2 * from, hi);
    strips.push({ from, to, work: isothermalWork(n, T, from, to) });
  }
  return strips;
}

/** Work of n moles in doubling their volume at temperature T: nRT ln 2. */
export function workPerDoubling(T: number, n = 1): number {
  return n * R_GAS * T * Math.LN2;
}

// ── The two heat capacities against temperature ─────────────────────────────

export interface HeatCapacityPair {
  cv: number;
  cp: number;
  gamma: number;
}

/** C_V, C_P in J/(mol·K) and their ratio for an ideal gas of these molecules; null where it is not a gas at 1 atm. */
export function heatCapacityPair(gas: GammaGas, T: number): HeatCapacityPair | null {
  if (T < GAMMA_GASES[gas].from) return null;
  const cv = cvOverR(gas, T) * R_GAS;
  return { cv, cp: cv + R_GAS, gamma: (cv + R_GAS) / cv };
}

/**
 * C_P − C_V of a liquid or solid per mole, T·V·β²·K, from its molar volume (m³),
 * volume expansion coefficient β (1/K) and isothermal bulk modulus K (Pa).
 */
export function heatCapacityGap(T: number, molarVolume: number, beta: number, bulkModulus: number): number {
  return T * molarVolume * beta * beta * bulkModulus;
}
