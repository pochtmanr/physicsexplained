/** MEDIUM — Strikes simultaneous on the platform, seen from a train at 0.8c. */

export const inputs: Record<string, { value: number; units: string }> = {
  beta: { value: 0.8, units: "" },
  dx: { value: 450, units: "m" },
  c: { value: 2.998e8, units: "m/s" },
};

export function solve(): Record<string, number> {
  const { beta, dx, c } = inputs;
  const gamma = 1 / Math.sqrt(1 - beta.value ** 2);
  const v = beta.value * c.value;
  // Lorentz times of the two strikes, rear at x = 0 and front at x = dx, both at t = 0.
  const front = gamma * (0 - (v * dx.value) / c.value ** 2);
  const rear = 0;
  return { gamma, gap: (rear - front) * 1e6, L_0: gamma * dx.value };
}
