/**
 * EASY — The force between two point charges.
 *
 * A +2 µC charge and a −3 µC charge are 15 cm apart. Find the size of the
 * force between them.
 *
 * Steps:
 *   1. F = k·|q₁·q₂| / r²   (Coulomb's law)
 */

import { coulombMagnitude } from "@/lib/physics/coulomb";

export const inputs: Record<string, { value: number; units: string }> = {
  q_1: { value: 2, units: "µC" },
  q_2: { value: -3, units: "µC" },
  r: { value: 0.15, units: "m" },
  k: { value: 8.99e9, units: "N·m²/C²" },
};

export function solve(): Record<string, number> {
  const q1 = inputs.q_1.value * 1e-6;
  const q2 = inputs.q_2.value * 1e-6;
  const F = coulombMagnitude(q1, q2, inputs.r.value, inputs.k.value);
  return { F };
}
