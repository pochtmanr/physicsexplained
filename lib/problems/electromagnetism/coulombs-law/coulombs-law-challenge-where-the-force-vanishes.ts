/**
 * CHALLENGE — Where does a third charge feel no force?
 *
 * A +4 µC charge and a +1 µC charge are 0.60 m apart. Where on the line
 * between them would a third charge feel no net force?
 *
 * Steps:
 *   1. The ratio of distances: x / (d − x) = √(q₁ / q₂)
 *   2. x = d·√q₁ / (√q₁ + √q₂), measured from the +4 µC charge
 */

import { equilibriumBetween } from "@/lib/physics/coulomb";

export const inputs: Record<string, { value: number; units: string }> = {
  q_1: { value: 4, units: "µC" },
  q_2: { value: 1, units: "µC" },
  d: { value: 0.6, units: "m" },
};

export function solve(): Record<string, number> {
  const q1 = inputs.q_1.value;
  const q2 = inputs.q_2.value;
  const ratio = Math.sqrt(q1 / q2);
  const x = equilibriumBetween(q1, q2, inputs.d.value);
  return { ratio, x };
}
