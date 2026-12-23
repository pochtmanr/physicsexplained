/**
 * MEDIUM — The lowest voltage at which nickel's surface rows give a beam.
 *
 * Steps:
 *   1. lambda_max: sin φ ≤ 1 in D sin φ = λ, so λ ≤ D
 *   2. V_min: V = (k/λ_max)²
 */

export const inputs: Record<string, { value: number; units: string }> = {
  D: { value: 0.215, units: "nm" },
  k: { value: 1.2264, units: "nm·V^½" },
};

export function solve(): Record<string, number> {
  const lambda_max = inputs.D.value;
  return { lambda_max, V_min: (inputs.k.value / lambda_max) ** 2 };
}
