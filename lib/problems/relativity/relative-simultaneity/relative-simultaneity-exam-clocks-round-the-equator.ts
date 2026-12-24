/** EXAM — A chain of clocks round the equator fails to close: 2πωR²/c². */

export const inputs: Record<string, { value: number; units: string }> = {
  omega: { value: 7.292e-05, units: "rad/s" },
  R: { value: 6378000.0, units: "m" },
  N: { value: 36, units: "" },
  c: { value: 2.998e8, units: "m/s" },
};

export function solve(): Record<string, number> {
  const { omega, R, N, c } = inputs;
  const v = omega.value * R.value;
  const d = (2 * Math.PI * R.value) / N.value;
  const step = (v * d) / c.value ** 2;
  let total = 0;
  for (let i = 0; i < N.value; i++) total += step;
  return { v, d: d / 1000, step: step * 1e9, total: total * 1e9, error: total * c.value };
}
