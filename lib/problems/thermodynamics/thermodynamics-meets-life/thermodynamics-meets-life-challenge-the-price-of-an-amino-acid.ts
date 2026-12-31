/** CHALLENGE — what a ribosome spends on an amino acid, against the least cost of choosing it. */

export const inputs = {
  k: { value: 1.380649e-23, units: "J/K" },
  T: { value: 310, units: "K" },
  M: { value: 20, units: "" },
  n: { value: 4, units: "" },
  G: { value: 50, units: "kJ/mol" },
  N_A: { value: 6.022e23, units: "1/mol" },
  N: { value: 300, units: "" },
} satisfies Record<string, { value: number; units: string }>;

export function solve(): Record<string, number> {
  const { k, T, M, n, G, N_A, N } = inputs;
  const least = 1e21 * k.value * T.value * Math.log(M.value);
  const spent = (1e21 * n.value * G.value * 1000) / N_A.value;
  return { least, spent, ratio: spent / least, protein: (N.value * spent) / 1000 };
}
