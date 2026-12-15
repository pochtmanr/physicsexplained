/**
 * EASY — The field of a single point charge.
 *
 * A small sphere carries +5.0 nC. Find the size of the electric field
 * 0.30 m from it.
 *
 * Steps:
 *   1. E = k·|q| / r²   (Coulomb's law divided by the test charge)
 */

import { pointChargeField } from "@/lib/physics/electric-field";

export const inputs: Record<string, { value: number; units: string }> = {
  q: { value: 5, units: "nC" },
  r: { value: 0.3, units: "m" },
  k: { value: 8.99e9, units: "N·m²/C²" },
};

export function solve(): Record<string, number> {
  const E = pointChargeField(inputs.q.value * 1e-9, inputs.r.value, inputs.k.value);
  return { E };
}
