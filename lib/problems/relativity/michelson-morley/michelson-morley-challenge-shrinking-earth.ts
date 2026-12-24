/** CHALLENGE. The contraction that hides the wind, for an arm and for the Earth (leading term). */

export const inputs: Record<string, { value: number; units: string }> = {
  L: { value: 11, units: "m" },
  D: { value: 12742, units: "km" },
  v: { value: 29.8, units: "km/s" },
  c: { value: 2.998e8, units: "m/s" },
};

export function solve(): Record<string, number> {
  const fraction = ((inputs.v.value * 1000) / inputs.c.value) ** 2 / 2;
  return {
    part: fraction * 1e9,
    arm: inputs.L.value * fraction * 1e9,
    earth: inputs.D.value * 1000 * fraction * 100,
  };
}
