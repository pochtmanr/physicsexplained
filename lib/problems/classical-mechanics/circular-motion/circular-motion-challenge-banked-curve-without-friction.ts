/**
 * CHALLENGE — Banked bend taken without friction.
 *
 * Steps:
 *   1. a_c = g tan θ
 *   2. v = √(g r tan θ)
 *   3. N = m g / cos θ
 */

export const inputs: Record<string, { value: number; units: string }> = {
  r: { value: 120, units: "m" },
  theta: { value: 0.2618, units: "rad" },
  m: { value: 1000, units: "kg" },
  g: { value: 9.80665, units: "m/s²" },
};

export function solve(): Record<string, number> {
  const { r, theta, m, g } = { r: inputs.r.value, theta: inputs.theta.value, m: inputs.m.value, g: inputs.g.value };
  // Vertical: N cos θ = m g. Horizontal: N sin θ = m a_c.
  const F_N = (m * g) / Math.cos(theta);
  const a_c = (F_N * Math.sin(theta)) / m;
  const v = Math.sqrt(a_c * r);
  return { a_c, v, F_N };
}
