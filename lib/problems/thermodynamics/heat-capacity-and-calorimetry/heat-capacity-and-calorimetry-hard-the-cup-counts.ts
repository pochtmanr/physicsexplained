/**
 * HARD — The cup counts.
 *
 * 200 g of an unknown metal at 100 °C goes into 150 g of water in a 50 g
 * aluminium cup, both at 22.0 °C. They settle at 31.2 °C.
 *
 * Steps:
 *   1. C_cold = m_w c_w + m_c c_c
 *   2. c_s = C_cold (T_f − T_0) / (m_s (T_s − T_f))
 *   3. error from leaving the cup out = m_c c_c / C_cold
 */

import { specificHeatFromMixture } from "@/lib/physics/thermodynamics/heat-capacity";

export const inputs: Record<string, { value: number; units: string }> = {
  m_s: { value: 200, units: "g" },
  T_s: { value: 100, units: "°C" },
  m_w: { value: 150, units: "g" },
  c_w: { value: 4.186, units: "J/(g·K)" },
  m_c: { value: 50, units: "g" },
  c_c: { value: 0.897, units: "J/(g·K)" },
  T_0: { value: 22, units: "°C" },
  T_f: { value: 31.2, units: "°C" },
};

export function solve(): Record<string, number> {
  const cup = inputs.m_c.value * inputs.c_c.value;
  const cold = inputs.m_w.value * inputs.c_w.value + cup;
  const c_s = specificHeatFromMixture({
    sampleMass: inputs.m_s.value,
    sampleTemperature: inputs.T_s.value,
    coldHeatCapacity: cold,
    coldTemperature: inputs.T_0.value,
    finalTemperature: inputs.T_f.value,
  });
  return { C_cold: cold, c_s, error: (100 * cup) / cold };
}
