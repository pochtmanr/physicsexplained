/**
 * MEDIUM — The states of an oxygen atom.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  theta_1: { value: 227.7, units: "K" },
  theta_0: { value: 326.6, units: "K" },
  T: { value: 300, units: "K" },
};

export function solve(): Record<string, number> {
  const { theta_1, theta_0, T } = inputs;
  const Z = 5 + 3 * Math.exp(-theta_1.value / T.value) + Math.exp(-theta_0.value / T.value);
  return { Z, p: 500 / Z, hot: (100 * 5) / (5 + 3 + 1) };
}
