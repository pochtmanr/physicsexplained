/** HARD — critical temperature of 10⁵ atoms in an uneven trap, and the atoms needed for 500 nK. */
import { ZETA_3, levelSpacing, trapCriticalTemperature } from "@/lib/physics/thermodynamics/bose-condensation";

export const inputs = {
  f_r: { value: 100, units: "Hz" },
  f_z: { value: 283, units: "Hz" },
  N: { value: 1e5, units: "" },
  T_x: { value: 500, units: "nK" },
  h: { value: 6.626e-34, units: "J·s" },
  k_B: { value: 1.381e-23, units: "J/K" },
} satisfies Record<string, { value: number; units: string }>;

export function solve(): Record<string, number> {
  const mean = Math.cbrt(inputs.f_r.value ** 2 * inputs.f_z.value);
  return {
    mean,
    critical: trapCriticalTemperature(inputs.N.value, mean) * 1e9,
    atoms: (ZETA_3 * ((inputs.T_x.value * 1e-9) / levelSpacing(mean)) ** 3) / 1e5,
  };
}
