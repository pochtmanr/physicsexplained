/**
 * EASY — Scale reading in an accelerating lift, from the lift's frame.
 *
 * Steps:
 *   1. F_fict = m a
 *   2. N = m (g + a)
 */

export const inputs: Record<string, { value: number; units: string }> = {
  m: { value: 70, units: "kg" },
  a: { value: 2, units: "m/s²" },
  g: { value: 9.80665, units: "m/s²" },
};

export function solve(): Record<string, number> {
  const { m, a, g } = { m: inputs.m.value, a: inputs.a.value, g: inputs.g.value };
  const F_fict = m * a;
  // In the lift's frame the person is at rest: scale force = weight + fictitious force.
  const F_N = m * g + F_fict;
  return { F_fict, F_N };
}
