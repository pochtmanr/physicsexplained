/** EASY — Gamma rays from a pion at 0.99975 c, timed over 31.45 m. */

export const inputs = {
  d: { value: 31.45, units: "m" },
  beta: { value: 0.99975, units: "" },
  c: { value: 2.998e8, units: "m/s" },
};

export function solve(): Record<string, number> {
  const { d, beta, c } = inputs;
  return {
    t_light: (d.value / c.value) * 1e9,
    t_thrown: (d.value / (c.value + beta.value * c.value)) * 1e9,
  };
}
