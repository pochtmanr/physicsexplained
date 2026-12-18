/**
 * MEDIUM — Impulse and average force in a bounce.
 *
 * Steps:
 *   1. J = m (v_1 + v_2)
 *   2. F = J / t
 */

export const inputs: Record<string, { value: number; units: string }> = {
  m: { value: 0.15, units: "kg" },
  v_1: { value: 20, units: "m/s" },
  v_2: { value: 15, units: "m/s" },
  t: { value: 0.005, units: "s" },
};

export function solve(): Record<string, number> {
  const { m, v_1, v_2, t } = { m: inputs.m.value, v_1: inputs.v_1.value, v_2: inputs.v_2.value, t: inputs.t.value };
  // Take the outgoing direction as positive: the ball goes from −v_1 to +v_2.
  const J = m * v_2 - m * -v_1;
  const F = J / t;
  return { J, F };
}
