/**
 * CHALLENGE — Radiation from a hot cup, and how linear it is.
 *
 * A cup with 0.0256 m² of surface, emissivity 0.92, is at 353.15 K in a room
 * at 293.15 K. Find the net power it radiates, the coefficient h_r that
 * writes this power as h_r A (T − T₀), the small-difference value 4εσT₀³,
 * and the ratio of the two.
 *
 * Steps:
 *   1. P: εσA(T⁴ − T₀⁴)
 *   2. h_exact: P / (A (T − T₀))
 *   3. h_small: 4εσT₀³
 *   4. ratio: h_exact / h_small
 */

export const inputs: Record<string, { value: number; units: string }> = {
  epsilon: { value: 0.92, units: "" },
  A: { value: 0.0256, units: "m²" },
  T: { value: 353.15, units: "K" },
  T_0: { value: 293.15, units: "K" },
  sigma: { value: 5.67e-8, units: "W/(m²·K⁴)" },
};

export function solve(): Record<string, number> {
  const { epsilon, A, T, T_0, sigma } = inputs;
  const fourth = T.value ** 4 - T_0.value ** 4;
  const P = epsilon.value * sigma.value * A.value * fourth;
  const h_exact = P / (A.value * (T.value - T_0.value));
  const h_small = 4 * epsilon.value * sigma.value * T_0.value ** 3;
  return { P, h_exact, h_small, ratio: h_exact / h_small };
}
