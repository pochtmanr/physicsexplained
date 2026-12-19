/**
 * CHALLENGE — Photocurrent from a laser.
 *
 * A 5.0 mW laser at 405 nm falls on a photocathode whose quantum efficiency
 * is 20 % (one electron collected for every five photons). Find the photon
 * rate and the saturation photocurrent, first as a formula, then as a number.
 *
 * Steps:
 *   1. N = P/(hc/λ) = Pλ/(hc)
 *   2. I = η·e·N as a formula
 *   3. I for the stated values
 */

export const inputs: Record<string, { value: number; units: string }> = {
  P: { value: 0.005, units: "W" },
  lambda: { value: 405, units: "nm" },
  eta: { value: 0.2, units: "" },
  h: { value: 6.626e-34, units: "J·s" },
  c: { value: 2.998e8, units: "m/s" },
  q_e: { value: 1.602e-19, units: "C" },
};

export function solve(): Record<string, number> {
  const N = (inputs.P.value * inputs.lambda.value * 1e-9) / (inputs.h.value * inputs.c.value);
  const I = inputs.eta.value * inputs.q_e.value * N;
  return { N, I_formula: I, I };
}
