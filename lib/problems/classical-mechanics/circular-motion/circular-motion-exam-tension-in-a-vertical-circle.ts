/**
 * EXAM — Ball on a string in a vertical circle.
 *
 * Steps:
 *   1. F_c = m v² / r
 *   2. T_bottom = m g + F_c
 *   3. v_min = √(g r) at the top
 */

import { centripetalAccel } from "@/lib/physics/circular-motion";

export const inputs: Record<string, { value: number; units: string }> = {
  m: { value: 0.5, units: "kg" },
  r: { value: 0.8, units: "m" },
  v: { value: 4, units: "m/s" },
  g: { value: 9.80665, units: "m/s²" },
};

export function solve(): Record<string, number> {
  const { m, r, v, g } = { m: inputs.m.value, r: inputs.r.value, v: inputs.v.value, g: inputs.g.value };
  const F_c = m * centripetalAccel(v, r);
  const T_bottom = m * g + F_c;
  // At the top the string goes slack when gravity alone is the centripetal force.
  const v_min = Math.sqrt(g * r);
  return { F_c, T_bottom, v_min };
}
