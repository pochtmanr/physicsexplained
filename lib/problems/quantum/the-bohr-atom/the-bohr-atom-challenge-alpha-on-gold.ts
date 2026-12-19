/**
 * CHALLENGE — A 7.7 MeV alpha particle on a gold nucleus.
 *
 * Find the head-on distance of closest approach d, then the impact parameter
 * that deflects the alpha by 60°.
 *
 * Steps:
 *   1. d = k·(2e)(79e) / K, with k e² = 1.44 MeV·fm
 *   2. b = (d/2) cot(θ/2)
 */

import { impactParameter } from "@/lib/physics/quantum/bohr";

export const inputs: Record<string, { value: number; units: string }> = {
  K: { value: 7.7, units: "MeV" },
  Z: { value: 79, units: "" },
  z: { value: 2, units: "" },
  ke2: { value: 1.44, units: "MeV·fm" },
  theta: { value: 60, units: "°" },
};

export function solve(): Record<string, number> {
  const d = (inputs.ke2.value * inputs.z.value * inputs.Z.value) / inputs.K.value;
  const b = impactParameter((inputs.theta.value * Math.PI) / 180, d);
  return { d, b };
}
