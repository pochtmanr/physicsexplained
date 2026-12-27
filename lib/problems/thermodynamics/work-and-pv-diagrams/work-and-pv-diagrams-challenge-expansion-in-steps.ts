/** CHALLENGE — An isothermal expansion against the outside pressure in one step, in two, and gradually. */

export const inputs = {
  n: { value: 2, units: "mol" },
  R: { value: 8.314, units: "J/(mol·K)" },
  T: { value: 290, units: "K" },
  V1: { value: 8, units: "L" },
  V2: { value: 32, units: "L" },
  N: { value: 2, units: "" },
} satisfies Record<string, { value: number; units: string }>;

type Values = Record<keyof typeof inputs, number>;

export function solve(): Record<string, number> {
  const v = Object.fromEntries(Object.entries(inputs).map(([k, i]) => [k, i.value])) as Values;
  const { n, R, T, V1, V2, N } = v;
  // Sum of rectangles, step by step, as a check on the closed formula.
  const inSteps = (count: number) => {
    let W = 0;
    let V = V1;
    const r = (V2 / V1) ** (1 / count);
    for (let i = 0; i < count; i++) {
      const next = V * r;
      W += ((n * R * T) / next) * (next - V);
      V = next;
    }
    return W;
  };
  const W_rev = n * R * T * Math.log(V2 / V1);
  return { W_N_formula: inSteps(N), W_1: inSteps(1), W_2: inSteps(2), W_rev, lost: W_rev - inSteps(2) };
}
