/**
 * HARD — Energy conservation on a slide, with and without friction.
 *
 * Steps:
 *   1. PE = m g h
 *   2. v = √(2 g h)
 *   3. E_lost = m g h − ½ m v_a²
 */

import { gravitationalPE, kineticEnergy } from "@/lib/physics/energy";

export const inputs: Record<string, { value: number; units: string }> = {
  m: { value: 30, units: "kg" },
  h: { value: 5, units: "m" },
  v_a: { value: 8, units: "m/s" },
  g: { value: 9.80665, units: "m/s²" },
};

export function solve(): Record<string, number> {
  const { m, h, v_a, g } = { m: inputs.m.value, h: inputs.h.value, v_a: inputs.v_a.value, g: inputs.g.value };
  const PE = gravitationalPE(m, h, g);
  // Without friction the whole of PE turns into kinetic energy.
  const v = Math.sqrt((2 * PE) / m);
  const E_lost = PE - kineticEnergy(m, v_a);
  return { PE, v, E_lost };
}
