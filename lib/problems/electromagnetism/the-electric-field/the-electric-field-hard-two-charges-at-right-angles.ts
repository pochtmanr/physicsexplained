/**
 * HARD — Adding the fields of two charges as vectors.
 *
 * A +8.0 nC charge sits at the origin and a −6.0 nC charge at (0.40 m, 0).
 * Find the field at P = (0, 0.30 m).
 *
 * Steps:
 *   1. E₁ = k·q₁ / b², straight up (+y), away from the positive charge
 *   2. E₂ = k·|q₂| / (a² + b²), toward the negative charge, 0.50 m away
 *   3. E_x = E₂·a / √(a² + b²)
 *   4. E_y = E₁ − E₂·b / √(a² + b²)
 *   5. E_net = √(E_x² + E_y²)
 */

import { pointChargeField } from "@/lib/physics/electric-field";

export const inputs: Record<string, { value: number; units: string }> = {
  q_1: { value: 8, units: "nC" },
  q_2: { value: -6, units: "nC" },
  a: { value: 0.4, units: "m" },
  b: { value: 0.3, units: "m" },
  k: { value: 8.99e9, units: "N·m²/C²" },
};

export function solve(): Record<string, number> {
  const { a, b, k } = { a: inputs.a.value, b: inputs.b.value, k: inputs.k.value };
  const q1 = inputs.q_1.value * 1e-9;
  const q2 = inputs.q_2.value * 1e-9;
  const r2 = Math.hypot(a, b);
  const E_1 = pointChargeField(q1, b, k);
  const E_2 = pointChargeField(q2, r2, k);
  const E_x = (E_2 * a) / r2;
  const E_y = E_1 - (E_2 * b) / r2;
  const E_net = Math.hypot(E_x, E_y);
  return { E_1, E_2, E_x, E_y, E_net };
}

