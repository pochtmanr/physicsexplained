/**
 * MEDIUM — An ocean plant takes 8.5 MW of heat from water at 25 °C and gives heat
 * to water at 5 °C. It generates 255 kW and uses 152 kW itself.
 */

export const inputs: Record<string, { value: number; units: string }> = {
  Th: { value: 298.15, units: "K" },
  Tc: { value: 278.15, units: "K" },
  Q: { value: 8500, units: "kW" },
  Pg: { value: 255, units: "kW" },
  Pp: { value: 152, units: "kW" },
};

export function solve(): Record<string, number> {
  const limit = 1 - inputs.Tc.value / inputs.Th.value;
  const Pmax = inputs.Q.value * limit; // kW
  const net = inputs.Pg.value - inputs.Pp.value; // kW
  return { eta: 100 * limit, Pmax, net: (100 * net) / inputs.Q.value };
}
