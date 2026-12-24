/**
 * HARD — Inside and outside a uniformly charged ball.
 *
 * A ball of plastic foam of radius 0.10 m carries 0.80 µC spread evenly through its
 * volume. Find the charge inside a Gaussian sphere of radius 0.050 m, the
 * field there, and the field 0.30 m from the centre.
 *
 * Steps:
 *   1. Q_enc = Q·(r₁/R)³                   (charge scales with volume)
 *   2. E_in = Q_enc / (4π·ε₀·r₁²)
 *   3. E_out = Q / (4π·ε₀·r₂²)             (the whole ball acts as a point)
 */

import { fieldFromSphericalSymmetry } from "@/lib/physics/gauss";

export const inputs: Record<string, { value: number; units: string }> = {
  Q: { value: 0.8, units: "µC" },
  R: { value: 0.1, units: "m" },
  r_1: { value: 0.05, units: "m" },
  r_2: { value: 0.3, units: "m" },
  eps_0: { value: 8.85e-12, units: "F/m" },
};

export function solve(): Record<string, number> {
  const eps0 = inputs.eps_0.value;
  const Q_enc = inputs.Q.value * (inputs.r_1.value / inputs.R.value) ** 3; // µC
  const E_in = fieldFromSphericalSymmetry(Q_enc * 1e-6, inputs.r_1.value, eps0);
  const E_out = fieldFromSphericalSymmetry(inputs.Q.value * 1e-6, inputs.r_2.value, eps0);
  return { Q_enc, E_in, E_out };
}
