/**
 * HARD — The charge a thunderstorm induces on a car roof.
 *
 * Under a thundercloud the field near the ground is 2.0 × 10⁴ V/m, pointing
 * straight down. Find the surface charge density it induces on a car's flat
 * 3.0 m² metal roof, and the total induced charge.
 *
 * Steps:
 *   1. σ = ε₀·E          (the field just outside a conductor is σ / ε₀)
 *   2. Q = σ·A
 */

import { induceChargeOnPlane } from "@/lib/physics/conductors";

export const inputs: Record<string, { value: number; units: string }> = {
  E_0: { value: 2.0e4, units: "V/m" },
  A: { value: 3.0, units: "m²" },
  eps_0: { value: 8.85e-12, units: "F/m" },
};

export function solve(): Record<string, number> {
  const eps0 = inputs.eps_0.value;
  const sigma = induceChargeOnPlane(inputs.E_0.value, 1, eps0); // charge per 1 m²
  const Q = induceChargeOnPlane(inputs.E_0.value, inputs.A.value, eps0);
  return { sigma: sigma * 1e6, Q: Q * 1e6 }; // µC/m², µC
}
