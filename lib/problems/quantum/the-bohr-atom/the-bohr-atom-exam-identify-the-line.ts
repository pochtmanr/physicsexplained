/**
 * EXAM — Identify a hydrogen line, then describe the orbit it came from.
 *
 * A hydrogen lamp shows a blue-green line at 486.3 nm (vacuum). Find which
 * level the electron fell from, then the radius and speed of that Bohr orbit.
 *
 * Steps:
 *   1. Visible ⇒ Balmer series, n_lower = 2
 *   2. n_upper from 1/λ = R_H (1/4 − 1/n²)
 *   3. r = n² a₀
 *   4. v = v₁ / n
 */

export const inputs: Record<string, { value: number; units: string }> = {
  lambda: { value: 486.3, units: "nm" },
  R_H: { value: 1.0968e7, units: "m⁻¹" },
  a_0: { value: 0.0529, units: "nm" },
  v_1: { value: 2.19e6, units: "m/s" },
};

export function solve(): Record<string, number> {
  const n_u = 1 / Math.sqrt(1 / 4 - 1 / (inputs.R_H.value * inputs.lambda.value * 1e-9));
  const n = Math.round(n_u);
  return { n_u, r: n * n * inputs.a_0.value, v: inputs.v_1.value / n };
}
