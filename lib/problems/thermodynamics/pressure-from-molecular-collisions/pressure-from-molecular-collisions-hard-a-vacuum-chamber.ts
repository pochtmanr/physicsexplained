/**
 * HARD — Nitrogen at 0.01 Pa in a vacuum chamber half a metre wide: do the molecules meet each
 * other or the walls, and at what pressure does that change?
 */

export const inputs: Record<string, { value: number; units: string }> = {
  P: { value: 0.01, units: "Pa" },
  T: { value: 300, units: "K" },
  d: { value: 3.7e-10, units: "m" },
  L: { value: 0.5, units: "m" },
  k: { value: 1.380649e-23, units: "J/K" },
};

export function solve(): Record<string, number> {
  const { P, T, d, L, k } = inputs;
  const n = P.value / (k.value * T.value);
  const target = Math.SQRT2 * Math.PI * d.value ** 2;
  return { n, lam: 1 / (target * n), Pm: (k.value * T.value) / (target * L.value) };
}
