/**
 * HARD — Black's two glasses.
 *
 * Water warms by 7 °F in half an hour; an equal mass of ice in an equal glass
 * needs 21 half-hours to melt and reach 40 °F, 8 °F above freezing. Find the
 * latent heat of fusion Black's reasoning gives.
 *
 * Steps:
 *   1. N = n · rise − shown            (degrees Fahrenheit of water)
 *   2. L_f = N · (5/9) · c
 *   3. shortfall = (1 − L_f / 334) · 100 %
 */

export const inputs: Record<string, { value: number; units: string }> = {
  n: { value: 21, units: "" },
  rise: { value: 7, units: "°F" },
  shown: { value: 8, units: "°F" },
  c: { value: 4.186, units: "kJ/(kg·K)" },
  L_true: { value: 334, units: "kJ/kg" },
};

export function solve(): Record<string, number> {
  const degrees = inputs.n.value * inputs.rise.value - inputs.shown.value;
  const L = (degrees * 5 * inputs.c.value) / 9;
  return { degrees, L, error: (1 - L / inputs.L_true.value) * 100 };
}
