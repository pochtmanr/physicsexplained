/**
 * CHALLENGE — Two parallel charged sheets with unequal charge.
 *
 * Two large parallel sheets carry +4.0 µC/m² and −1.0 µC/m². Find the field
 * between them, the field outside them, and the ratio of the two.
 *
 * Steps:
 *   1. Between: the two sheet fields point the same way, (σ₁ − σ₂) / (2ε₀)
 *   2. Outside: they point opposite ways, |σ₁ + σ₂| / (2ε₀)
 *   3. Ratio: (σ₁ − σ₂) / (σ₁ + σ₂)
 */

import { fieldFromPlaneSymmetry } from "@/lib/physics/gauss";

export const inputs: Record<string, { value: number; units: string }> = {
  sigma_1: { value: 4, units: "µC/m²" },
  sigma_2: { value: -1, units: "µC/m²" },
  eps_0: { value: 8.85e-12, units: "F/m" },
};

export function solve(): Record<string, number> {
  const eps0 = inputs.eps_0.value;
  // Each sheet's field, signed: positive means pointing away from that sheet.
  const E1 = fieldFromPlaneSymmetry(inputs.sigma_1.value * 1e-6, eps0);
  const E2 = fieldFromPlaneSymmetry(inputs.sigma_2.value * 1e-6, eps0);
  const E_between = Math.abs(E1 - E2);
  const E_outside = Math.abs(E1 + E2);
  return { E_between, E_outside, ratio: E_between / E_outside };
}
