/**
 * HARD — Superposition on a line.
 *
 * A +3 µC charge sits at x = 0 and a −2 µC charge at x = 0.40 m. A +1 µC
 * charge is placed halfway between them. Find the force from each, and the
 * net force on it.
 *
 * Steps:
 *   1. F₁ from the +3 µC charge (pushes it toward +x)
 *   2. F₂ from the −2 µC charge (pulls it toward +x)
 *   3. F_net = F₁ + F₂, both along +x
 */

import { coulombMagnitude } from "@/lib/physics/coulomb";

export const inputs: Record<string, { value: number; units: string }> = {
  q_1: { value: 3, units: "µC" },
  q_2: { value: -2, units: "µC" },
  q_3: { value: 1, units: "µC" },
  d: { value: 0.4, units: "m" },
  k: { value: 8.99e9, units: "N·m²/C²" },
};

export function solve(): Record<string, number> {
  const k = inputs.k.value;
  const half = inputs.d.value / 2;
  const q3 = inputs.q_3.value * 1e-6;
  const F_1 = coulombMagnitude(inputs.q_1.value * 1e-6, q3, half, k);
  const F_2 = coulombMagnitude(inputs.q_2.value * 1e-6, q3, half, k);
  return { F_1, F_2, F_net: F_1 + F_2 };
}
