/**
 * HARD — The extra heat of nitric oxide.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  theta: { value: 172.3, units: "K" },
  T: { value: 200, units: "K" },
  R: { value: 8.314, units: "J/(mol·K)" },
  C_0: { value: 29.11, units: "J/(mol·K)" },
};

export function solve(): Record<string, number> {
  const { theta, T, R, C_0 } = inputs;
  const x = theta.value / T.value;
  const C = (R.value * x * x * Math.exp(x)) / (Math.exp(x) + 1) ** 2;
  return { x, C, C_P: C_0.value + C };
}
