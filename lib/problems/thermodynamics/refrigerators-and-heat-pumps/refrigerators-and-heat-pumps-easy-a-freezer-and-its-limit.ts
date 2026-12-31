/** EASY — Energy balance, both ratings and the limit of a freezer. */

export const inputs = {
  Qc: { value: 1500, units: "J" },
  W: { value: 600, units: "J" },
  Tc: { value: 255, units: "K" },
  Th: { value: 298, units: "K" },
} satisfies Record<string, { value: number; units: string }>;

type Values = Record<keyof typeof inputs, number>;

export function solve(): Record<string, number> {
  const v = Object.fromEntries(Object.entries(inputs).map(([k, i]) => [k, i.value])) as Values;
  const { Qc, W, Tc, Th } = v;
  const Qh = Qc + W;
  return { Qh, cop_fridge: Qc / W, cop_pump: Qh / W, cop_max: 1 / (Th / Tc - 1) };
}
