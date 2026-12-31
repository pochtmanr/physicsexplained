/**
 * FIG.30 THE THIRD LAW — residual entropies, the low-temperature heat
 * capacities of a solid, and the temperature after repeated cooling steps.
 * The maths of the figures is in third-law-figures.ts.
 *
 * Temperatures are kelvin, entropies J/(mol·K). React-free, typed.
 */

import { K_B } from "./distributions";
import { R_GAS, N_A } from "./ideal-gas";

export { K_B, R_GAS, N_A };

/**
 * Pauling's residual entropy of ice, per molecule: k_B ln(3/2).
 *
 * The Bernal–Fowler ice rules say each oxygen has two protons close and two
 * far (each H bonded to one O, one H per bond). Pauling's 1935 counting
 * argument: 2^(2N) proton placements on the 2N bonds, of which a fraction
 * (6/16) survive the rules at each oxygen, giving Ω ≈ 2^(2N)(6/16)^N = (3/2)^N.
 * So S = k_B ln(3/2) per molecule — about 3.37 J/(mol·K).
 *
 * Giauque and Stout measured 3.4 ± 0.2 J/(mol·K) in 1936.
 */
export const ICE_RESIDUAL_PER_MOLECULE = K_B * Math.log(1.5);

/** Pauling's ice residual entropy, per mole: R ln(3/2) ≈ 3.37 J/(mol·K). */
export const ICE_RESIDUAL_MOLAR = R_GAS * Math.log(1.5);

/**
 * Residual entropy of a substance with `omega` equally likely ground-state
 * configurations per molecule: S = R ln Ω per mole.
 *
 * Ω = 1 (a unique ground state) gives exactly zero — Planck's statement.
 * Ω = 3/2 gives ice. Ω = 2 gives carbon monoxide, whose molecules are so
 * nearly symmetric (CO vs OC) that they freeze in either orientation at
 * random: R ln 2 ≈ 5.76 J/(mol·K), against a measured ~4.6.
 *
 * @param omega ground-state degeneracy per molecule (≥ 1)
 * @returns molar residual entropy, J/(mol·K)
 */
export function residualEntropyMolar(omega: number): number {
  if (omega < 1) throw new RangeError("degeneracy must be at least 1");
  return R_GAS * Math.log(omega);
}

/**
 * Debye molar heat capacity in the low-temperature limit:
 *
 *   C_v = (12π⁴/5) R (T/θ_D)³.
 *
 * Lattice vibrations freeze out as the temperature falls,
 * so the heat capacity itself vanishes. Valid only for T well below θ_D: above
 * that it would pass the classical limit 3R.
 *
 * @param tK temperature, K
 * @param debyeTemperature θ_D, K
 */
export function debyeHeatCapacity(tK: number, debyeTemperature: number): number {
  if (tK < 0) throw new RangeError("temperature must be non-negative");
  if (debyeTemperature <= 0) throw new RangeError("θ_D must be positive");
  return DEBYE_COEFF * R_GAS * Math.pow(tK / debyeTemperature, 3);
}

/** 12π⁴/5 — the coefficient of the Debye T³ law. */
export const DEBYE_COEFF = (12 * Math.PI ** 4) / 5;

/**
 * Debye lattice entropy, integrating S = ∫₀ᵀ (C_v/T) dT with the T³ law:
 *
 *   S = (4π⁴/5) R (T/θ_D)³ = C_v(T)/3.
 *
 * It vanishes as T³, which is Planck's S → 0 made quantitative. Valid only for
 * T ≪ θ_D.
 */
export function debyeEntropy(tK: number, debyeTemperature: number): number {
  return debyeHeatCapacity(tK, debyeTemperature) / 3;
}

/**
 * Sommerfeld electronic entropy of a metal: S = γT, linear in T.
 *
 * Only electrons within ~k_BT of the Fermi surface can be excited, so their
 * contribution dies linearly rather than cubically — and therefore *dominates*
 * the T³ lattice term at low enough T. It still goes to zero, which is all the
 * third law asks.
 *
 * @param tK temperature, K
 * @param gamma Sommerfeld coefficient, J/(mol·K²) — 0.000695 for copper, 0.00135 for aluminium
 */
export function sommerfeldEntropy(tK: number, gamma: number): number {
  if (tK < 0) throw new RangeError("temperature must be non-negative");
  if (gamma < 0) throw new RangeError("γ must be non-negative");
  return gamma * tK;
}

/**
 * Temperature after `n` staircase steps: T_n = T_0 · rⁿ. Positive for every
 * finite n.
 */
export function staircaseTemperature(
  tStart: number,
  steps: number,
  ratio: number,
): number {
  if (tStart <= 0) throw new RangeError("starting temperature must be positive");
  if (steps < 0) throw new RangeError("steps must be non-negative");
  if (ratio <= 0 || ratio >= 1) throw new RangeError("ratio must lie in (0, 1)");
  return tStart * Math.pow(ratio, steps);
}

/**
 * How many steps to get from `tStart` down to `tTarget` — always finite for
 * any positive target, and infinite for a target of exactly zero, which is the
 * whole content of the law.
 *
 * @returns the step count, or Infinity if tTarget is 0
 */
export function stepsToReach(
  tStart: number,
  tTarget: number,
  ratio: number,
): number {
  if (tStart <= 0) throw new RangeError("starting temperature must be positive");
  if (tTarget < 0) throw new RangeError("target must be non-negative");
  if (ratio <= 0 || ratio >= 1) throw new RangeError("ratio must lie in (0, 1)");
  if (tTarget === 0) return Infinity;
  if (tTarget >= tStart) return 0;
  return Math.ceil(Math.log(tTarget / tStart) / Math.log(ratio));
}
