/**
 * HARD — A bond half awake.
 *
 * Nitrogen at 1000 K: the vibration (θ = 3353 K) holds part of its share.
 *
 * Steps:
 *   1. x = θ / T
 *   2. c = x² e^x / (e^x − 1)²
 *   3. C_V = R (5/2 + c)
 *   4. γ = 1 + R / C_V
 */

export const inputs: Record<string, { value: number; units: string }> = {
  theta: { value: 3353, units: "K" },
  T: { value: 1000, units: "K" },
  R: { value: 8.314, units: "J/(mol·K)" },
};

export function solve(): Record<string, number> {
  const x = inputs.theta.value / inputs.T.value;
  const e = Math.exp(x);
  const share = (x * x * e) / (e - 1) ** 2;
  const C_V = inputs.R.value * (2.5 + share);
  return { x, share, C_V, gamma: 1 + inputs.R.value / C_V };
}
