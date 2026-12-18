/**
 * EASY — Angular momentum of a point mass on a circle.
 *
 * Steps:
 *   1. ω = v / r
 *   2. L = m v r
 */

import { pointAngularMomentum } from "@/lib/physics/angular";

export const inputs: Record<string, { value: number; units: string }> = {
  m: { value: 0.2, units: "kg" },
  r: { value: 0.5, units: "m" },
  v: { value: 3, units: "m/s" },
};

export function solve(): Record<string, number> {
  const { m, r, v } = { m: inputs.m.value, r: inputs.r.value, v: inputs.v.value };
  const omega = v / r;
  const L = pointAngularMomentum(m, r, v);
  return { omega, L };
}
