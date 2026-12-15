/**
 * CHALLENGE — The stored energy, counted in the field.
 *
 * An air capacitor has plates of area 0.10 m², 1.0 mm apart, at 200 V. Find
 * the field in the gap, the energy density there, and the total energy in the
 * gap as a formula, which turns out to be ½·C·V².
 *
 * Steps:
 *   1. E = V / d
 *   2. u = ½·ε₀·E²
 *   3. U = u·(A·d) = ½·ε₀·(V/d)²·A·d
 */

import { energyDensity } from "@/lib/physics/capacitance";

export const inputs: Record<string, { value: number; units: string }> = {
  A: { value: 0.1, units: "m²" },
  d: { value: 0.001, units: "m" },
  V: { value: 200, units: "V" },
  eps_0: { value: 8.85e-12, units: "F/m" },
};

export function solve(): Record<string, number> {
  const { A, d, V } = { A: inputs.A.value, d: inputs.d.value, V: inputs.V.value };
  const eps0 = inputs.eps_0.value;
  const E = V / d;
  const u = energyDensity(E, 1, eps0);
  const U = u * A * d;
  return { E, u, U };
}
