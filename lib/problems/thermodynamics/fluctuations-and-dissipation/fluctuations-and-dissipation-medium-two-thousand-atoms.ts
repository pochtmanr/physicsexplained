/**
 * MEDIUM — Two thousand atoms.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  N: { value: 2000, units: "" },
  k: { value: 1.381, units: "10⁻²³ J/K" },
  T: { value: 300, units: "K" },
};

export function solve(): Record<string, number> {
  const { N, k, T } = inputs;
  const kT = k.value * 1e-23 * T.value;
  const E = 1.5 * N.value * kT;
  const sigma = Math.sqrt(kT * T.value * 1.5 * N.value * k.value * 1e-23);
  return { E: E * 1e18, sigma: sigma * 1e19, ratio: (100 * sigma) / E };
}
