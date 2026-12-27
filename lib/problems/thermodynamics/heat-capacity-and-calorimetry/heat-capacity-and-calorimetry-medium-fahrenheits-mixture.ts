/**
 * MEDIUM — Fahrenheit's mixture with modern numbers.
 *
 * Equal volumes of water at 100 °F and mercury at 150 °F.
 *
 * Steps:
 *   1. heat capacity of a measure of mercury over that of water: ρ c_m / c_w (water: 1.00 g/cm³)
 *   2. T = (T_w + ratio · T_m) / (1 + ratio)
 */

import { mixtureFinalTemperature } from "@/lib/physics/thermodynamics/heat-capacity";

export const inputs: Record<string, { value: number; units: string }> = {
  rho: { value: 13.55, units: "g/cm³" },
  c_m: { value: 0.14, units: "J/(g·K)" },
  c_w: { value: 4.186, units: "J/(g·K)" },
  T_w: { value: 100, units: "°F" },
  T_m: { value: 150, units: "°F" },
};

export function solve(): Record<string, number> {
  // One cubic centimetre of each: masses ρ and 1 g.
  const mercury = { mass: inputs.rho.value, specificHeat: inputs.c_m.value, temperature: inputs.T_m.value };
  const water = { mass: 1, specificHeat: inputs.c_w.value, temperature: inputs.T_w.value };
  return {
    ratio: (mercury.mass * mercury.specificHeat) / (water.mass * water.specificHeat),
    T: mixtureFinalTemperature(mercury, water),
  };
}
