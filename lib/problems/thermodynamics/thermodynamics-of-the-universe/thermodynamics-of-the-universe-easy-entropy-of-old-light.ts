/** EASY — entropy of the cosmic background light in one cubic metre. */

export const inputs = {
  T: { value: 2.725, units: "K" },
  sigma: { value: 5.67e-8, units: "W/(m²·K⁴)" },
  c: { value: 2.998e8, units: "m/s" },
  k_B: { value: 1.381e-23, units: "J/K" },
} satisfies Record<string, { value: number; units: string }>;

export function solve(): Record<string, number> {
  const { T, sigma, c, k_B } = inputs;
  const density = (16 * sigma.value * T.value ** 3) / (3 * c.value);
  return { density: density * 1e14, number: density / k_B.value };
}
