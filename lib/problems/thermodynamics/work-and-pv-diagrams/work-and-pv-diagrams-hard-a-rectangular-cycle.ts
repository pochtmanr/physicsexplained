/** HARD — Net work and heats of a rectangular cycle of air, leg by leg. */

export const inputs = {
  P_low: { value: 100, units: "kPa" },
  P_high: { value: 300, units: "kPa" },
  V_low: { value: 2, units: "L" },
  V_high: { value: 6, units: "L" },
} satisfies Record<string, { value: number; units: string }>;

type Values = Record<keyof typeof inputs, number>;

export function solve(): Record<string, number> {
  const v = Object.fromEntries(Object.entries(inputs).map(([k, i]) => [k, i.value])) as Values;
  const { P_low, P_high, V_low, V_high } = v;
  const dV = V_high - V_low;
  const dP = P_high - P_low;
  const Q_in = 3.5 * P_high * dV + 2.5 * V_low * dP;
  const Q_out = 2.5 * V_high * dP + 3.5 * P_low * dV;
  const W_net = P_high * dV - P_low * dV;
  return { W_net, Q_in, Q_out, fraction: (100 * W_net) / Q_in };
}
