/**
 * MEDIUM — Measuring a field with a test charge.
 *
 * A +2.0 nC test charge at point P feels a force of 0.60 mN, pointing
 * straight away from the centre of a charged ball 0.20 m away. Find the field at P,
 * the force a −5.0 nC charge would feel there instead, and the charge on the
 * ball.
 *
 * Steps:
 *   1. E = F₁ / q₁                 (field = force per unit charge)
 *   2. F₂ = |q₂|·E                 (the same field acts on any charge)
 *   3. Q = E·r² / k                (the point-charge field solved for Q)
 */

import { pointChargeField } from "@/lib/physics/electric-field";

export const inputs: Record<string, { value: number; units: string }> = {
  q_1: { value: 2, units: "nC" },
  F_1: { value: 0.6, units: "mN" },
  q_2: { value: -5, units: "nC" },
  r: { value: 0.2, units: "m" },
  k: { value: 8.99e9, units: "N·m²/C²" },
};

export function solve(): Record<string, number> {
  const E = (inputs.F_1.value * 1e-3) / (inputs.q_1.value * 1e-9);
  const F_2 = Math.abs(inputs.q_2.value * 1e-9) * E * 1e3; // mN
  const r = inputs.r.value;
  const k = inputs.k.value;
  // The field of 1 C at r scales linearly with charge, so Q = E / E(1 C).
  const Q = (E / pointChargeField(1, r, k)) * 1e6; // µC
  return { E, F_2, Q };
}
