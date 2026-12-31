/** MEDIUM — The exponent β of methane from its densities at two temperatures. */
import { fitPowerLaw } from "@/lib/physics/thermodynamics/critical-figures";

export const inputs = {
  T_c: { value: 190.56, units: "K" },
  T_1: { value: 171.51, units: "K" },
  T_2: { value: 188.66, units: "K" },
  l_1: { value: 306.05, units: "kg/m³" },
  g_1: { value: 41.61, units: "kg/m³" },
  l_2: { value: 222.03, units: "kg/m³" },
  g_2: { value: 105.5, units: "kg/m³" },
} satisfies Record<string, { value: number; units: string }>;

export function solve(): Record<string, number> {
  const { T_c, T_1, T_2, l_1, g_1, l_2, g_2 } = inputs;
  const far = [T_c.value - T_1.value, l_1.value - g_1.value] as const;
  const near = [T_c.value - T_2.value, l_2.value - g_2.value] as const;
  return { gaps: far[1] / near[1], distances: far[0] / near[0], beta: fitPowerLaw([near, far]).exponent };
}
