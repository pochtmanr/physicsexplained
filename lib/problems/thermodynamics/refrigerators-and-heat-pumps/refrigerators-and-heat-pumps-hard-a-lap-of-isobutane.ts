/** HARD — A vapour-compression cycle from the enthalpies at its corners. */

export const inputs = {
  h1: { value: 408.5, units: "kJ/kg" },
  h2: { value: 525.2, units: "kJ/kg" },
  h3: { value: 183.8, units: "kJ/kg" },
  hl: { value: 31.9, units: "kJ/kg" },
  load: { value: 120, units: "W" },
} satisfies Record<string, { value: number; units: string }>;

type Values = Record<keyof typeof inputs, number>;

export function solve(): Record<string, number> {
  const v = Object.fromEntries(Object.entries(inputs).map(([k, i]) => [k, i.value])) as Values;
  const { h1, h2, h3, hl, load } = v;
  const h4 = h3; // the throttle keeps the enthalpy
  const q = h1 - h4;
  const w = h2 - h1;
  const m = load / q;
  return { q, w, cop: q / w, m, P: m * w, x: (100 * (h4 - hl)) / (h1 - hl) };
}
