/**
 * MEDIUM — Ten thousand tosses.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  N: { value: 10000, units: "" },
  k: { value: 5067, units: "" },
  r: { value: 0.001, units: "" },
};

export function solve(): Record<string, number> {
  const { N, k, r } = inputs;
  const sigma = Math.sqrt(N.value) / 2;
  const z = (k.value - N.value / 2) / (Math.sqrt(N.value) / 2);
  const N_new = 1 / r.value ** 2;
  return { sigma, z, N_new };
}
