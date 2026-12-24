/** CHALLENGE — A spacelike pair: the frame of simultaneity, a reversed order and the proper distance. */

export const inputs: Record<string, { value: number; units: string }> = {
  dt: { value: 2.0, units: "µs" },
  dx: { value: 900, units: "m" },
  beta: { value: 0.8, units: "" },
  c: { value: 2.998e8, units: "m/s" },
};

export function solve(): Record<string, number> {
  const c = inputs.c.value;
  const dt = inputs.dt.value * 1e-6;
  const dx = inputs.dx.value;
  const gammaOf = (b: number) => 1 / Math.sqrt(1 - b * b);
  const beta_s = (c * dt) / dx;
  const b = inputs.beta.value;
  const dt_prime = gammaOf(b) * (dt - (b * dx) / c) * 1e6;
  // Distance found by transforming to the frame of simultaneity, not from the interval.
  const distance = gammaOf(beta_s) * (dx - beta_s * c * dt);
  return { beta_s, dt_prime, distance };
}
