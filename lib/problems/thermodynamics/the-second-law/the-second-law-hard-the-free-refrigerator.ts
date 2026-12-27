/**
 * HARD — A Kelvin–Planck violator turns 500 J of heat from a reservoir at 350 K
 * into 500 J of work, which drives a perfect refrigerator from 280 K.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  Q: { value: 500, units: "J" },
  Th: { value: 350, units: "K" },
  Tc: { value: 280, units: "K" },
};

export function solve(): Record<string, number> {
  const Qc = (inputs.Q.value * inputs.Tc.value) / (inputs.Th.value - inputs.Tc.value);
  const Qd = Qc + inputs.Q.value;
  return { Qc, Qd, net: Qd - inputs.Q.value };
}
