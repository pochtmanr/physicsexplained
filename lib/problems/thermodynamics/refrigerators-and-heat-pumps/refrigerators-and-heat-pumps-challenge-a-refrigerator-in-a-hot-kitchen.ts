/** CHALLENGE — Leak and lift both grow with the temperature difference. */

export const inputs = {
  K: { value: 1.5, units: "W/K" },
  Tc: { value: 278, units: "K" },
  T1: { value: 293, units: "K" },
  T2: { value: 308, units: "K" },
  share: { value: 30, units: "%" },
} satisfies Record<string, { value: number; units: string }>;

type Values = Record<keyof typeof inputs, number>;

export function solve(): Record<string, number> {
  const v = Object.fromEntries(Object.entries(inputs).map(([k, i]) => [k, i.value])) as Values;
  const { K, Tc, T1, T2, share } = v;
  const power = (T: number) => {
    const leak = K * (T - Tc);
    const cop = ((share / 100) * Tc) / (T - Tc);
    return leak / cop;
  };
  const P1 = power(T1);
  const P2 = power(T2);
  return { P_formula: P1, Q1: K * (T1 - Tc), P1, P2, ratio: P2 / P1 };
}
