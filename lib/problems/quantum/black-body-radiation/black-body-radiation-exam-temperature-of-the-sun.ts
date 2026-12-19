/**
 * EXAM — The temperature of the Sun's surface from a rooftop measurement.
 *
 * Above the atmosphere, sunlight delivers S = 1361 W/m² at 1 AU. With the
 * Sun's radius, find its luminosity, its surface temperature (treating it as
 * a black body) and the wavelength where its spectrum peaks.
 *
 * Steps:
 *   1. approach (choice): S·4πd² = σT⁴·4πR²
 *   2. L = 4πd²S
 *   3. T = (S d² / (R² σ))^¼
 *   4. λ_max = b/T, in nm
 */

export const inputs: Record<string, { value: number; units: string }> = {
  S: { value: 1361, units: "W/m²" },
  d: { value: 1.496e11, units: "m" },
  R: { value: 6.957e8, units: "m" },
  sigma: { value: 5.67e-8, units: "W/(m²·K⁴)" },
  b: { value: 2.898e-3, units: "m·K" },
};

export function solve(): Record<string, number> {
  const S = inputs.S.value;
  const d = inputs.d.value;
  const R = inputs.R.value;
  const L = 4 * Math.PI * d * d * S;
  const T = ((S * d * d) / (R * R * inputs.sigma.value)) ** 0.25;
  const lambda_max = (inputs.b.value / T) * 1e9;
  return { L, T, lambda_max };
}
