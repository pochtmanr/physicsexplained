/**
 * MEDIUM — How slowly a ball must move to have an atom-sized wave.
 *
 * Steps:
 *   1. v = h/(mλ), in 10⁻²³ m/s
 *   2. t = λ/v, in years
 */

export const inputs: Record<string, { value: number; units: string }> = {
  m: { value: 0.145, units: "kg" },
  lambda: { value: 0.1, units: "nm" },
  h: { value: 6.626e-34, units: "J·s" },
  year: { value: 3.156e+07, units: "s" },
};

export function solve(): Record<string, number> {
  const m = inputs.m.value;
  const lambda = inputs.lambda.value;
  const h = inputs.h.value;
  const year = inputs.year.value;
  const metres = lambda * 1e-9;
  const v = h / (m * metres);
  return { v: v * 1e23, t: metres / v / year };
}
