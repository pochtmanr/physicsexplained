/**
 * EASY — The narrowest range of waves for a given packet.
 *
 * Steps:
 *   1. sigma_k: σ_k = 1/(2σ_x), the Gaussian limit
 *   2. fraction: σ_k/k₀ with k₀ = 2π/λ
 */

export const inputs: Record<string, { value: number; units: string }> = {
  sigma_x: { value: 0.2, units: "nm" },
  lambda: { value: 1.0, units: "nm" },
};

export function solve(): Record<string, number> {
  const sigma_k = 1 / (2 * inputs.sigma_x.value);
  return { sigma_k, fraction: sigma_k / ((2 * Math.PI) / inputs.lambda.value) };
}
