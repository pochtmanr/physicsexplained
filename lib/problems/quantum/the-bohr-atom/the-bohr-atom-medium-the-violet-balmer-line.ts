/**
 * MEDIUM — The violet Balmer line.
 *
 * Find the wavelength of the hydrogen line from n = 5 to n = 2 (Hγ) with the
 * Rydberg formula and R_H = 1.0968 × 10⁷ m⁻¹.
 *
 * Steps:
 *   1. 1/λ = R_H (1/2² − 1/5²)
 *   2. λ in nanometres
 */

import { rydbergWavelengthNm } from "@/lib/physics/quantum/bohr";

export const inputs: Record<string, { value: number; units: string }> = {
  R_H: { value: 1.0968e7, units: "m⁻¹" },
  n_u: { value: 5, units: "" },
  n_l: { value: 2, units: "" },
};

export function solve(): Record<string, number> {
  const { R_H, n_u, n_l } = inputs;
  const lambda = rydbergWavelengthNm(n_l.value, n_u.value, 1, R_H.value);
  return { inv_lambda: 1e9 / lambda, lambda };
}
