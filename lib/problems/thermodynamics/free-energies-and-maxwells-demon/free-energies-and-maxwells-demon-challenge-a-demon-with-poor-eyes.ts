/**
 * CHALLENGE — Szilárd's engine whose look is wrong one time in ten. Energies in zeptojoules.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  e: { value: 0.1, units: "" },
  T: { value: 300, units: "K" },
  k: { value: 0.01380649, units: "zJ/K" },
};

export function solve(): Record<string, number> {
  const e = inputs.e.value;
  const kT = inputs.k.value * inputs.T.value;
  const right = kT * Math.log(2 * (1 - e));
  const wrong = kT * Math.log(2 * e);
  const mean = (1 - e) * right + e * wrong;
  return { right, wrong, mean, net: mean - kT * Math.LN2 };
}
