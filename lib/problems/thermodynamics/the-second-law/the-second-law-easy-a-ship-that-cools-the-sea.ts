/**
 * EASY — An inventor offers a ship that drives its 20 MW engines for a day by
 * cooling sea water by 1 K. How much energy and how much water would it take?
 */

export const inputs: Record<string, { value: number; units: string }> = {
  P: { value: 20, units: "MW" },
  t: { value: 86400, units: "s" },
  c: { value: 4186, units: "J/(kg·K)" },
  dT: { value: 1, units: "K" },
};

export function solve(): Record<string, number> {
  const E = inputs.P.value * 1e6 * inputs.t.value; // J
  const m = E / (inputs.c.value * inputs.dT.value); // kg
  return { E, m };
}
