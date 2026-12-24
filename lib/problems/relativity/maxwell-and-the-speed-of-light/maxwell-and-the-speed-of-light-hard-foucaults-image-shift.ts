/**
 * HARD — Speed of light from the shift of Foucault's image.
 *
 * Steps:
 *   1. dtheta: Δθ = d/(2r)
 *   2. c: c = 2L / (Δθ/(2πn))
 *   3. dc: the same relative error as d
 */

export const inputs = {
  n: { value: 400, units: "1/s" },
  L: { value: 20.24, units: "m" },
  r: { value: 1.026, units: "m" },
  d: { value: 0.7, units: "mm" },
  e: { value: 0.01, units: "mm" },
} satisfies Record<string, { value: number; units: string }>;

export function solve(): Record<string, number> {
  const dtheta = inputs.d.value / 1000 / (2 * inputs.r.value); // rad
  const away = dtheta / (2 * Math.PI * inputs.n.value); // s
  const c = (2 * inputs.L.value) / away / 1000; // km/s
  return { dtheta: dtheta * 1000, c, dc: (c * inputs.e.value) / inputs.d.value };
}
