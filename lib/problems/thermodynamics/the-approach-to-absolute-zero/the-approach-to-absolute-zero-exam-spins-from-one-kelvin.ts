/**
 * EXAM — spin-½ salt: entropy, simple formula, residual field.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  mu: { value: 9.27e-24, units: "J/T" },
  Ti: { value: 1.0, units: "K" },
  Bi: { value: 2.0, units: "T" },
  Bf: { value: 0.05, units: "T" },
  b: { value: 0.02, units: "T" },
  k: { value: 1.381e-23, units: "J/K" },
};

export function solve(): Record<string, number> {
  const values = Object.fromEntries(Object.entries(inputs).map(([key, q]) => [key, q.value]));
  const { mu, Ti, Bi, Bf, b, k } = values;
  const x = (mu * Bi) / (k * Ti);
  return {
    x,
    s: Math.log(2 * Math.cosh(x)) - x * Math.tanh(x),
    simple: ((Ti * Bf) / Bi) * 1000,
    Tf: ((Ti * Math.hypot(Bf, b)) / Math.hypot(Bi, b)) * 1000,
  };
}
