/** HARD. From the fringe limits of 1887 to limits on the wind. */

export const inputs: Record<string, { value: number; units: string }> = {
  L: { value: 11, units: "m" },
  lambda: { value: 550, units: "nm" },
  N1: { value: 0.02, units: "" },
  N2: { value: 0.01, units: "" },
  v_E: { value: 29.8, units: "km/s" },
  c: { value: 2.998e8, units: "m/s" },
};

export function solve(): Record<string, number> {
  const [L, lambda, c] = [inputs.L.value, inputs.lambda.value * 1e-9, inputs.c.value];
  const wind = (dN: number) => (c * Math.sqrt((dN * lambda) / (2 * L))) / 1000;
  const v1 = wind(inputs.N1.value);
  return { v1, part: v1 / inputs.v_E.value, v2: wind(inputs.N2.value) };
}
