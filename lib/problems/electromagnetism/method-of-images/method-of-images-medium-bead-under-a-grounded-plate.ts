/**
 * MEDIUM — How close can a charged bead hang under a grounded plate?
 *
 * A 0.050 g foam bead carrying +5.0 nC is held below a large, horizontal,
 * grounded metal plate. At what distance does the image force upward equal
 * the bead's weight?
 *
 * Steps:
 *   1. W = m·g
 *   2. k·q² / (2d)² = m·g  ⇒  d = √(k·q² / (4·m·g))
 */

import { coulombMagnitude } from "@/lib/physics/coulomb";

export const inputs: Record<string, { value: number; units: string }> = {
  m: { value: 0.05, units: "g" },
  q: { value: 5, units: "nC" },
  g: { value: 9.81, units: "m/s²" },
  k: { value: 8.99e9, units: "N·m²/C²" },
};

export function solve(): Record<string, number> {
  const W = inputs.m.value * 1e-3 * inputs.g.value;
  const q = inputs.q.value * 1e-9;
  // The image force at height d is k·q²/(2d)² = (k·q²/4)/d²; k·q²/4 is its value at d = 1 m.
  const kq2Over4 = coulombMagnitude(q, -q, 2, inputs.k.value);
  const d = Math.sqrt(kq2Over4 / W);
  return { W: W * 1e3, d: d * 100 }; // mN, cm
}
