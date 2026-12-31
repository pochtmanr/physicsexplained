/** MEDIUM — Electric power and outdoor heat of a heat pump at 40 % of its limit. */

export const inputs = {
  Q: { value: 8, units: "kW" },
  Th: { value: 308, units: "K" },
  Tc: { value: 273, units: "K" },
  share: { value: 40, units: "%" },
} satisfies Record<string, { value: number; units: string }>;

type Values = Record<keyof typeof inputs, number>;

export function solve(): Record<string, number> {
  const v = Object.fromEntries(Object.entries(inputs).map(([k, i]) => [k, i.value])) as Values;
  const { Q, Th, Tc, share } = v;
  const limit = 1 / (1 - Tc / Th);
  const cop = (limit * share) / 100;
  const P = Q / cop;
  return { limit, cop, P, Q_out: Q - P };
}
