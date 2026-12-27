/**
 * HARD — Waiting for an empty half.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  N: { value: 60, units: "" },
  tau: { value: 1e-9, units: "s" },
  t_U: { value: 4.35e17, units: "s" },
};

export function solve(): Record<string, number> {
  const { N, tau, t_U } = inputs;
  const t_wait = 2 ** N.value * tau.value;
  const N_U = Math.log2(t_U.value / tau.value);
  return { t_wait, N_U };
}
