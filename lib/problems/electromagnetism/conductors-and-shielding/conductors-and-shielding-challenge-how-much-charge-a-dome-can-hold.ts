/**
 * CHALLENGE — The most charge a Van de Graaff dome can hold.
 *
 * Air breaks down at 3.0 × 10⁶ V/m. Find the largest surface charge density,
 * the largest charge, and the highest potential a 0.15 m radius metal dome
 * can reach before it sparks.
 *
 * Steps:
 *   1. σ_max = ε₀·E_max
 *   2. Q_max = σ_max·4π·R²
 *   3. V_max = k·Q/R = (k·Q/R²)·R = E_max·R
 */

import { induceChargeOnPlane } from "@/lib/physics/conductors";

export const inputs: Record<string, { value: number; units: string }> = {
  E_max: { value: 3.0e6, units: "V/m" },
  R: { value: 0.15, units: "m" },
  eps_0: { value: 8.85e-12, units: "F/m" },
};

export function solve(): Record<string, number> {
  const eps0 = inputs.eps_0.value;
  const R = inputs.R.value;
  // σ = ε₀·E_max: the charge per square metre that makes a surface field of E_max.
  const sigma = induceChargeOnPlane(inputs.E_max.value, 1, eps0);
  const Q = sigma * 4 * Math.PI * R * R;
  // V = Q / (4π·ε₀·R) for a sphere.
  const V = Q / (4 * Math.PI * eps0 * R);
  return { sigma: sigma * 1e6, Q: Q * 1e6, V }; // µC/m², µC, V
}
