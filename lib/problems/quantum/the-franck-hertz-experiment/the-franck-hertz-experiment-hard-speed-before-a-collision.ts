/**
 * HARD — Speed at the threshold, and the energy left after two collisions.
 *
 * An electron in a mercury tube has just gained 4.89 eV. How fast is it
 * moving? With 12.0 V across the gap (contact potential neglected), it makes
 * two inelastic collisions before the grid. What kinetic energy reaches the grid?
 *
 * Steps:
 *   1. v = √(2·E_a·e / m_e)
 *   2. K = e·U − 2·E_a
 */

import { energyAfterCollisions } from "@/lib/physics/quantum/franck-hertz";

export const inputs: Record<string, { value: number; units: string }> = {
  E_a: { value: 4.89, units: "eV" },
  U: { value: 12, units: "V" },
  e: { value: 1.602e-19, units: "C" },
  m_e: { value: 9.109e-31, units: "kg" },
};

export function solve(): Record<string, number> {
  const v = Math.sqrt((2 * inputs.E_a.value * inputs.e.value) / inputs.m_e.value);
  const K = energyAfterCollisions(inputs.U.value, 2, inputs.E_a.value);
  return { v, K };
}
