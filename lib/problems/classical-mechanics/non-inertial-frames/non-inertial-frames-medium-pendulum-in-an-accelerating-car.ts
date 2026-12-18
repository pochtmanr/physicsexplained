/**
 * MEDIUM — A pendulum as an accelerometer, from the car's frame.
 *
 * Steps:
 *   1. θ = atan(a / g)
 *   2. T = m √(g² + a²)
 */

export const inputs: Record<string, { value: number; units: string }> = {
  m: { value: 0.2, units: "kg" },
  a: { value: 3, units: "m/s²" },
  g: { value: 9.80665, units: "m/s²" },
};

export function solve(): Record<string, number> {
  const { m, a, g } = { m: inputs.m.value, a: inputs.a.value, g: inputs.g.value };
  // In the car's frame: T sin θ = m a (fictitious force), T cos θ = m g.
  const theta = Math.atan2(m * a, m * g);
  const F_T = (m * g) / Math.cos(theta);
  return { theta, F_T };
}
