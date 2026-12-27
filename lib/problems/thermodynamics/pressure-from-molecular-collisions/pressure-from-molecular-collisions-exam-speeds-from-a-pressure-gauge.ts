/**
 * EXAM — The speed, temperature and free path of nitrogen molecules from a pressure gauge and
 * a balance.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  P: { value: 180000, units: "Pa" },
  rho: { value: 2, units: "kg/m³" },
  m: { value: 4.65e-26, units: "kg" },
  k: { value: 1.380649e-23, units: "J/K" },
  d: { value: 3.7e-10, units: "m" },
};

export function solve(): Record<string, number> {
  const { P, rho, m, k, d } = inputs;
  const v = Math.sqrt((3 * P.value) / rho.value);
  const n = rho.value / m.value;
  return {
    v_formula: v,
    v,
    T: (m.value * v ** 2) / (3 * k.value),
    lam: 1e9 / (Math.SQRT2 * Math.PI * d.value ** 2 * n),
  };
}
