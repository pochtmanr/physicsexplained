/**
 * CHALLENGE — Zero potential is not zero field.
 *
 * A +4.0 nC charge sits at x = 0 and a −1.0 nC charge at x = 0.50 m. Find the
 * point between them where the potential is zero, and the field there.
 *
 * Steps:
 *   1. k·q₁/x + k·q₂/(d − x) = 0  ⇒  x = d·q₁ / (q₁ − q₂)
 *   2. E = k·q₁/x² + k·|q₂|/(d − x)², both toward +x
 */

import { pointChargeField } from "@/lib/physics/electric-field";

export const inputs: Record<string, { value: number; units: string }> = {
  q_1: { value: 4, units: "nC" },
  q_2: { value: -1, units: "nC" },
  d: { value: 0.5, units: "m" },
  k: { value: 8.99e9, units: "N·m²/C²" },
};

export function solve(): Record<string, number> {
  const { d, k } = { d: inputs.d.value, k: inputs.k.value };
  const q1 = inputs.q_1.value * 1e-9;
  const q2 = inputs.q_2.value * 1e-9;
  const x = (d * q1) / (q1 - q2);
  const E = pointChargeField(q1, x, k) + pointChargeField(q2, d - x, k);
  return { x, E };
}
