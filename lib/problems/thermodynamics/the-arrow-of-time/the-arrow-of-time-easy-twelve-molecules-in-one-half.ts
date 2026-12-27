/**
 * EASY — Twelve molecules in a box, left alone: how much entropy is missing when all of
 * them are in the top half, and how likely is that?
 */

export const inputs: Record<string, { value: number; units: string }> = {
  N: { value: 12, units: "" },
};

export function solve(): Record<string, number> {
  const N = inputs.N.value;
  return { s: N * Math.LN2, P: 0.5 ** N };
}
