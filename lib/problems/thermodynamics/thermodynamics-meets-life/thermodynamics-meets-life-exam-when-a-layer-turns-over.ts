/** EXAM — onset of convection in 4 mm of water, and the entropy made just before. */

export const inputs = {
  Ra: { value: 1708, units: "" },
  nu: { value: 1.00e-6, units: "m²/s" },
  alpha: { value: 1.43e-7, units: "m²/s" },
  g: { value: 9.81, units: "m/s²" },
  beta: { value: 2.07e-4, units: "1/K" },
  d: { value: 0.004, units: "m" },
  k: { value: 0.598, units: "W/(m·K)" },
  T: { value: 293, units: "K" },
} satisfies Record<string, { value: number; units: string }>;

export function solve(): Record<string, number> {
  const { Ra, nu, alpha, g, beta, d, k, T } = inputs;
  const threshold = (Ra.value * nu.value * alpha.value) / (g.value * beta.value * d.value ** 3);
  const flux = (k.value * threshold) / d.value;
  return { formula: threshold, threshold, flux, entropy: (1000 * flux * threshold) / T.value ** 2 };
}
