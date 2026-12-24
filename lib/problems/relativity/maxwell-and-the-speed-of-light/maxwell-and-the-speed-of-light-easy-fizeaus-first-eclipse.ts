/**
 * EASY — Speed of light from Fizeau's first eclipse.
 *
 * Steps:
 *   1. t: one step of the rim, 1/(2Nn)
 *   2. c: c = 2L/t = 4NLn
 */

export const inputs = {
  N: { value: 720, units: "" },
  L: { value: 8633, units: "m" },
  n: { value: 12.6, units: "1/s" },
} satisfies Record<string, { value: number; units: string }>;

export function solve(): Record<string, number> {
  const t = 1 / (2 * inputs.N.value * inputs.n.value); // s
  return { t: t * 1e6, c: (2 * inputs.L.value) / t / 1000 };
}
