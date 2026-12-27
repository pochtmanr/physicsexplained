/**
 * HARD — 40 nitrogen molecules in a box 10 cm wide: how long until all of them are in one
 * chosen half? An order-of-magnitude estimate, with a new arrangement every crossing time.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  N: { value: 40, units: "" },
  L: { value: 0.1, units: "m" },
  v: { value: 476, units: "m/s" },
  Y: { value: 31557600, units: "s/yr" },
};

export function solve(): Record<string, number> {
  const tau = inputs.L.value / inputs.v.value; // s
  const t = 2 ** inputs.N.value * tau;
  return { tau: 1000 * tau, t, years: t / inputs.Y.value };
}
