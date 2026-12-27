/**
 * HARD — Joule's twenty descents.
 *
 * Weights of 26.3 kg in all sink 1.60 m and stir water in a vessel that,
 * with its paddle, warms like 6.32 kg of water. They fall twenty times.
 * Find the work, the rise in temperature, and the rise from one descent.
 *
 * Steps:
 *   1. W: W = N m g h, in J
 *   2. dT: ΔT = W / (m_w c), in mK
 *   3. dT_one: the same for one descent, in mK
 */

export const inputs: Record<string, { value: number; units: string }> = {
  m: { value: 26.3, units: "kg" },
  h: { value: 1.6, units: "m" },
  N: { value: 20, units: "" },
  g: { value: 9.81, units: "m/s²" },
  m_w: { value: 6.32, units: "kg" },
  c: { value: 4186, units: "J/(kg·K)" },
};

export function solve(): Record<string, number> {
  const one = inputs.m.value * inputs.g.value * inputs.h.value; // J per descent
  const W = inputs.N.value * one;
  const capacity = inputs.m_w.value * inputs.c.value; // J/K
  return { W, dT: (W / capacity) * 1000, dT_one: (one / capacity) * 1000 };
}
