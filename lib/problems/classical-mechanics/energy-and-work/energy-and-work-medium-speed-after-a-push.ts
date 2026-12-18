/**
 * MEDIUM — Work-energy theorem for a push from rest.
 *
 * Steps:
 *   1. W = F d
 *   2. v = √(2 F d / m)
 */

import { constantWork } from "@/lib/physics/energy";

export const inputs: Record<string, { value: number; units: string }> = {
  m: { value: 4, units: "kg" },
  F: { value: 12, units: "N" },
  d: { value: 6, units: "m" },
};

export function solve(): Record<string, number> {
  const { m, F, d } = { m: inputs.m.value, F: inputs.F.value, d: inputs.d.value };
  const W = constantWork(F, d);
  // All of the work becomes kinetic energy: ½ m v² = W.
  const v = Math.sqrt((2 * W) / m);
  return { W, v };
}
