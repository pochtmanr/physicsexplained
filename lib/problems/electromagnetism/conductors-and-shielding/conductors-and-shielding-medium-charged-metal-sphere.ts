/**
 * MEDIUM — The surface of a charged metal sphere.
 *
 * A metal sphere of radius 0.10 m carries +30 nC. Find the surface charge
 * density and the field just outside the surface.
 *
 * Steps:
 *   1. σ = Q / (4π·R²)     (all the charge sits evenly on the surface)
 *   2. E = σ / ε₀          (the same as Q / (4π·ε₀·R²))
 */

import { surfaceFieldFromSigma } from "@/lib/physics/conductors";

export const inputs: Record<string, { value: number; units: string }> = {
  Q: { value: 30, units: "nC" },
  R: { value: 0.1, units: "m" },
  eps_0: { value: 8.85e-12, units: "F/m" },
};

export function solve(): Record<string, number> {
  const R = inputs.R.value;
  const sigma = (inputs.Q.value * 1e-9) / (4 * Math.PI * R * R);
  const E = surfaceFieldFromSigma(sigma, inputs.eps_0.value);
  return { sigma: sigma * 1e6, E }; // µC/m², N/C
}
