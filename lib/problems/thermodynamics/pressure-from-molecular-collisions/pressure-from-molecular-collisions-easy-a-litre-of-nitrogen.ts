/**
 * EASY — A litre of nitrogen: the pressure, the mean energy and the temperature from the number of
 * molecules, their mass and their rms speed. Energies in zeptojoules (10⁻²¹ J).
 */

export const inputs: Record<string, { value: number; units: string }> = {
  N: { value: 2.5e22, units: "" },
  m: { value: 4.65e-26, units: "kg" },
  v: { value: 517, units: "m/s" },
  V: { value: 0.001, units: "m³" },
  k: { value: 0.01380649, units: "zJ/K" },
};

export function solve(): Record<string, number> {
  const { N, m, v, V, k } = inputs;
  const E = 0.5 * m.value * v.value ** 2 * 1e21;
  const P = (N.value * m.value * v.value ** 2) / (3 * V.value) / 1000;
  return { P, E, T: (2 * E) / (3 * k.value) };
}
