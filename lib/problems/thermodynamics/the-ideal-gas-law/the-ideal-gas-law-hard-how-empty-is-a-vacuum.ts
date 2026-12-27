/**
 * HARD — How many molecules are left in a very good laboratory vacuum, 1e-8 Pa at 300 K, and how far apart are they?
 */

export const inputs: Record<string, { value: number; units: string }> = {
  P: { value: 1e-8, units: "Pa" },
  T: { value: 300, units: "K" },
  k: { value: 1.380649e-23, units: "J/K" },
  A: { value: 101325, units: "Pa" },
};

export function solve(): Record<string, number> {
  const perCubicMetre = inputs.P.value / (inputs.k.value * inputs.T.value);
  return {
    n: perCubicMetre * 1e-6,
    d: 1e6 / Math.cbrt(perCubicMetre),
    ratio: Math.cbrt(inputs.A.value / inputs.P.value),
  };
}
