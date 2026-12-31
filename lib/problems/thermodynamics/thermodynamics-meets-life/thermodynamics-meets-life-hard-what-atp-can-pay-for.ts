/** HARD — free energy of ATP at the concentrations of a cell, and the steepest gradient it can pay for. */

export const inputs = {
  c_T: { value: 3.0, units: "mmol/L" },
  c_D: { value: 0.6, units: "mmol/L" },
  c_P: { value: 4.0, units: "mmol/L" },
  G_0: { value: -30.5, units: "kJ/mol" },
  R: { value: 8.314, units: "J/(mol·K)" },
  T: { value: 310, units: "K" },
} satisfies Record<string, { value: number; units: string }>;

export function solve(): Record<string, number> {
  const { c_T, c_D, c_P, G_0, R, T } = inputs;
  const quotient = (c_D.value * c_P.value * 1e-3) / c_T.value;
  const RT = (R.value * T.value) / 1000;
  const gibbs = G_0.value + RT * Math.log(quotient);
  return { quotient, gibbs, ratio: Math.exp(-gibbs / RT) };
}
