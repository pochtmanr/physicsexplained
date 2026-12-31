/** MEDIUM — temperature of a hole of one solar mass, and how far the sky must cool. */

export const inputs = {
  hbar: { value: 1.0546e-34, units: "J·s" },
  c: { value: 2.998e8, units: "m/s" },
  G: { value: 6.674e-11, units: "m³/(kg·s²)" },
  k_B: { value: 1.381e-23, units: "J/K" },
  M: { value: 1.989e30, units: "kg" },
  T_0: { value: 2.725, units: "K" },
} satisfies Record<string, { value: number; units: string }>;

export function solve(): Record<string, number> {
  const { hbar, c, G, k_B, M, T_0 } = inputs;
  const perMass = (hbar.value * c.value ** 3) / (8 * Math.PI * G.value * k_B.value);
  const temperature = perMass / M.value;
  return { temperature: temperature * 1e9, growth: T_0.value / temperature, today: perMass / T_0.value };
}
