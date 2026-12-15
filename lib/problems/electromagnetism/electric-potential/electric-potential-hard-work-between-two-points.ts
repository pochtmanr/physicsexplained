/**
 * HARD — Work done by the field between two points.
 *
 * A +6.0 nC charge sits at x = 0 and a −2.0 nC charge at x = 0.40 m. Find the
 * potential at A (x = 0.10 m) and B (x = 0.20 m), and the work the field does
 * on a +3.0 nC charge moved from A to B.
 *
 * Steps:
 *   1. V_A = k·(q₁/x_A + q₂/(d − x_A))      (potentials add as numbers)
 *   2. V_B = k·(q₁/x_B + q₂/(d − x_B))
 *   3. W = q₃·(V_A − V_B)
 */

import { pointChargePotential } from "@/lib/physics/electric-potential";

export const inputs: Record<string, { value: number; units: string }> = {
  q_1: { value: 6, units: "nC" },
  q_2: { value: -2, units: "nC" },
  d: { value: 0.4, units: "m" },
  x_A: { value: 0.1, units: "m" },
  x_B: { value: 0.2, units: "m" },
  q_3: { value: 3, units: "nC" },
  k: { value: 8.99e9, units: "N·m²/C²" },
};

/** Potentials add as plain numbers: one k·q/r term per charge. */
function potentialAt(x: number): number {
  const k = inputs.k.value;
  return (
    pointChargePotential(inputs.q_1.value * 1e-9, x, k) +
    pointChargePotential(inputs.q_2.value * 1e-9, inputs.d.value - x, k)
  );
}

export function solve(): Record<string, number> {
  const V_A = potentialAt(inputs.x_A.value);
  const V_B = potentialAt(inputs.x_B.value);
  const W = inputs.q_3.value * 1e-9 * (V_A - V_B) * 1e6; // µJ
  return { V_A, V_B, W };
}
