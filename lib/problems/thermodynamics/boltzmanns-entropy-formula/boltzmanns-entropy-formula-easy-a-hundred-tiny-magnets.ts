/**
 * EASY — A hundred tiny magnets.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  N: { value: 100, units: "" },
  k: { value: 1.381, units: "10⁻²³ J/K" },
};

export function solve(): Record<string, number> {
  const { N, k } = inputs;
  const ln = N.value * Math.LN2;
  return { ln, S: (k.value * ln) / 10 };
}
