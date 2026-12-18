/**
 * EASY — Work by a force at an angle to the motion.
 *
 * Steps:
 *   1. F_par = F cos θ
 *   2. W = F d cos θ
 */

import { constantWork } from "@/lib/physics/energy";

export const inputs: Record<string, { value: number; units: string }> = {
  F: { value: 50, units: "N" },
  d: { value: 8, units: "m" },
  theta: { value: 0.5236, units: "rad" },
};

export function solve(): Record<string, number> {
  const { F, d, theta } = { F: inputs.F.value, d: inputs.d.value, theta: inputs.theta.value };
  const F_par = F * Math.cos(theta);
  const W = constantWork(F, d, theta);
  return { F_par, W };
}
