/** EASY — Work, efficiency and Carnot limit of an engine from its two heats and two temperatures. */

export const inputs = {
  Qh: { value: 2400, units: "J" },
  Qc: { value: 1560, units: "J" },
  Th: { value: 500, units: "K" },
  Tc: { value: 300, units: "K" },
} satisfies Record<string, { value: number; units: string }>;

type Values = Record<keyof typeof inputs, number>;

export function solve(): Record<string, number> {
  const v = Object.fromEntries(Object.entries(inputs).map(([k, i]) => [k, i.value])) as Values;
  const { Qh, Qc, Th, Tc } = v;
  const W = Qh - Qc;
  return { W, eta: (100 * W) / Qh, eta_max: 100 - (100 * Tc) / Th };
}
