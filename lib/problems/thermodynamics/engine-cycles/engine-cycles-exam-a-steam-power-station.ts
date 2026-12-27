/** EXAM — An ideal steam cycle from steam-table values: 10 MPa, 500 °C, condenser at 45 °C. */

export const inputs = {
  h1: { value: 188.4, units: "kJ/kg" },
  s1: { value: 0.6386, units: "kJ/(kg·K)" },
  hg: { value: 2582.4, units: "kJ/kg" },
  sg: { value: 8.1633, units: "kJ/(kg·K)" },
  h3: { value: 3375.1, units: "kJ/kg" },
  s3: { value: 6.5995, units: "kJ/(kg·K)" },
  w_p: { value: 10.1, units: "kJ/kg" },
  P: { value: 500, units: "MW" },
} satisfies Record<string, { value: number; units: string }>;

type Values = Record<keyof typeof inputs, number>;

export function solve(): Record<string, number> {
  const v = Object.fromEntries(Object.entries(inputs).map(([k, i]) => [k, i.value])) as Values;
  const { h1, s1, hg, sg, h3, s3, w_p, P } = v;
  const x = (s3 - s1) / (sg - s1);
  const h4 = (1 - x) * h1 + x * hg;
  const w_net = h3 - h4 - w_p;
  const q_in = h3 - (h1 + w_p);
  return { x, h4, w_net, q_in, eta: (100 * w_net) / q_in, flow: (P * 1000) / w_net };
}
