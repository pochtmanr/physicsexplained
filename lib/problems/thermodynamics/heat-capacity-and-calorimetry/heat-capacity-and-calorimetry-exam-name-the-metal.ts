/**
 * EXAM — Name the metal.
 *
 * 120 g of a metal at 100 °C goes into 150 g of water at 20.0 °C in a cup of
 * negligible heat capacity. They settle at 23.4 °C.
 *
 * Steps:
 *   1. Q = m_w c_w (T_f − T_0)
 *   2. c_s = Q / (m_s (T_s − T_f))
 *   3. M = 3R / c_s (Dulong–Petit)
 *   4. choose the metal
 */

import { specificHeatFromMixture } from "@/lib/physics/thermodynamics/heat-capacity";

export const inputs: Record<string, { value: number; units: string }> = {
  m_s: { value: 120, units: "g" },
  T_s: { value: 100, units: "°C" },
  m_w: { value: 150, units: "g" },
  c_w: { value: 4.186, units: "J/(g·K)" },
  T_0: { value: 20, units: "°C" },
  T_f: { value: 23.4, units: "°C" },
  R: { value: 8.314, units: "J/(mol·K)" },
};

export function solve(): Record<string, number> {
  const water = inputs.m_w.value * inputs.c_w.value;
  const c_s = specificHeatFromMixture({
    sampleMass: inputs.m_s.value,
    sampleTemperature: inputs.T_s.value,
    coldHeatCapacity: water,
    coldTemperature: inputs.T_0.value,
    finalTemperature: inputs.T_f.value,
  });
  return { Q: water * (inputs.T_f.value - inputs.T_0.value), c_s, M: (3 * inputs.R.value) / c_s };
}
