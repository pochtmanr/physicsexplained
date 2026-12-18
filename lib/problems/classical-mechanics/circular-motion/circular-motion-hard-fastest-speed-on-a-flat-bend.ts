/**
 * HARD — Friction as the centripetal force on a flat bend.
 *
 * Steps:
 *   1. F_max = μ_s m g
 *   2. v_max = √(μ_s g r)
 */

export const inputs: Record<string, { value: number; units: string }> = {
  m: { value: 1200, units: "kg" },
  mu_s: { value: 0.7, units: "" },
  r: { value: 60, units: "m" },
  g: { value: 9.80665, units: "m/s²" },
};

export function solve(): Record<string, number> {
  const { m, mu_s, r, g } = { m: inputs.m.value, mu_s: inputs.mu_s.value, r: inputs.r.value, g: inputs.g.value };
  const F_max = mu_s * m * g;
  // The fastest speed is the one whose centripetal force equals F_max.
  const v_max = Math.sqrt((F_max * r) / m);
  return { F_max, v_max };
}
