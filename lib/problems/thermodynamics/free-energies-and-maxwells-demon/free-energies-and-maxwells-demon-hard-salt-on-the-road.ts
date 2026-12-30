/**
 * HARD — freezing point of salt water, 1 mol NaCl in 1 kg (55.5 mol) of water, as an ideal solution.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  b: { value: 1, units: "mol" },
  w: { value: 55.5, units: "mol" },
  R: { value: 8.314, units: "J/(mol·K)" },
  L: { value: 6010, units: "J/mol" },
  Tm: { value: 273.15, units: "K" },
};

export function solve(): Record<string, number> {
  const { b, w, R, L, Tm } = inputs;
  const x = (2 * b.value) / (2 * b.value + w.value);
  const sink = -R.value * Math.log(1 - x);
  const Tf = L.value / (L.value / Tm.value + sink);
  return { x, sink, Tf, drop: Tm.value - Tf };
}
