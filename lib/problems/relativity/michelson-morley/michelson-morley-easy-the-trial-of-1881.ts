/** EASY. The trial of 1881: expected fringe change for arms of 1.2 m. */

export const inputs: Record<string, { value: number; units: string }> = {
  L: { value: 1.2, units: "m" },
  lambda: { value: 600, units: "nm" },
  v: { value: 29.8, units: "km/s" },
  c: { value: 2.998e8, units: "m/s" },
};

export function solve(): Record<string, number> {
  const [L, lambda, v, c] = [inputs.L.value, inputs.lambda.value * 1e-9, inputs.v.value * 1000, inputs.c.value];
  const waves = (2 * L) / lambda;
  return { waves, dN: waves * (v / c) ** 2 };
}
