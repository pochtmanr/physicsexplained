/**
 * FIG.19 EQUIPARTITION AND DEGREES OF FREEDOM — the classical counting rules.
 *
 * In classical thermal equilibrium every quadratic term in the energy holds
 * ½k_BT on average. With f such terms per molecule:
 *
 *   ⟨E⟩ = (f/2) k_B T   per molecule
 *   C_V = (f/2) R       per mole
 *   γ   = C_P/C_V = (f+2)/f   for an ideal gas
 *
 * f = 3 for single atoms, 5 for a two-atom molecule that turns but does not
 * vibrate, 7 when it vibrates too (a vibration has two terms), 6 for an atom
 * held in a crystal.
 *
 * `einsteinFactor` is the quantum correction for one vibration. The heat
 * capacity of real gases against temperature, hydrogen included, is in
 * gas-gamma.ts, which holds the only vibrational temperatures of the site:
 * rotation is a rotor there, not an oscillator.
 *
 * SI units. React-free.
 */
import { BOLTZMANN_CONSTANT } from "../constants";

/** Molar gas constant, J/(mol·K). */
export const R_GAS = 8.314462618;

/** Boltzmann constant, J/K. */
export const K_B = BOLTZMANN_CONSTANT;

/** Molar heat capacity at constant volume from f quadratic terms: (f/2)R. */
export function cvMolar(f: number): number {
  return (f / 2) * R_GAS;
}

/** Adiabatic exponent γ = C_P/C_V = (f+2)/f. */
export function gamma(f: number): number {
  return (f + 2) / f;
}

/** Average energy per molecule with f quadratic terms: (f/2)k_BT, J. */
export function energyPerMolecule(f: number, T: number): number {
  return (f / 2) * K_B * T;
}

/**
 * Heat capacity of one quantum vibration of characteristic temperature θ, as a
 * share of R per mole:
 *
 *   x = θ/T,   c(x) = x² e^x / (e^x − 1)²
 *
 * It rises with T, from 0 (frozen) to 1 (classical). Guarded for large and
 * small x.
 */
export function einsteinFactor(theta: number, T: number): number {
  if (T <= 0) return 0;
  const x = theta / T;
  if (x < 1e-6) return 1; // T ≫ θ: fully thawed
  if (x > 40) return x * x * Math.exp(-x); // (1 − e^−x)² ≈ 1; avoids overflow
  const ex = Math.exp(x);
  const d = ex - 1;
  return (x * x * ex) / (d * d);
}
