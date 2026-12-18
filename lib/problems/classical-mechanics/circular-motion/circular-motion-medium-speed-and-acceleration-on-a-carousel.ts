/**
 * MEDIUM — Angular speed, speed and acceleration from a period.
 *
 * Steps:
 *   1. ω = 2π / T
 *   2. v = ω r
 *   3. a_c = ω² r
 */

import { angularFromPeriod, centripetalAccel, linearFromAngular } from "@/lib/physics/circular-motion";

export const inputs: Record<string, { value: number; units: string }> = {
  r: { value: 4, units: "m" },
  T: { value: 8, units: "s" },
};

export function solve(): Record<string, number> {
  const omega = angularFromPeriod(inputs.T.value);
  const v = linearFromAngular(omega, inputs.r.value);
  const a_c = centripetalAccel(v, inputs.r.value);
  return { omega, v, a_c };
}
