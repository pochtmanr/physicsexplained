/**
 * MEDIUM — nitrogen loses 20 bar in a valve.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  a: { value: 0.137, units: "Pa·m⁶/mol²" },
  b: { value: 3.87e-05, units: "m³/mol" },
  Cp: { value: 29.1, units: "J/(mol·K)" },
  R: { value: 8.314, units: "J/(mol·K)" },
  T: { value: 300, units: "K" },
  dP: { value: 2000000.0, units: "Pa" },
};

export function solve(): Record<string, number> {
  const values = Object.fromEntries(Object.entries(inputs).map(([key, q]) => [key, q.value]));
  const { a, b, Cp, R, T, dP } = values;
  const volume = (2 * a) / (R * T) - b;
  const perPascal = volume / Cp;
  return { bracket: volume * 1e5, mu: perPascal * 1e5, dT: perPascal * dP };
}
