/**
 * EASY — Translation symmetry gives momentum conservation.
 *
 * Steps:
 *   1. p_1 = m_1 v_1
 *   2. v_2 = p_1 / m_2
 */

export const inputs: Record<string, { value: number; units: string }> = {
  m_1: { value: 50, units: "kg" },
  v_1: { value: 3, units: "m/s" },
  m_2: { value: 75, units: "kg" },
};

export function solve(): Record<string, number> {
  const { m_1, v_1, m_2 } = { m_1: inputs.m_1.value, v_1: inputs.v_1.value, m_2: inputs.m_2.value };
  const p_1 = m_1 * v_1;
  // The total momentum was zero and translation symmetry keeps it zero.
  const v_2 = p_1 / m_2;
  return { p_1, v_2 };
}
