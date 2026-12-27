/**
 * The adiabatic exponent γ = C_p/C_v of a dilute gas against temperature.
 * C_v = C_p − R, so γ = 1 + R/C_v. Every molecule has 3/2 R from moving about.
 * Rotation and vibration join in as the gas warms, because their energies come
 * in steps that are large at low temperature.
 */

import { einsteinFactor } from "./equipartition";

export type GammaGas = "helium" | "hydrogen" | "nitrogen" | "carbonDioxide";

export const GAMMA_GASES: Readonly<
  Record<GammaGas, {
    /** Temperature at which it becomes a gas at atmospheric pressure, K. */
    from: number;
    /** Characteristic temperatures of its vibrations, K, with repeats listed. */
    vibrations: readonly number[];
  }>
> = {
  helium: { from: 4.2, vibrations: [] },
  hydrogen: { from: 20.3, vibrations: [5987] },
  nitrogen: { from: 77.4, vibrations: [3353] },
  carbonDioxide: { from: 194.7, vibrations: [960, 960, 1997, 3380] },
};

/** Rotational temperature of H₂, K. */
export const HYDROGEN_THETA_ROT = 85.3;

/** C/R of rotation for levels J = first, first + 2, …, of a molecule like H₂. */
function rotationLadder(T: number, first: 0 | 1): number {
  let z = 0;
  let e = 0;
  let e2 = 0;
  // Energies are counted from the lowest level of the ladder, so z never underflows.
  const base = first * (first + 1) * HYDROGEN_THETA_ROT;
  for (let J = first; J < 60; J += 2) {
    const E = J * (J + 1) * HYDROGEN_THETA_ROT - base;
    const w = (2 * J + 1) * Math.exp(-E / T);
    z += w;
    e += w * E;
    e2 += w * E * E;
  }
  return (e2 / z - (e / z) ** 2) / (T * T);
}

/** C_v/R of the gas at temperature T (K). */
export function cvOverR(gas: GammaGas, T: number): number {
  const vibration = GAMMA_GASES[gas].vibrations.reduce((sum, theta) => sum + einsteinFactor(theta, T), 0);
  if (gas === "helium") return 1.5;
  // Ordinary hydrogen: one part of the even ladder to three of the odd one.
  const rotation = gas === "hydrogen" ? 0.25 * rotationLadder(T, 0) + 0.75 * rotationLadder(T, 1) : 1;
  return 1.5 + rotation + vibration;
}

/** γ = 1 + R/C_v at temperature T (K). */
export function gammaAt(gas: GammaGas, T: number): number {
  return 1 + 1 / cvOverR(gas, T);
}
