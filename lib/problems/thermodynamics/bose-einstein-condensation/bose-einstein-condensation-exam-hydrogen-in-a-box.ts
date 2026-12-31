/** EXAM — hydrogen in a box: critical temperature, share at half of it, and 90 % condensed. */
import { boxCondensateFraction, boxCriticalTemperature } from "@/lib/physics/thermodynamics/bose-condensation";

export const inputs = {
  n: { value: 1.8e20, units: "1/m³" },
  m: { value: 1.674e-27, units: "kg" },
  h: { value: 6.626e-34, units: "J·s" },
  k_B: { value: 1.381e-23, units: "J/K" },
} satisfies Record<string, { value: number; units: string }>;

export function solve(): Record<string, number> {
  const Tc = boxCriticalTemperature(inputs.n.value, inputs.m.value);
  return { formula: Tc, critical: Tc * 1e6, half: boxCondensateFraction(0.5, 1), ninety: Tc * 0.1 ** (2 / 3) * 1e6 };
}
