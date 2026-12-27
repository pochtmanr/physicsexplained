/** CHALLENGE — Two Carnot engines in a row, the second fed with the waste heat of the first. */

export const inputs = {
  Qh: { value: 2000, units: "J" },
  Th: { value: 800, units: "K" },
  Tc: { value: 300, units: "K" },
} satisfies Record<string, { value: number; units: string }>;

type Values = Record<keyof typeof inputs, number>;

export function solve(): Record<string, number> {
  const v = Object.fromEntries(Object.entries(inputs).map(([k, i]) => [k, i.value])) as Values;
  const { Qh, Th, Tc } = v;
  // Work of the pair with the middle temperature at Tm, engine by engine.
  const pair = (Tm: number) => {
    const Qm = (Qh * Tm) / Th;
    return { first: Qh - Qm, second: Qm - (Qm * Tc) / Tm };
  };
  const T_work = (Th + Tc) / 2;
  const T_eff = Math.sqrt(Th * Tc);
  const { first, second } = pair(T_work);
  return { W_formula: first + second, W_total: first + second, T_work, T_eff, eta_each: 100 * (pair(T_eff).first / Qh) };
}
