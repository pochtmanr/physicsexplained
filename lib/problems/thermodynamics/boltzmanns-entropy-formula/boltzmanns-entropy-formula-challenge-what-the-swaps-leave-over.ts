/**
 * CHALLENGE — What the swaps leave over.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  N: { value: 1000000, units: "" },
  k: { value: 1.381, units: "10⁻²³ J/K" },
};

export function solve(): Record<string, number> {
  const { N, k } = inputs;
  const L = (2 * N.value * Math.LN2) / 1e6;
  const l = Math.log(Math.PI * N.value) / 2;
  return { L, l, S: (k.value * l) / 10 };
}
