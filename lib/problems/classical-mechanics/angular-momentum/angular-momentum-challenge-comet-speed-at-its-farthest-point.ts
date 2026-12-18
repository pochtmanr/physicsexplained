/**
 * CHALLENGE — Kepler's second law as angular momentum conservation.
 *
 * Steps:
 *   1. v_a = v_p r_p / r_a
 *   2. dA/dt = ½ r_p v_p
 */

import { pointAngularMomentum } from "@/lib/physics/angular";

export const inputs: Record<string, { value: number; units: string }> = {
  r_p: { value: 88000000000.0, units: "m" },
  v_p: { value: 54500, units: "m/s" },
  r_a: { value: 5250000000000.0, units: "m" },
};

export function solve(): Record<string, number> {
  const { r_p, v_p, r_a } = { r_p: inputs.r_p.value, v_p: inputs.v_p.value, r_a: inputs.r_a.value };
  // Angular momentum per unit mass, r v, is the same at both ends of the orbit.
  const perMass = pointAngularMomentum(1, r_p, v_p);
  const v_a = perMass / r_a;
  const A_rate = perMass / 2;
  return { v_a, A_rate };
}
