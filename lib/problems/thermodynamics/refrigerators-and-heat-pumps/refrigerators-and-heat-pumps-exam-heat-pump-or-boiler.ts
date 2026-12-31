/** EXAM — Fuel in a boiler against fuel in a power station with a heat pump. */

export const inputs = {
  F: { value: 100, units: "MJ" },
  eta: { value: 40, units: "%" },
  b: { value: 95, units: "%" },
  share: { value: 40, units: "%" },
  Th: { value: 318, units: "K" },
  Tc: { value: 273, units: "K" },
} satisfies Record<string, { value: number; units: string }>;

type Values = Record<keyof typeof inputs, number>;

export function solve(): Record<string, number> {
  const v = Object.fromEntries(Object.entries(inputs).map(([k, i]) => [k, i.value])) as Values;
  const { F, eta, b, share, Th, Tc } = v;
  const cop = ((share / 100) * Th) / (Th - Tc);
  const electricity = (F * eta) / 100;
  const needed = b / eta; // coefficient of performance at which both ways are equal
  return { cop, Q_boiler: (F * b) / 100, Q_pump: electricity * cop, eta_min: b / cop, T_even: Th - ((share / 100) * Th) / needed };
}
