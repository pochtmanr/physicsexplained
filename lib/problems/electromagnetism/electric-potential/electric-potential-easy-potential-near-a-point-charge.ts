/**
 * EASY — The potential near a point charge.
 *
 * A small sphere carries +5.0 nC. Find the potential 0.25 m from it, taking
 * the potential far away to be zero.
 *
 * Steps:
 *   1. V = k·q / r
 */

import { pointChargePotential } from "@/lib/physics/electric-potential";

export const inputs: Record<string, { value: number; units: string }> = {
  q: { value: 5, units: "nC" },
  r: { value: 0.25, units: "m" },
  k: { value: 8.99e9, units: "N·m²/C²" },
};

export function solve(): Record<string, number> {
  const V = pointChargePotential(inputs.q.value * 1e-9, inputs.r.value, inputs.k.value);
  return { V };
}
