/**
 * The figures of FIG.21 (the partition function), pure and in SI units.
 *
 * - FIG.21a: the terms of Z for evenly spaced levels, laid end to end.
 * - FIG.21b: the heat-capacity hump of a two-level system and its peak.
 * - FIG.21c: F, ⟨E⟩, S and C obtained from ln Z alone, by differentiation,
 *   for a two-level system, an oscillator and argon gas at a fixed volume.
 */

import { ATOMIC_MASS_UNIT, BOLTZMANN_CONSTANT, ELECTRON_VOLT } from "@/lib/physics/constants";
import {
  entropyFromLnZ,
  heatCapacityFromLnZ,
  meanEnergyFromLnZ,
  thermalWavelength,
} from "@/lib/physics/thermodynamics/partition-function";

const K = BOLTZMANN_CONSTANT;
const AVOGADRO = 6.02214076e23;
/** One millielectronvolt, J. */
export const MEV = ELECTRON_VOLT / 1000;

// ─── FIG.21a ───────────────────────────────────────────────────────────────

/** k_BT in meV. */
export const thermalEnergyMeV = (temperature: number) => (K * temperature) / MEV;

export interface StairTerm {
  /** Energy of the state above the lowest one, meV. */
  energy: number;
  /** Its Boltzmann factor, the term it adds to Z. */
  weight: number;
  /** Sum of all terms before it. */
  from: number;
  /** Sum of all terms up to and including it. */
  to: number;
}

/** The terms of Z for levels 0, ε, 2ε, … up to `top`, one state each (energies in meV). */
export function stairTerms(spacing: number, temperature: number, top: number): StairTerm[] {
  const kT = thermalEnergyMeV(temperature);
  const out: StairTerm[] = [];
  let sum = 0;
  for (let n = 0; n * spacing <= top + 1e-9; n++) {
    const weight = Math.exp((-n * spacing) / kT);
    out.push({ energy: n * spacing, weight, from: sum, to: sum + weight });
    sum += weight;
  }
  return out;
}

/** The whole sum for the endless ladder: 1/(1 − e^(−ε/k_BT)). */
export const stairTotal = (spacing: number, temperature: number) =>
  1 / (1 - Math.exp(-spacing / thermalEnergyMeV(temperature)));

// ─── FIG.21b, in units of the gap ε and of k_B ─────────────────────────────

/** Heat capacity over k_B of two levels at k_BT = τε: x²eˣ/(eˣ+1)², x = 1/τ. */
export function schottky(tau: number): number {
  const x = 1 / tau;
  // Divided through by eˣ twice, so that a small τ cannot overflow.
  const e = Math.exp(-x);
  return (x * x * e) / ((1 + e) * (1 + e));
}

/** The top of the hump: x tanh(x/2) = 2 there. */
export function schottkyPeak(): { tau: number; height: number } {
  let lo = 2;
  let hi = 3;
  for (let i = 0; i < 60; i++) {
    const x = (lo + hi) / 2;
    if (x * Math.tanh(x / 2) < 2) lo = x;
    else hi = x;
  }
  return { tau: 1 / lo, height: schottky(1 / lo) };
}

// ─── FIG.21c ───────────────────────────────────────────────────────────────

export type ThermoModelId = "twoLevel" | "oscillator" | "argon";
export type ThermoKey = "Z" | "F" | "E" | "S" | "C";
export type ThermoValues = Record<ThermoKey, number>;

export const ARGON_ATOM_MASS = 39.95 * ATOMIC_MASS_UNIT;
/** Volume per argon atom, m³, of the ideal gas at 298.15 K and 1 bar. It is kept fixed. */
export const ARGON_VOLUME_PER_ATOM = (K * 298.15) / 1e5;

/** V/(Nλ³) of the argon in FIG.21c. */
export const argonCells = (temperature: number) =>
  ARGON_VOLUME_PER_ATOM / Math.pow(thermalWavelength(temperature, ARGON_ATOM_MASS), 3);

/**
 * ln Z for each particle. The two small systems use reduced units: τ stands
 * for k_BT/ε, passed as the temperature at which k_B·T = τ joules. For argon
 * Z = (V/λ³)^N/N!, whose N-th root is e·V/(Nλ³) for large N.
 */
const LN_Z: Record<ThermoModelId, (temperature: number) => number> = {
  twoLevel: (T) => Math.log1p(Math.exp(-1 / (K * T))),
  oscillator: (T) => -Math.log1p(-Math.exp(-1 / (K * T))),
  argon: (T) => Math.log(argonCells(T)) + 1,
};

/**
 * Z and the four quantities taken from it. `x` is k_BT/ε for the small systems
 * (F and E then in units of ε, S and C in units of k_B) and the temperature in
 * kelvin for argon (kJ/mol and J/(mol·K)); its Z is the N-th root over 10⁷.
 */
export function thermoFromZ(model: ThermoModelId, x: number): ThermoValues {
  const lnZ = LN_Z[model];
  const T = model === "argon" ? x : x / K;
  const energyUnit = model === "argon" ? AVOGADRO / 1000 : 1;
  const heatUnit = model === "argon" ? AVOGADRO : 1 / K;
  return {
    Z: Math.exp(lnZ(T)) / (model === "argon" ? 1e7 : 1),
    F: -K * T * lnZ(T) * energyUnit,
    E: meanEnergyFromLnZ(lnZ, T) * energyUnit,
    S: entropyFromLnZ(lnZ, T) * heatUnit,
    C: heatCapacityFromLnZ(lnZ, T) * heatUnit,
  };
}
