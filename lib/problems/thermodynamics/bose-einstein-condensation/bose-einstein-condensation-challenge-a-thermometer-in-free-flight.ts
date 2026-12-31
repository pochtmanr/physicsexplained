/** CHALLENGE — temperature from two widths after free flight, and the share in the condensate. */
import { flightTemperature, thermalSpeed, trapCondensateFraction } from "@/lib/physics/thermodynamics/bose-condensation";

export const inputs = {
  s_1: { value: 47.1, units: "µm" },
  t_1: { value: 10, units: "ms" },
  s_2: { value: 140.8, units: "µm" },
  t_2: { value: 30, units: "ms" },
  m: { value: 1.443e-25, units: "kg" },
  k_B: { value: 1.381e-23, units: "J/K" },
  T_c: { value: 289, units: "nK" },
} satisfies Record<string, { value: number; units: string }>;

export function solve(): Record<string, number> {
  const { s_1, t_1, s_2, t_2, m, T_c } = inputs;
  const mass = m.value;
  const T = flightTemperature(s_1.value * 1e-6, t_1.value * 1e-3, s_2.value * 1e-6, t_2.value * 1e-3, mass);
  return { speed: thermalSpeed(T, mass) * 1e3, temperature: T * 1e9, share: trapCondensateFraction(T, T_c.value * 1e-9) };
}
