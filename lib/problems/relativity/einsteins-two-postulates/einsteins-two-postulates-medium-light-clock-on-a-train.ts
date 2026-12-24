/** MEDIUM — A light clock, mirrors 0.300 m apart, passing at 0.600 c. */

export const inputs = {
  L: { value: 0.3, units: "m" },
  beta: { value: 0.6, units: "" },
  c: { value: 2.998e8, units: "m/s" },
};

export function solve(): Record<string, number> {
  const { L, beta, c } = inputs;
  const tau = (2 * L.value) / c.value;
  const t = tau / Math.sqrt(1 - beta.value ** 2);
  return { tau: tau * 1e9, t: t * 1e9, x: beta.value * c.value * t };
}
