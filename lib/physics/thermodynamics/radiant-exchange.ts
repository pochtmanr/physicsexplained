/**
 * Dictionary figure of wave 1, set 4 (thermal radiation): what one square
 * metre of a surface emits, what it absorbs from its surroundings, and the
 * difference. Pure TypeScript, SI units, temperatures in kelvin. React-free,
 * mirrored on iOS.
 *
 * Emissivities: en.wikipedia.org/wiki/Emissivity (table, opened 2026-12-27).
 * Where the table gives a range, the middle is used and the guide says so.
 * The surface is taken as grey (one emissivity at all wavelengths) and the
 * surroundings as a large enclosure at one temperature, so the absorbed part
 * is ε·σ·T₀⁴.
 */

import { STEFAN_BOLTZMANN, WIEN_DISPLACEMENT } from "@/lib/physics/constants";

export type RadiantSurfaceKey = "blackBody" | "skin" | "whitePaint" | "brick" | "oxidizedCopper" | "aluminiumFoil" | "polishedSilver";

/** Emissivity near room temperature. */
export const RADIANT_SURFACES: Readonly<Record<RadiantSurfaceKey, number>> = {
  blackBody: 1,
  /** Table: 0.97–0.999. */
  skin: 0.98,
  whitePaint: 0.9,
  brick: 0.9,
  oxidizedCopper: 0.87,
  aluminiumFoil: 0.03,
  polishedSilver: 0.02,
};

/** Power emitted by one square metre at temperature `tempK`: εσT⁴, W/m². */
export function emittedFlux(emissivity: number, tempK: number): number {
  if (tempK < 0) throw new RangeError("temperature must not be negative");
  return emissivity * STEFAN_BOLTZMANN * tempK ** 4;
}

/** Power one square metre absorbs from surroundings at `surroundingsK`: εσT₀⁴, W/m². */
export function absorbedFlux(emissivity: number, surroundingsK: number): number {
  return emittedFlux(emissivity, surroundingsK);
}

/** Net loss of one square metre: εσ(T⁴ − T₀⁴), W/m². Negative when the surface gains. */
export function netFlux(emissivity: number, tempK: number, surroundingsK: number): number {
  return emittedFlux(emissivity, tempK) - absorbedFlux(emissivity, surroundingsK);
}

/** Wavelength at which a black body at `tempK` emits most strongly, m (Wien's displacement law). */
export function peakWavelength(tempK: number): number {
  if (tempK <= 0) throw new RangeError("temperature must be positive");
  return WIEN_DISPLACEMENT / tempK;
}

/**
 * Temperature at which a surface that absorbs `absorbedWPerM2` on every
 * square metre and emits with emissivity ε is in balance: T = (q/εσ)^¼, K.
 */
export function balanceTemperature(absorbedWPerM2: number, emissivity = 1): number {
  if (absorbedWPerM2 < 0 || emissivity <= 0) throw new RangeError("flux must not be negative and emissivity must be positive");
  return (absorbedWPerM2 / (emissivity * STEFAN_BOLTZMANN)) ** 0.25;
}

/**
 * The same net loss written as h_r·(T − T₀), W/(m²·K):
 * h_r = εσ(T² + T₀²)(T + T₀). Tends to 4εσT³ for a small difference.
 */
export function radiativeCoefficient(emissivity: number, tempK: number, surroundingsK: number): number {
  return emissivity * STEFAN_BOLTZMANN * (tempK ** 2 + surroundingsK ** 2) * (tempK + surroundingsK);
}
