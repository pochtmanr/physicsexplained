/** CHALLENGE — the second law limits the energy two merging black holes can give off. */

export const inputs = {
  s_1: { value: 1.05e77, units: "" },
  m_1: { value: 30, units: "" },
  m_2: { value: 40, units: "" },
  m_f: { value: 67, units: "" },
} satisfies Record<string, { value: number; units: string }>;

export function solve(): Record<string, number> {
  const { s_1, m_1, m_2, m_f } = inputs;
  const squares = m_1.value ** 2 + m_2.value ** 2;
  const least = Math.sqrt(squares);
  return {
    before: s_1.value * squares,
    least,
    fraction: 1 - least / (m_1.value + m_2.value),
    made: s_1.value * (m_f.value ** 2 - squares),
  };
}
