/** HARD — A Carnot cycle of half a mole of air: heats, corners and net work. */

export const inputs = {
  n: { value: 0.5, units: "mol" },
  R: { value: 8.314, units: "J/(mol·K)" },
  gamma: { value: 1.4, units: "" },
  Th: { value: 500, units: "K" },
  Tc: { value: 300, units: "K" },
  V1: { value: 2, units: "L" },
  V2: { value: 5, units: "L" },
} satisfies Record<string, { value: number; units: string }>;

type Values = Record<keyof typeof inputs, number>;

export function solve(): Record<string, number> {
  const v = Object.fromEntries(Object.entries(inputs).map(([k, i]) => [k, i.value])) as Values;
  const { n, R, gamma, Th, Tc, V1, V2 } = v;
  const stretch = (Th / Tc) ** (1 / (gamma - 1));
  const V3 = V2 * stretch;
  const V4 = V1 * stretch;
  const Qh = n * R * Th * Math.log(V2 / V1);
  // From the corners of the cold isotherm, as a check on the equal volume ratios.
  const Qc = n * R * Tc * Math.log(V3 / V4);
  return { Qh, V3, V4, Qc, W_net: Qh - Qc };
}
