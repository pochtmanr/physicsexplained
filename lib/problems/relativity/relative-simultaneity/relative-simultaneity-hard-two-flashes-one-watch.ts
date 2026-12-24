/** HARD — Arrival of both flashes at the passenger, on the platform's clocks and on one watch. */

export const inputs: Record<string, { value: number; units: string }> = {
  beta: { value: 0.6, units: "" },
  L_0: { value: 900, units: "m" },
  c: { value: 2.998e8, units: "m/s" },
};

export function solve(): Record<string, number> {
  const beta = inputs.beta.value;
  const c = inputs.c.value;
  const v = beta * c;
  const gamma = 1 / Math.sqrt(1 - beta ** 2);
  const L = inputs.L_0.value / gamma;
  const t_front = L / 2 / (c + v);
  const t_rear = L / 2 / (c - v);
  // One watch present at both arrivals: the platform's interval divided by γ.
  const watch = (t_rear - t_front) / gamma;
  return { L, t_front: t_front * 1e6, t_rear: t_rear * 1e6, watch: watch * 1e6 };
}
