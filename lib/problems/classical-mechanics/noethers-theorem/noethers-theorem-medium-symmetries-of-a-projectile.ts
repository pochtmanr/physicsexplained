/**
 * MEDIUM — Reading conserved quantities off a projectile's Lagrangian.
 *
 * Steps:
 *   1. v_top = v_0 cos θ   (p_x conserved)
 *   2. v_h = √(v_0² − 2 g h)   (energy conserved)
 */

export const inputs: Record<string, { value: number; units: string }> = {
  v_0: { value: 20, units: "m/s" },
  theta: { value: 0.6435, units: "rad" },
  h: { value: 5, units: "m" },
  g: { value: 9.80665, units: "m/s²" },
};

export function solve(): Record<string, number> {
  const { v_0, theta, h, g } = { v_0: inputs.v_0.value, theta: inputs.theta.value, h: inputs.h.value, g: inputs.g.value };
  // Horizontal momentum is conserved, so the horizontal velocity never changes.
  const v_top = v_0 * Math.cos(theta);
  // Energy per unit mass: ½ v² + g y is the same at launch and at height h.
  const v_h = Math.sqrt(2 * (0.5 * v_0 ** 2 - g * h));
  return { v_top, v_h };
}
