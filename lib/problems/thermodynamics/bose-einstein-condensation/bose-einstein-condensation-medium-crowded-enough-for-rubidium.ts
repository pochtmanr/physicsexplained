/** MEDIUM — wavelength and critical density of rubidium at 170 nK, against air. */
import { ZETA_3_2, excitedCapacity } from "@/lib/physics/thermodynamics/bose-condensation";

export const inputs = {
  T: { value: 170, units: "nK" },
  m: { value: 1.443e-25, units: "kg" },
  h: { value: 6.626e-34, units: "J·s" },
  k_B: { value: 1.381e-23, units: "J/K" },
  n_air: { value: 2.45e19, units: "cm⁻³" },
} satisfies Record<string, { value: number; units: string }>;

export function solve(): Record<string, number> {
  // Most atoms per m³ outside the lowest state: at the critical density all of them.
  const n = excitedCapacity(inputs.T.value * 1e-9, inputs.m.value);
  return { lambda: (ZETA_3_2 / n) ** (1 / 3) * 1e9, density: n / 1e19, thin: (inputs.n_air.value * 1e6) / n / 1e5 };
}
