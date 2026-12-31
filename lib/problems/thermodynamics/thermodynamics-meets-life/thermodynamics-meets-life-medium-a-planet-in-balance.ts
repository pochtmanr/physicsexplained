/** MEDIUM — absorbed sunlight, radiating temperature and entropy export of a planet. */

export const inputs = {
  S: { value: 590, units: "W/m²" },
  A: { value: 0.25, units: "" },
  sigma: { value: 5.67e-8, units: "W/(m²·K⁴)" },
  T_s: { value: 5772, units: "K" },
} satisfies Record<string, { value: number; units: string }>;

export function solve(): Record<string, number> {
  const { S, A, sigma, T_s } = inputs;
  const absorbed = (S.value * (1 - A.value)) / 4;
  const temperature = (absorbed / sigma.value) ** 0.25;
  return { absorbed, temperature, ratio: T_s.value / temperature };
}
