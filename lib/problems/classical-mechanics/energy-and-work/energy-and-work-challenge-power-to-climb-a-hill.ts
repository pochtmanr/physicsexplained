/**
 * CHALLENGE — Power needed to hold a steady speed uphill.
 *
 * Steps:
 *   1. F_g = m g sin θ
 *   2. F_e = F_g + F_d
 *   3. P = F_e v
 */

import { instantPower } from "@/lib/physics/energy";

export const inputs: Record<string, { value: number; units: string }> = {
  m: { value: 1200, units: "kg" },
  v: { value: 15, units: "m/s" },
  theta: { value: 0.1, units: "rad" },
  F_d: { value: 400, units: "N" },
  g: { value: 9.80665, units: "m/s²" },
};

export function solve(): Record<string, number> {
  const { m, v, theta, F_d, g } = { m: inputs.m.value, v: inputs.v.value, theta: inputs.theta.value, F_d: inputs.F_d.value, g: inputs.g.value };
  const F_g = m * g * Math.sin(theta);
  // Steady speed: the driving force balances gravity along the slope plus the resistance.
  const F_e = F_g + F_d;
  const P = instantPower(F_e, v);
  return { F_g, F_e, P };
}
