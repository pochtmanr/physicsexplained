/**
 * MEDIUM — How much does a lamp filament radiate?
 *
 * A tungsten filament at 2800 K has a surface area of 5.0 × 10⁻⁵ m² and an
 * emissivity of 0.35. How much power does it radiate?
 *
 * Steps:
 *   1. approach (choice): Stefan–Boltzmann with emissivity, P = εσAT⁴
 *   2. P_black = σAT⁴, the power of a perfect black body of the same size
 *   3. P = ε·P_black
 */

export const inputs: Record<string, { value: number; units: string }> = {
  T: { value: 2800, units: "K" },
  A: { value: 5.0e-5, units: "m²" },
  epsilon: { value: 0.35, units: "" },
  sigma: { value: 5.67e-8, units: "W/(m²·K⁴)" },
};

export function solve(): Record<string, number> {
  const P_black = inputs.sigma.value * inputs.A.value * inputs.T.value ** 4;
  const P = inputs.epsilon.value * P_black;
  return { P_black, P };
}
