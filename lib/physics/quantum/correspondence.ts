/**
 * Bohr's correspondence principle in hydrogen (Quantum § 05, dictionary
 * figure for `correspondence-principle`).
 *
 * Pure functions, no React. Constants come from `lib/physics/constants.ts`.
 * In the Bohr model the electron on orbit n goes round at
 *   f_orb(n) = v_n / (2π r_n) = 2 Z² R∞ c (μ/m_e) / n³,
 * and the jump n → n − Δn emits light of frequency
 *   ν = Z² R∞ c (μ/m_e) (1/(n − Δn)² − 1/n²).
 * For large n, ν → Δn · f_orb(n): the Δn-th harmonic of the classical orbit.
 */

import { RYDBERG_CONSTANT, SPEED_OF_LIGHT } from "@/lib/physics/constants";
import { reducedMassFactor } from "@/lib/physics/quantum/bohr";

/** Orbital frequency of the Bohr electron on level n, in Hz (f_orb(1) ≈ 6.58 × 10¹⁵ Hz). */
export function orbitalFrequencyHz(n: number, Z = 1, nucleusMassKg: number = Infinity): number {
  return (2 * Z * Z * RYDBERG_CONSTANT * SPEED_OF_LIGHT * reducedMassFactor(nucleusMassKg)) / n ** 3;
}

/** Frequency of the photon emitted in the jump nUpper → nLower, in Hz. */
export function jumpFrequencyHz(
  nUpper: number,
  nLower: number,
  Z = 1,
  nucleusMassKg: number = Infinity,
): number {
  return (
    Z * Z * RYDBERG_CONSTANT * SPEED_OF_LIGHT * reducedMassFactor(nucleusMassKg) *
    (1 / (nLower * nLower) - 1 / (nUpper * nUpper))
  );
}

/**
 * ν(n → n − Δn) / (Δn · f_orb(n)): how far the quantum jump is from the
 * classical harmonic. Independent of Z and the nuclear mass; tends to 1 as
 * n → ∞, with 1 + 3/(2n) as the first correction for Δn = 1. Defined for n > Δn.
 */
export function correspondenceRatio(n: number, dn = 1): number {
  return jumpFrequencyHz(n, n - dn) / (dn * orbitalFrequencyHz(n));
}
