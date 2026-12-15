/**
 * HARD — The most energy an air-gap capacitor can hold.
 *
 * An air-gap capacitor has plates of area 0.10 m², 0.50 mm apart. Air breaks
 * down at 3.0 × 10⁶ V/m. Find the largest safe voltage, the capacitance, and
 * the energy stored at that voltage.
 *
 * Steps:
 *   1. V_max = E_max·d          (uniform field between the plates)
 *   2. C = ε₀·A / d
 *   3. U_max = ½·C·V_max²
 */

import { energyStored, parallelPlateCapacitance } from "@/lib/physics/capacitance";

export const inputs: Record<string, { value: number; units: string }> = {
  A: { value: 0.1, units: "m²" },
  d: { value: 0.5, units: "mm" },
  E_max: { value: 3.0e6, units: "V/m" },
  eps_0: { value: 8.85e-12, units: "F/m" },
};

export function solve(): Record<string, number> {
  const d = inputs.d.value * 1e-3;
  const V_max = inputs.E_max.value * d;
  const C = parallelPlateCapacitance(inputs.A.value, d, 1, inputs.eps_0.value);
  const U = energyStored(C, V_max);
  return { V_max, C: C * 1e9, U: U * 1e3 }; // nF, mJ
}
