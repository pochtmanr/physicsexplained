/** EXAM. Joos at Jena, 1930: expected change, limit on the wind, and a wind of 300 km/s. */

export const inputs: Record<string, { value: number; units: string }> = {
  L: { value: 21, units: "m" },
  lambda: { value: 546.1, units: "nm" },
  v: { value: 29.8, units: "km/s" },
  A: { value: 0.001, units: "" },
  w: { value: 300, units: "km/s" },
  c: { value: 2.998e8, units: "m/s" },
};

export function solve(): Record<string, number> {
  const [L, lambda, c] = [inputs.L.value, inputs.lambda.value * 1e-9, inputs.c.value];
  const amplitude = (kms: number) => (L / lambda) * ((kms * 1000) / c) ** 2;
  return {
    change: 2 * amplitude(inputs.v.value),
    vmax: (c * Math.sqrt((inputs.A.value * lambda) / L)) / 1000,
    fast: amplitude(inputs.w.value),
  };
}
