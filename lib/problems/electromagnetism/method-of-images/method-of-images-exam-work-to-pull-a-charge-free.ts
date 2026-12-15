/**
 * EXAM — The work to pull a charge away from a grounded plate.
 *
 * A +15 nC charge sits 2.0 cm above a large grounded plate. Find the force on
 * it, and the work needed to pull it slowly away to a great distance.
 *
 * Steps:
 *   1. F = k·q² / (2d)²
 *   2. W = ∫_d^∞ k·q² / (2z)² dz = k·q² / (4d)
 *      (the image follows the charge, so the force at height z is k·q²/(4z²))
 */

import { coulombMagnitude } from "@/lib/physics/coulomb";

export const inputs: Record<string, { value: number; units: string }> = {
  q: { value: 15, units: "nC" },
  d: { value: 2.0, units: "cm" },
  k: { value: 8.99e9, units: "N·m²/C²" },
};

export function solve(): Record<string, number> {
  const q = inputs.q.value * 1e-9;
  const d = inputs.d.value * 1e-2;
  const F = coulombMagnitude(q, -q, 2 * d, inputs.k.value);
  // ∫_d^∞ C/z² dz = C/d with C = k·q²/4, and F(d) = C/d², so W = F(d)·d.
  const W = F * d;
  return { F: F * 1e3, W: W * 1e6 }; // mN, µJ
}
