/**
 * HARD — Two wagons couple: shared speed and energy lost.
 *
 * Steps:
 *   1. v_f = m_1 v_1 / (m_1 + m_2)
 *   2. KE_lost = ½ m_1 v_1² − ½ (m_1 + m_2) v_f²
 */

import { inelasticCollision } from "@/lib/physics/momentum";

export const inputs: Record<string, { value: number; units: string }> = {
  m_1: { value: 8000, units: "kg" },
  v_1: { value: 3, units: "m/s" },
  m_2: { value: 12000, units: "kg" },
};

export function solve(): Record<string, number> {
  const { m_1, v_1, m_2 } = { m_1: inputs.m_1.value, v_1: inputs.v_1.value, m_2: inputs.m_2.value };
  const v_f = inelasticCollision(m_1, v_1, m_2, 0);
  const KE_lost = 0.5 * m_1 * v_1 ** 2 - 0.5 * (m_1 + m_2) * v_f ** 2;
  return { v_f, KE_lost };
}
