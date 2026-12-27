/**
 * EASY — Eight molecules.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  N: { value: 8, units: "" },
  k: { value: 4, units: "" },
};

/** Ways to choose k of n. */
function C(n: number, k: number): number {
  let ways = 1;
  for (let i = 1; i <= k; i++) ways = (ways * (n - k + i)) / i;
  return ways;
}

export function solve(): Record<string, number> {
  const { N, k } = inputs;
  const Omega_all = 2 ** N.value;
  const Omega_even = C(N.value, k.value);
  const P_even = C(N.value, k.value) / 2 ** N.value;
  return { Omega_all, Omega_even, P_even };
}
