/**
 * CHALLENGE — The size of a molecule from the drag of a gas: free path and diameter of nitrogen
 * from its measured viscosity at 300 K and 1 atm.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  eta: { value: 1.79e-5, units: "Pa·s" },
  rho: { value: 1.138, units: "kg/m³" },
  v: { value: 476, units: "m/s" },
  n: { value: 2.446e25, units: "1/m³" },
};

export function solve(): Record<string, number> {
  const { eta, rho, v, n } = inputs;
  const path = (3 * eta.value) / (rho.value * v.value);
  const d = 1 / Math.sqrt(Math.SQRT2 * Math.PI * n.value * path);
  return { lam: path * 1e9, d_formula: d, d: d * 1e9 };
}
