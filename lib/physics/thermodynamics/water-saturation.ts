/**
 * Dictionary figures of wave 1, set 5 (latent heat, phase transition, triple
 * point): water along its liquid–vapour line, ice melting in a drink, and the
 * contents of a triple-point cell.
 *
 * Saturated densities: Wagner and Pruss, "International equations for the
 * saturation properties of ordinary water substance", J. Phys. Chem. Ref.
 * Data 22, 783 (1993), eqs. 2 and 3 (IAPWS SR1-86, revised 1992). The vapour
 * pressure and the sublimation line come from `phase-diagram.ts`.
 *
 * The latent heat of vaporisation is not a separate table here. It follows
 * from the measured line and the two densities by the Clapeyron equation,
 * L = T·(v_g − v_l)·dP/dT, which is exact along a coexistence line.
 *
 * React-free. SI units: K, Pa, kg, J.
 */

import { C_ICE, C_WATER, L_FUSION } from "./phase-change";
import { LINES, sublimationPressure, vapourPressure } from "./phase-diagram";

const W = LINES.water;

/** Density of water at its critical point, kg/m³ (Wagner and Pruss). */
export const WATER_CRITICAL_DENSITY = 322;
/** 0 °C in kelvin. */
export const ZERO_CELSIUS_K = 273.15;

const LIQ_B = [1.99274064, 1.09965342, -0.510839303, -1.75493479, -45.5170352, -6.74694450e5];
const LIQ_E = [1 / 3, 2 / 3, 5 / 3, 16 / 3, 43 / 3, 110 / 3];
const VAP_C = [-2.0315024, -2.6830294, -5.38626492, -17.2991605, -44.7586581, -63.9201063];
const VAP_E = [2 / 6, 4 / 6, 8 / 6, 18 / 6, 37 / 6, 71 / 6];

function clampToLine(tempK: number): number {
  return Math.min(Math.max(tempK, W.tripleK), W.criticalK);
}

/** Density of liquid water in balance with its vapour at `tempK`, kg/m³. */
export function saturatedLiquidDensity(tempK: number): number {
  const theta = 1 - clampToLine(tempK) / W.criticalK;
  let s = 1;
  for (let i = 0; i < LIQ_B.length; i++) s += LIQ_B[i] * Math.pow(theta, LIQ_E[i]);
  return WATER_CRITICAL_DENSITY * s;
}

/** Density of water vapour in balance with the liquid at `tempK`, kg/m³. */
export function saturatedVapourDensity(tempK: number): number {
  const theta = 1 - clampToLine(tempK) / W.criticalK;
  let s = 0;
  for (let i = 0; i < VAP_C.length; i++) s += VAP_C[i] * Math.pow(theta, VAP_E[i]);
  return WATER_CRITICAL_DENSITY * Math.exp(s);
}

/** Volume one kilogram gains on turning from liquid to vapour at `tempK`, m³/kg. */
export function vaporisationVolumeChange(tempK: number): number {
  return 1 / saturatedVapourDensity(tempK) - 1 / saturatedLiquidDensity(tempK);
}

/** Slope dP/dT of the liquid–vapour line of water at `tempK`, Pa/K. */
export function vapourPressureSlope(tempK: number): number {
  const h = 1e-3;
  const T = Math.min(Math.max(tempK, W.tripleK + h), W.criticalK - h);
  return (vapourPressure("water", T + h) - vapourPressure("water", T - h)) / (2 * h);
}

/**
 * Latent heat of vaporisation of water at `tempK`, J/kg, by the Clapeyron
 * equation. 2501 kJ/kg at the triple point, 2256 at 100 °C, zero at the
 * critical point. Zero above it.
 */
export function latentHeatOfVaporisation(tempK: number): number {
  if (tempK >= W.criticalK) return 0;
  const T = Math.max(tempK, W.tripleK);
  return T * vaporisationVolumeChange(T) * vapourPressureSlope(T);
}

/**
 * The part of the latent heat that is work done in pushing the surroundings
 * back at the saturation pressure, P·(v_g − v_l), J/kg.
 */
export function vaporisationWork(tempK: number): number {
  if (tempK >= W.criticalK) return 0;
  const T = Math.max(tempK, W.tripleK);
  return vapourPressure("water", T) * vaporisationVolumeChange(T);
}

/** The rest of the latent heat: the rise in internal energy, J/kg. */
export function vaporisationInternalEnergy(tempK: number): number {
  return latentHeatOfVaporisation(tempK) - vaporisationWork(tempK);
}

// ── Ice in a drink ──────────────────────────────────────────────────────────

export interface IceDrinkResult {
  /** Final temperature of the drink, °C. */
  finalC: number;
  /** Mass of ice that melts, kg. */
  meltedKg: number;
  /** Heat the drink gives up, J. */
  heatJ: number;
  /** Fall in temperature that the melting alone causes, K. */
  dropByMeltingK: number;
  /** Further fall caused by warming the meltwater from 0 °C, K. */
  dropByMeltwaterK: number;
}

/**
 * Ice at 0 °C dropped into a drink (taken as water) in an insulated glass.
 * If the drink cannot melt all the ice, it ends at 0 °C with ice left over.
 *
 * @param iceKg mass of ice at 0 °C
 * @param drinkKg mass of the drink
 * @param drinkC starting temperature of the drink, °C (≥ 0)
 */
export function iceInDrink(iceKg: number, drinkKg: number, drinkC: number): IceDrinkResult {
  if (drinkKg <= 0) throw new RangeError("the drink must have mass");
  const ice = Math.max(0, iceKg);
  const start = Math.max(0, drinkC);
  const available = drinkKg * C_WATER * start;
  const needed = ice * L_FUSION;
  if (needed >= available) {
    return { finalC: 0, meltedKg: available / L_FUSION, heatJ: available, dropByMeltingK: start, dropByMeltwaterK: 0 };
  }
  const afterMelting = start - needed / (drinkKg * C_WATER);
  const finalC = (drinkKg * afterMelting) / (drinkKg + ice);
  return {
    finalC,
    meltedKg: ice,
    heatJ: drinkKg * C_WATER * (start - finalC),
    dropByMeltingK: start - afterMelting,
    dropByMeltwaterK: afterMelting - finalC,
  };
}

/** Final temperature when the same mass of water at 0 °C is added instead of ice, °C. */
export function coldWaterInDrink(coldKg: number, drinkKg: number, drinkC: number): number {
  return (drinkKg * Math.max(0, drinkC)) / (drinkKg + Math.max(0, coldKg));
}

/**
 * Temperature of the ice side after it has taken in `heatJ`: 0 °C until all of
 * it has melted, then the meltwater warming. °C.
 */
export function iceSideTemperature(iceKg: number, heatJ: number): number {
  const needed = iceKg * L_FUSION;
  if (heatJ <= needed || iceKg <= 0) return 0;
  return (heatJ - needed) / (iceKg * C_WATER);
}

// ── A triple-point cell ─────────────────────────────────────────────────────

export interface TripleCellState {
  /** Temperature in the cell, K. */
  tempK: number;
  /** Pressure of the vapour in the cell, Pa. */
  pressurePa: number;
  /** Fraction of the mass that is ice, 0 to 1. */
  iceFraction: number;
  /** True while ice, water and vapour are all present. */
  threePhases: boolean;
}

/**
 * A sealed cell holding only water substance: `massKg` in all, a fraction
 * `iceFraction0` of it ice, the rest liquid, with vapour above. `heatJ` is
 * heat added (positive) or removed (negative) from that state.
 *
 * While both ice and liquid are left, the heat only changes their shares and
 * the cell stays at 273.16 K and 611.657 Pa. Once the ice is gone the water
 * warms along the liquid–vapour line; once the liquid is gone the ice cools
 * along the sublimation line. The vapour's own mass and heat are neglected
 * (a few milligrams in a real cell).
 */
export function tripleCellState(heatJ: number, massKg = 0.5, iceFraction0 = 0.5): TripleCellState {
  const toMeltAll = massKg * iceFraction0 * L_FUSION;
  const toFreezeAll = massKg * (1 - iceFraction0) * L_FUSION;
  if (heatJ > toMeltAll) {
    const tempK = Math.min(W.tripleK + (heatJ - toMeltAll) / (massKg * C_WATER), W.criticalK);
    return { tempK, pressurePa: vapourPressure("water", tempK), iceFraction: 0, threePhases: false };
  }
  if (heatJ < -toFreezeAll) {
    const tempK = Math.max(W.tripleK - (-heatJ - toFreezeAll) / (massKg * C_ICE), W.minK);
    return { tempK, pressurePa: sublimationPressure("water", tempK), iceFraction: 1, threePhases: false };
  }
  const iceFraction = iceFraction0 - heatJ / (massKg * L_FUSION);
  return {
    tempK: W.tripleK,
    pressurePa: W.triplePa,
    iceFraction: Math.min(1, Math.max(0, iceFraction)),
    threePhases: iceFraction > 0 && iceFraction < 1,
  };
}
