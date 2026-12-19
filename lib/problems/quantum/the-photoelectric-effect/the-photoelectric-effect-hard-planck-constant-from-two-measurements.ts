/**
 * HARD — Planck's constant from two measurements.
 *
 * A phototube is lit first at 300 nm, where the stopping voltage is 1.83 V,
 * then at 400 nm, where it is 0.80 V. Find h and the work function of the
 * cathode, as Millikan did from the slope and intercept of V_s(ν).
 *
 * Steps:
 *   1. Δν = c/λ₁ − c/λ₂
 *   2. h = e·(V₁ − V₂)/Δν (the slope of V_s against ν is h/e), reported in
 *      units of 10⁻³⁴ J·s (the answer checker compares relative to 10⁻¹², so
 *      a bare 6.6 × 10⁻³⁴ could not be checked)
 *   3. φ = hν₁/e − V₁ (in eV)
 */

export const inputs: Record<string, { value: number; units: string }> = {
  lambda_1: { value: 300, units: "nm" },
  V_1: { value: 1.83, units: "V" },
  lambda_2: { value: 400, units: "nm" },
  V_2: { value: 0.8, units: "V" },
  c: { value: 2.998e8, units: "m/s" },
  q_e: { value: 1.602e-19, units: "C" },
};

export function solve(): Record<string, number> {
  const c = inputs.c.value;
  const nu1 = c / (inputs.lambda_1.value * 1e-9);
  const nu2 = c / (inputs.lambda_2.value * 1e-9);
  const delta_nu = nu1 - nu2;
  const h = (inputs.q_e.value * (inputs.V_1.value - inputs.V_2.value)) / delta_nu;
  const phi = (h * nu1) / inputs.q_e.value - inputs.V_1.value;
  return { delta_nu, h: h / 1e-34, phi };
}
