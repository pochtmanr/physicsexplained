/**
 * EASY — Boiling a kettle.
 *
 * 1.5 kg of water from 20 °C to 100 °C with a 2 kW element.
 *
 * Steps:
 *   1. Q = m c ΔT
 *   2. t = Q / P
 */

export const inputs: Record<string, { value: number; units: string }> = {
  m: { value: 1.5, units: "kg" },
  c: { value: 4186, units: "J/(kg·K)" },
  T_i: { value: 20, units: "°C" },
  T_f: { value: 100, units: "°C" },
  P: { value: 2000, units: "W" },
};

export function solve(): Record<string, number> {
  const joules = inputs.m.value * inputs.c.value * (inputs.T_f.value - inputs.T_i.value);
  return { Q: joules / 1000, t: joules / inputs.P.value };
}
