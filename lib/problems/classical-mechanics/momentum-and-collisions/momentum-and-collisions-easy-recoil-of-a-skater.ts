/**
 * EASY — Recoil from a throw, by momentum conservation.
 *
 * Steps:
 *   1. p_b = m_b v_b
 *   2. v_s = p_b / m_s
 */

export const inputs: Record<string, { value: number; units: string }> = {
  m_s: { value: 60, units: "kg" },
  m_b: { value: 2, units: "kg" },
  v_b: { value: 9, units: "m/s" },
};

export function solve(): Record<string, number> {
  const { m_s, m_b, v_b } = { m_s: inputs.m_s.value, m_b: inputs.m_b.value, v_b: inputs.v_b.value };
  const p_b = m_b * v_b;
  // Total momentum stays zero, so the skater carries p_b the other way.
  const v_s = p_b / m_s;
  return { p_b, v_s };
}
