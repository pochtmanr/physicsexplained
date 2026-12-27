/**
 * MEDIUM — The power of Rumford's borer.
 *
 * In Rumford's 1798 experiment the water, the brass cylinder and the iron bar
 * together warmed like 14.7 kg of water, by 83.3 K in 150 minutes. How much
 * heat was collected, and at what steady power?
 *
 * Steps:
 *   1. Q: Q = m c ΔT, in MJ
 *   2. P: P = Q / t, in W
 */

export const inputs: Record<string, { value: number; units: string }> = {
  m: { value: 14.7, units: "kg" },
  c: { value: 4186, units: "J/(kg·K)" },
  dT: { value: 83.3, units: "K" },
  t: { value: 150, units: "min" },
};

export function solve(): Record<string, number> {
  const heat = inputs.m.value * inputs.c.value * inputs.dT.value; // J
  return { Q: heat / 1e6, P: heat / (inputs.t.value * 60) };
}
