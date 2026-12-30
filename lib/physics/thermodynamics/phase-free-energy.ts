/**
 * FIG.22a: the Gibbs free energy of ice and of water against temperature, at
 * one atmosphere. The phase with the lower G per mole is the stable one, and
 * the curves cross at the melting point.
 *
 * Each curve is G(T) = H(T) − T S(T) with a constant heat capacity, measured
 * from the common value at 273.15 K. Its slope is −S. The entropy of water is
 * the CODATA value 69.95 J/(mol·K) at 298.15 K, brought down to 273.15 K; that
 * of ice is lower by L/T. Dissolved particles lower the G of the water by
 * R T ln(1 − x) per mole of water (ideal solution) and leave the ice alone.
 */

import { R_GAS } from "./entropy";
import { C_ICE, C_WATER } from "./phase-change";

export const MELT_K = 273.15;
/** Molar heat of melting, J/mol. */
export const MOLAR_FUSION = 6010;
/** Molar mass of water, kg/mol. */
export const WATER_KG_PER_MOL = 0.018015;
export const CP_ICE = C_ICE * WATER_KG_PER_MOL;
export const CP_WATER = C_WATER * WATER_KG_PER_MOL;
/** CODATA standard entropy of liquid water at 298.15 K, J/(mol·K). */
export const S_WATER_298 = 69.95;

export const S_WATER_MELT = S_WATER_298 - CP_WATER * Math.log(298.15 / MELT_K);
export const S_ICE_MELT = S_WATER_MELT - MOLAR_FUSION / MELT_K;

/** G − G(273.15 K) of a phase with entropy s0 at 273.15 K and constant heat capacity, J/mol. */
function gibbsFromMelt(T: number, s0: number, cp: number): number {
  return cp * (T - MELT_K - T * Math.log(T / MELT_K)) - s0 * (T - MELT_K);
}

export const gibbsIce = (T: number): number => gibbsFromMelt(T, S_ICE_MELT, CP_ICE);

/** `x` is the share of dissolved particles among all particles in the water. */
export const gibbsWater = (T: number, x = 0): number =>
  gibbsFromMelt(T, S_WATER_MELT, CP_WATER) + (x > 0 ? R_GAS * T * Math.log(1 - x) : 0);

export interface MeltingLedger {
  /** Enthalpy taken in, T ΔS and ΔG when one mole of ice melts, J/mol. */
  dH: number;
  tdS: number;
  dG: number;
}

export function meltingLedger(T: number, x = 0): MeltingLedger {
  const dH = MOLAR_FUSION + (CP_WATER - CP_ICE) * (T - MELT_K);
  const dG = gibbsWater(T, x) - gibbsIce(T);
  return { dH, tdS: dH - dG, dG };
}

/** Temperature at which ice and water with dissolved particles have equal G, K. */
export function freezingPoint(x = 0): number {
  let lo = 200;
  let hi = MELT_K;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (meltingLedger(mid, x).dG > 0) lo = mid;
    else hi = mid;
  }
  return x > 0 ? (lo + hi) / 2 : MELT_K;
}
