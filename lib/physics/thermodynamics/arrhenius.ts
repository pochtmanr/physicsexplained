/**
 * The Arrhenius equation k = A·e^(−Eₐ/RT): measured rate constants of two
 * reactions, the straight line of ln k against 1/T, and the activation energy
 * read off its slope. Temperatures in kelvin, energies in J/mol.
 */

import { R_GAS } from "./ideal-gas";

export interface RatePoint {
  /** K */
  T: number;
  /** Rate constant, in the reaction's own unit. */
  k: number;
}

export type ReactionId = "hydrogenIodide" | "nitrogenPentoxide";

/**
 * Measured rate constants.
 *
 * hydrogenIodide: 2 HI → H₂ + I₂, L/(mol·s); OpenStax Chemistry 2e, example 12.13.
 * nitrogenPentoxide: N₂O₅ in the gas phase, s⁻¹; Daniels and Johnston,
 * J. Am. Chem. Soc. 43, 53 (1921), table VI, given there per minute.
 */
export const RATE_DATA: Record<ReactionId, readonly RatePoint[]> = {
  hydrogenIodide: [
    { T: 555, k: 3.52e-7 },
    { T: 575, k: 1.22e-6 },
    { T: 645, k: 8.59e-5 },
    { T: 700, k: 1.16e-3 },
    { T: 781, k: 3.95e-2 },
  ],
  nitrogenPentoxide: [
    { T: 273.15, k: 4.72e-5 / 60 },
    { T: 298.15, k: 2.03e-3 / 60 },
    { T: 308.15, k: 8.08e-3 / 60 },
    { T: 318.15, k: 2.99e-2 / 60 },
    { T: 328.15, k: 9.0e-2 / 60 },
    { T: 338.15, k: 0.292 / 60 },
  ],
};

/** A line on the Arrhenius plot: ln k = lnA − Ea/(R·T). */
export interface ArrheniusLine {
  lnA: number;
  /** J/mol */
  Ea: number;
}

/** ln k on a line at temperature T. */
export function lnRate({ lnA, Ea }: ArrheniusLine, T: number): number {
  return lnA - Ea / (R_GAS * T);
}

/** Slope of the line of ln k against 1/T, K. */
export function arrheniusSlope(Ea: number): number {
  return -Ea / R_GAS;
}

function centre(points: readonly RatePoint[]): { x: number; y: number } {
  const n = points.length;
  return {
    x: points.reduce((s, p) => s + 1 / p.T, 0) / n,
    y: points.reduce((s, p) => s + Math.log(p.k), 0) / n,
  };
}

/** The best line with a given activation energy: it turns about the centre of the points. */
export function lineThroughData(points: readonly RatePoint[], Ea: number): ArrheniusLine {
  const { x, y } = centre(points);
  return { Ea, lnA: y + (Ea / R_GAS) * x };
}

/** Least-squares line of ln k against 1/T. */
export function fitArrhenius(points: readonly RatePoint[]): ArrheniusLine {
  const { x, y } = centre(points);
  let sxy = 0;
  let sxx = 0;
  for (const p of points) {
    const dx = 1 / p.T - x;
    sxy += dx * (Math.log(p.k) - y);
    sxx += dx * dx;
  }
  return lineThroughData(points, (-R_GAS * sxy) / sxx);
}

/** The largest factor (≥ 1) between a measured k and the line. */
export function worstFactor(points: readonly RatePoint[], line: ArrheniusLine): number {
  return Math.exp(Math.max(...points.map((p) => Math.abs(Math.log(p.k) - lnRate(line, p.T)))));
}

/** How many times faster a reaction runs at T2 than at T1. */
export function speedUp(Ea: number, T1: number, T2: number): number {
  return Math.exp((Ea / R_GAS) * (1 / T1 - 1 / T2));
}
