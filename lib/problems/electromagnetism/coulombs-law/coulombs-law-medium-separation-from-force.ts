/**
 * MEDIUM — How far apart are two charges that push with a given force?
 *
 * Two equal charges of +4 µC repel each other with a force of 3.6 N. How far
 * apart are they?
 *
 * Steps:
 *   1. k·q²            (the numerator of Coulomb's law)
 *   2. r = √(k·q² / F)  (Coulomb's law solved for r)
 */

import { coulombMagnitude } from "@/lib/physics/coulomb";

export const inputs: Record<string, { value: number; units: string }> = {
  q: { value: 4, units: "µC" },
  F: { value: 3.6, units: "N" },
  k: { value: 8.99e9, units: "N·m²/C²" },
};

export function solve(): Record<string, number> {
  const q = inputs.q.value * 1e-6;
  const kq2 = coulombMagnitude(q, q, 1, inputs.k.value);
  const r = Math.sqrt(kq2 / inputs.F.value);
  return { kq2, r };
}
