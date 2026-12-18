/**
 * EXAM — Spring energy to kinetic energy to height.
 *
 * Steps:
 *   1. PE_s = ½ k x²
 *   2. v = x √(k / m)
 *   3. h = k x² / (2 m g)
 */

import { springPE } from "@/lib/physics/energy";

export const inputs: Record<string, { value: number; units: string }> = {
  k: { value: 800, units: "N/m" },
  x: { value: 0.1, units: "m" },
  m: { value: 0.05, units: "kg" },
  g: { value: 9.80665, units: "m/s²" },
};

export function solve(): Record<string, number> {
  const { k, x, m, g } = { k: inputs.k.value, x: inputs.x.value, m: inputs.m.value, g: inputs.g.value };
  const PE_s = springPE(k, x);
  const v = Math.sqrt((2 * PE_s) / m);
  // At the top all of the spring's energy is gravitational.
  const h = PE_s / (m * g);
  return { PE_s, v, h };
}
