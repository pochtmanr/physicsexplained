/**
 * MEDIUM — A parallel-plate capacitor with paper in the gap.
 *
 * Two foil plates of area 0.020 m² are separated by a 0.10 mm sheet of paper
 * (κ = 3.0) and connected to a 9.0 V battery. Find the capacitance and the
 * charge on each plate.
 *
 * Steps:
 *   1. C = κ·ε₀·A / d
 *   2. Q = C·V
 */

import { parallelPlateCapacitance } from "@/lib/physics/capacitance";

export const inputs: Record<string, { value: number; units: string }> = {
  A: { value: 0.02, units: "m²" },
  d: { value: 0.1, units: "mm" },
  kappa: { value: 3, units: "" },
  V: { value: 9, units: "V" },
  eps_0: { value: 8.85e-12, units: "F/m" },
};

export function solve(): Record<string, number> {
  const C = parallelPlateCapacitance(inputs.A.value, inputs.d.value * 1e-3, inputs.kappa.value, inputs.eps_0.value);
  const Q = C * inputs.V.value;
  return { C: C * 1e9, Q: Q * 1e9 }; // nF, nC
}
