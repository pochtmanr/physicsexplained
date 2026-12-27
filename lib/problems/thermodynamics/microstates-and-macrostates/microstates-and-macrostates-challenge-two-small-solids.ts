/**
 * CHALLENGE — Two small solids.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  N_A: { value: 3, units: "" },
  N_B: { value: 6, units: "" },
  q: { value: 6, units: "" },
  q_A: { value: 2, units: "" },
};

/** Ways to choose k of n. */
function C(n: number, k: number): number {
  let ways = 1;
  for (let i = 1; i <= k; i++) ways = (ways * (n - k + i)) / i;
  return ways;
}

export function solve(): Record<string, number> {
  const { N_A, N_B, q, q_A } = inputs;
  const Omega_all = C(q.value + N_A.value + N_B.value - 1, q.value);
  const Omega_hot = C(q.value + N_A.value - 1, q.value);
  const Omega_2 = C(q_A.value + N_A.value - 1, q_A.value) * C(q.value - q_A.value + N_B.value - 1, q.value - q_A.value);
  const ratio = (C(q_A.value + N_A.value - 1, q_A.value) * C(q.value - q_A.value + N_B.value - 1, q.value - q_A.value)) / C(q.value + N_A.value - 1, q.value);
  return { Omega_all, Omega_hot, Omega_2, ratio };
}
