/**
 * HARD — How empty was the microscope?
 *
 * Tonomura et al. (1989): 50 kV electrons, about 1000 a second, 1.5 m from source
 * to screen.
 *
 * Steps:
 *   1. beta: v/c = √(1 − 1/γ²), γ = 1 + K/m_ec²
 *   2. gap: s = v/R, in km
 *   3. N: mean number in flight, R·L/v, in units of 10⁻⁵
 */

export const inputs: Record<string, { value: number; units: string }> = {
  K: { value: 50.0, units: "keV" },
  mc2: { value: 511.0, units: "keV" },
  R: { value: 1000, units: "1/s" },
  L: { value: 1.5, units: "m" },
  c: { value: 2.998e8, units: "m/s" },
};

export function solve(): Record<string, number> {
  const gamma = 1 + inputs.K.value / inputs.mc2.value;
  const beta = Math.sqrt(1 - 1 / gamma ** 2);
  const v = beta * inputs.c.value;
  return { beta, gap: v / inputs.R.value / 1000, N: ((inputs.R.value * inputs.L.value) / v) * 1e5 };
}
