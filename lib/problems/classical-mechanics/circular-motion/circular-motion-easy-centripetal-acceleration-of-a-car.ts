/**
 * EASY — Acceleration of a car on a circular bend.
 *
 * Steps:
 *   1. a_c = v² / r
 */

import { centripetalAccel } from "@/lib/physics/circular-motion";

export const inputs: Record<string, { value: number; units: string }> = {
  v: { value: 20, units: "m/s" },
  r: { value: 80, units: "m" },
};

export function solve(): Record<string, number> {
  const a_c = centripetalAccel(inputs.v.value, inputs.r.value);
  return { a_c };
}
