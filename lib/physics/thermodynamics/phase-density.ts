/**
 * Dictionary figure of wave 1, set 4 (phase): the density of H₂O at one
 * atmosphere from −40 °C to 140 °C, through its three phases, and the mean
 * distance between molecules that follows from it.
 *
 *  - Ice Ih: a straight line through 916.7 kg/m³ at 0 °C
 *    (en.wikipedia.org/wiki/Properties_of_water) with the slope of the table
 *    at engineeringtoolbox.com/ice-thermal-properties-d_576.html
 *    (916.2 at 0 °C to 925.7 at −100 °C: −0.09 kg/m³ per kelvin). Both opened 2026-12-27.
 *  - Liquid: the saturated-liquid density of Wagner and Pruss
 *    (`water-saturation.ts`). Between 0 and 100 °C the saturation pressure is
 *    at most one atmosphere, and that difference changes the density by less
 *    than 0.01 %.
 *  - Steam: the saturated-vapour density at the normal boiling point, scaled
 *    as an ideal gas at constant pressure (ρ ∝ 1/T). At 140 °C this is within
 *    about 1 % of steam tables.
 *
 * React-free. Temperatures in °C, densities in kg/m³. Mirrored on iOS.
 */

import { BOLTZMANN_CONSTANT } from "@/lib/physics/constants";
import { ATMOSPHERE_PA, boilingTemperature } from "./phase-diagram";
import { saturatedLiquidDensity, saturatedVapourDensity } from "./water-saturation";

const ZERO_C_K = 273.15;
/** Mass of one H₂O molecule, kg (18.015 u). */
export const WATER_MOLECULE_KG = 18.015 * 1.66053906892e-27;
/** Density of ice Ih at 0 °C, kg/m³. */
export const ICE_DENSITY_0C = 916.7;
/** Change of the density of ice per kelvin, kg/(m³·K). */
export const ICE_DENSITY_SLOPE = -0.09;
/** Normal boiling point of water, K (from the vapour-pressure line: 373.12 K). */
export const BOIL_1ATM_K = boilingTemperature("water", ATMOSPHERE_PA) ?? 373.124;
export const BOIL_1ATM_C = BOIL_1ATM_K - ZERO_C_K;

export type WaterPhase = "ice" | "water" | "steam";

/** Density of ice Ih at `tempC` (≤ 0), kg/m³. */
export function iceDensity(tempC: number): number {
  return ICE_DENSITY_0C + ICE_DENSITY_SLOPE * tempC;
}

/** Density of liquid water at `tempC` (0 to the boiling point), kg/m³. */
export function liquidWaterDensity(tempC: number): number {
  return saturatedLiquidDensity(tempC + ZERO_C_K);
}

/** Density of steam at one atmosphere and `tempC` (at or above the boiling point), kg/m³. */
export function steamDensity(tempC: number): number {
  return (saturatedVapourDensity(BOIL_1ATM_K) * BOIL_1ATM_K) / (tempC + ZERO_C_K);
}

/** The phase of H₂O that is stable at one atmosphere and `tempC`. At 0 °C and at the boiling point the liquid is returned. */
export function phaseAtOneAtmosphere(tempC: number): WaterPhase {
  if (tempC < 0) return "ice";
  if (tempC > BOIL_1ATM_C) return "steam";
  return "water";
}

/** Density of the stable phase at one atmosphere and `tempC`, kg/m³. */
export function densityAtOneAtmosphere(tempC: number): number {
  const phase = phaseAtOneAtmosphere(tempC);
  if (phase === "ice") return iceDensity(tempC);
  if (phase === "steam") return steamDensity(tempC);
  return liquidWaterDensity(tempC);
}

/** Mean distance between neighbouring molecules at a given density: (m/ρ)^⅓, m. */
export function meanMolecularSpacing(density: number): number {
  if (!(density > 0)) throw new RangeError("density must be positive");
  return Math.cbrt(WATER_MOLECULE_KG / density);
}

/** Fraction by which water expands on freezing at 0 °C (about 0.09). */
export function freezingExpansion(): number {
  return liquidWaterDensity(0) / iceDensity(0) - 1;
}

/** Factor by which water expands on boiling at one atmosphere (about 1600). */
export function boilingExpansion(): number {
  return liquidWaterDensity(BOIL_1ATM_C) / steamDensity(BOIL_1ATM_C);
}

/** Density an ideal gas of H₂O molecules would have at one atmosphere and `tempC`, kg/m³; a check on `steamDensity`. */
export function idealSteamDensity(tempC: number): number {
  return (ATMOSPHERE_PA * WATER_MOLECULE_KG) / (BOLTZMANN_CONSTANT * (tempC + ZERO_C_K));
}
