/**
 * EXAM — Head-on elastic collision with a heavier target at rest.
 *
 * Steps:
 *   1. u_1 = (m_2 − m_1) v_1 / (m_1 + m_2)   (rebound speed)
 *   2. u_2 = 2 m_1 v_1 / (m_1 + m_2)
 *   3. f = 4 m_1 m_2 / (m_1 + m_2)²
 */

import { elasticCollision } from "@/lib/physics/momentum";

export const inputs: Record<string, { value: number; units: string }> = {
  m_1: { value: 2, units: "kg" },
  v_1: { value: 6, units: "m/s" },
  m_2: { value: 4, units: "kg" },
};

export function solve(): Record<string, number> {
  const { m_1, v_1, m_2 } = { m_1: inputs.m_1.value, v_1: inputs.v_1.value, m_2: inputs.m_2.value };
  const after = elasticCollision(m_1, v_1, m_2, 0);
  // Glider 1 comes back: its speed is the size of its negative velocity.
  const u_1 = -after.vA;
  const u_2 = after.vB;
  const f = (0.5 * m_2 * u_2 ** 2) / (0.5 * m_1 * v_1 ** 2);
  return { u_1, u_2, f };
}
