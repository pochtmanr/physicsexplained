/**
 * CHALLENGE — Bullet speed from the swing of a ballistic pendulum.
 *
 * Steps:
 *   1. V = √(2 g h)
 *   2. v_b = (m_b + M) V / m_b
 *   3. f = M / (m_b + M)
 */

export const inputs: Record<string, { value: number; units: string }> = {
  m_b: { value: 0.01, units: "kg" },
  M: { value: 2, units: "kg" },
  h: { value: 0.05, units: "m" },
  g: { value: 9.80665, units: "m/s²" },
};

export function solve(): Record<string, number> {
  const { m_b, M, h, g } = { m_b: inputs.m_b.value, M: inputs.M.value, h: inputs.h.value, g: inputs.g.value };
  // After the bullet lodges, energy is conserved on the swing.
  const V = Math.sqrt(2 * g * h);
  // During the impact, momentum is conserved.
  const v_b = ((m_b + M) * V) / m_b;
  const f = 1 - (0.5 * (m_b + M) * V ** 2) / (0.5 * m_b * v_b ** 2);
  return { V, v_b, f };
}
