/** EXAM — Muons at γ = 29.3 on a circle of radius 7.00 m. */

export const inputs = {
  g: { value: 29.3, units: "" },
  t0: { value: 2.197, units: "µs" },
  R: { value: 7, units: "m" },
  c: { value: 2.998e8, units: "m/s" },
};

export function solve(): Record<string, number> {
  const { g, t0, R, c } = inputs;
  const beta = Math.sqrt(1 - 1 / g.value ** 2);
  const t_lab = g.value * t0.value;
  const perMicrosecond = (beta * c.value * 1e-6) / (2 * Math.PI * R.value);
  return { beta, t_lab, turns: perMicrosecond * t_lab, turns_newton: perMicrosecond * t0.value };
}
