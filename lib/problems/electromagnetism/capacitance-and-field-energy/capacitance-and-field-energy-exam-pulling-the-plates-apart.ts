/**
 * EXAM — Pulling apart the plates of a charged, isolated capacitor.
 *
 * An air capacitor with plates of area 0.050 m², 2.0 mm apart, is charged to
 * 500 V and disconnected. The plates are then pulled to 4.0 mm apart. Find
 * the starting capacitance, the charge, the new voltage, and the work done
 * pulling the plates apart.
 *
 * Steps:
 *   1. C₁ = ε₀·A / d₁
 *   2. Q = C₁·V₀                 (fixed once the battery is gone)
 *   3. V₂ = Q / C₂ = V₀·d₂ / d₁
 *   4. W = U₂ − U₁ = ½·Q·V₂ − ½·Q·V₀
 */

import { parallelPlateCapacitance } from "@/lib/physics/capacitance";

export const inputs: Record<string, { value: number; units: string }> = {
  A: { value: 0.05, units: "m²" },
  d_1: { value: 2.0, units: "mm" },
  d_2: { value: 4.0, units: "mm" },
  V_0: { value: 500, units: "V" },
  eps_0: { value: 8.85e-12, units: "F/m" },
};

export function solve(): Record<string, number> {
  const eps0 = inputs.eps_0.value;
  const C_1 = parallelPlateCapacitance(inputs.A.value, inputs.d_1.value * 1e-3, 1, eps0);
  const C_2 = parallelPlateCapacitance(inputs.A.value, inputs.d_2.value * 1e-3, 1, eps0);
  const Q = C_1 * inputs.V_0.value;
  const V_2 = Q / C_2;
  const W = 0.5 * Q * V_2 - 0.5 * Q * inputs.V_0.value;
  return { C_1: C_1 * 1e12, Q: Q * 1e9, V_2, W: W * 1e6 }; // pF, nC, V, µJ
}
