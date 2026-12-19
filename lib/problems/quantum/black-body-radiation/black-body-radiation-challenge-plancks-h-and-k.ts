/**
 * CHALLENGE — Planck's own route to h and k (1901).
 *
 * From two measured numbers, the Wien constant b = λ_max·T and the
 * Stefan–Boltzmann constant σ, recover both of Planck's constants. The inputs
 * are Planck's (Ann. Phys. 4, 553 (1901), §11–12): λ_m·ϑ = 0.294 cm·K, and
 * Kurlbaum's S₁₀₀ − S₀ = 0.0731 W/cm², i.e. σ = 5.30 × 10⁻⁸ W/(m²·K⁴); c = 3 × 10⁸ m/s.
 *
 *   b = hc / (x_p k)          with x_p = 4.965 (the peak of B_λ)
 *   σ = 2π⁵k⁴ / (15c²h³)
 *
 * Steps:
 *   1. approach (choice): two equations, two unknowns; get h/k from b first
 *   2. h/k = x_p b / c
 *   3. k = 15 σ b³ x_p³ / (2π⁵ c)   (substitute h = (h/k)·k into σ)
 *   4. h = (h/k)·k
 *
 * The answers are returned in units of 10⁻¹¹ K·s, 10⁻²³ J/K and 10⁻³⁴ J·s, so
 * they stay well above the checker's 10⁻¹² floor on relative error.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  b: { value: 2.94e-3, units: "m·K" },
  sigma: { value: 5.3e-8, units: "W/(m²·K⁴)" },
  x_p: { value: 4.965, units: "" },
  c: { value: 3.0e8, units: "m/s" },
};

export function solve(): Record<string, number> {
  const { b, sigma, x_p, c } = {
    b: inputs.b.value,
    sigma: inputs.sigma.value,
    x_p: inputs.x_p.value,
    c: inputs.c.value,
  };
  const h_over_k = (x_p * b) / c;
  const k = (15 * sigma * b ** 3 * x_p ** 3) / (2 * Math.PI ** 5 * c);
  const h = h_over_k * k;
  return { h_over_k: h_over_k * 1e11, k: k * 1e23, h: h * 1e34 };
}
