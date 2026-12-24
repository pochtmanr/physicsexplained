/** EASY — Clocks at the ends of a TGV: v L₀/c². */

export const inputs: Record<string, { value: number; units: string }> = {
  V: { value: 320, units: "km/h" },
  L_0: { value: 200, units: "m" },
  c: { value: 2.998e8, units: "m/s" },
};

export function solve(): Record<string, number> {
  const v = inputs.V.value / 3.6;
  const offset = ((v * inputs.L_0.value) / inputs.c.value ** 2) * 1e12;
  return { v, offset };
}
