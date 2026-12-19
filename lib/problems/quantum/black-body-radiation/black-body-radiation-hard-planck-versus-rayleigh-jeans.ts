/**
 * HARD — How wrong is Rayleigh–Jeans in the middle of the visible?
 *
 * For a 5800 K black body at λ = 500 nm, find the ratio of Planck's spectral
 * radiance to the Rayleigh–Jeans value.
 *
 * Steps:
 *   1. approach (choice): the ratio is x/(eˣ − 1) with x = hc/(λkT)
 *   2. x = hc/(λkT)
 *   3. B_P/B_RJ = x/(eˣ − 1)
 */

export const inputs: Record<string, { value: number; units: string }> = {
  lambda: { value: 500, units: "nm" },
  T: { value: 5800, units: "K" },
  h: { value: 6.626e-34, units: "J·s" },
  c: { value: 2.998e8, units: "m/s" },
  k: { value: 1.381e-23, units: "J/K" },
};

export function solve(): Record<string, number> {
  const x =
    (inputs.h.value * inputs.c.value) /
    (inputs.lambda.value * 1e-9 * inputs.k.value * inputs.T.value);
  const ratio = x / Math.expm1(x);
  return { x, ratio };
}
