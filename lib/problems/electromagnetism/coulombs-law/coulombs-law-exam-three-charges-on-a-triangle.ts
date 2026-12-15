/**
 * EXAM — Three equal charges on the corners of an equilateral triangle.
 *
 * Three +2 µC charges sit at the corners of an equilateral triangle with
 * sides of 0.20 m. Find the force one charge feels.
 *
 * Steps:
 *   1. F_pair: the force from either neighbour, k·q² / a²
 *   2. F_net: the two pairs at 60° to each other add to 2·F_pair·cos 30°
 */

import { coulombMagnitude } from "@/lib/physics/coulomb";

export const inputs: Record<string, { value: number; units: string }> = {
  q: { value: 2, units: "µC" },
  a: { value: 0.2, units: "m" },
  k: { value: 8.99e9, units: "N·m²/C²" },
};

export function solve(): Record<string, number> {
  const q = inputs.q.value * 1e-6;
  const F_pair = coulombMagnitude(q, q, inputs.a.value, inputs.k.value);
  const F_net = 2 * F_pair * Math.cos(Math.PI / 6);
  return { F_pair, F_net };
}
