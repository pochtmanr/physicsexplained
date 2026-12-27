/** EXAM — Work, mean effective pressure and power from an idealised steam indicator diagram. */

export const inputs = {
  P1: { value: 110, units: "kPa" },
  Vc: { value: 150, units: "L" },
  V2: { value: 600, units: "L" },
  Pb: { value: 15, units: "kPa" },
  f: { value: 40, units: "1/min" },
} satisfies Record<string, { value: number; units: string }>;

type Values = Record<keyof typeof inputs, number>;

export function solve(): Record<string, number> {
  const v = Object.fromEntries(Object.entries(inputs).map(([k, i]) => [k, i.value])) as Values;
  const { P1, Vc, V2, Pb, f } = v;
  const W_in = P1 * Vc;
  const W_exp = W_in * Math.log(V2 / Vc);
  const W_net = W_in + W_exp - Pb * V2;
  return { W_in, W_exp, W_net, P_mean: W_net / V2, power: (W_net * f) / 60 / 1000 };
}
