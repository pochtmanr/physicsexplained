/**
 * EXAM — A charge at the centre of a neutral metal shell.
 *
 * A +40 nC charge sits at the centre of a neutral metal shell with inner
 * radius 0.10 m and outer radius 0.12 m. Find the surface charge density on
 * the inner and outer surfaces, the field 0.050 m from the centre, and the
 * field 0.30 m from the centre.
 *
 * Steps:
 *   1. σ_in = −q / (4π·R₁²)       (the inner surface takes −q)
 *   2. σ_out = +q / (4π·R₂²)      (the outer surface takes +q; the shell stays neutral)
 *   3. E_a = q / (4π·ε₀·r_a²)     (in the cavity: only q is enclosed)
 *   4. E_b = q / (4π·ε₀·r_b²)     (outside: q − q + q = q is enclosed)
 */

import { fieldFromSphericalSymmetry } from "@/lib/physics/gauss";

export const inputs: Record<string, { value: number; units: string }> = {
  q: { value: 40, units: "nC" },
  R_1: { value: 0.1, units: "m" },
  R_2: { value: 0.12, units: "m" },
  r_a: { value: 0.05, units: "m" },
  r_b: { value: 0.3, units: "m" },
  eps_0: { value: 8.85e-12, units: "F/m" },
};

export function solve(): Record<string, number> {
  const q = inputs.q.value * 1e-9;
  const eps0 = inputs.eps_0.value;
  const sigma_in = -q / (4 * Math.PI * inputs.R_1.value ** 2);
  const sigma_out = q / (4 * Math.PI * inputs.R_2.value ** 2);
  const E_a = fieldFromSphericalSymmetry(q, inputs.r_a.value, eps0);
  // Enclosed at r_b: the point charge, the inner surface's −q and the outer surface's +q.
  const E_b = fieldFromSphericalSymmetry(q + -q + q, inputs.r_b.value, eps0);
  return { sigma_in: sigma_in * 1e6, sigma_out: sigma_out * 1e6, E_a, E_b }; // µC/m², N/C
}
