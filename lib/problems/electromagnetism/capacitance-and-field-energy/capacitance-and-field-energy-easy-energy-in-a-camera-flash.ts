/**
 * EASY — The energy in a camera flash capacitor.
 *
 * A camera flash charges a 150 µF capacitor to 300 V. How much energy does it
 * store?
 *
 * Steps:
 *   1. U = ½·C·V²
 */

import { energyStored } from "@/lib/physics/capacitance";

export const inputs: Record<string, { value: number; units: string }> = {
  C: { value: 150, units: "µF" },
  V: { value: 300, units: "V" },
};

export function solve(): Record<string, number> {
  const U = energyStored(inputs.C.value * 1e-6, inputs.V.value);
  return { U };
}
