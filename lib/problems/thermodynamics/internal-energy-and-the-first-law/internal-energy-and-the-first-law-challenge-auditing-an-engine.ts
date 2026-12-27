/**
 * CHALLENGE — A furnace gives an engine 2.50 MJ a minute. Cooling water, 14.0 kg a minute,
 * warms by 30 K and another 0.21 MJ a minute is lost to the air. The maker
 * claims 12 kW at the shaft. What does the first law leave, and what is the excess?
 */

export const inputs: Record<string, { value: number; units: string }> = {
  Qh: { value: 2.5, units: "MJ/min" },
  m: { value: 14, units: "kg/min" },
  c: { value: 4186, units: "J/(kg·K)" },
  dT: { value: 30, units: "K" },
  Qa: { value: 0.21, units: "MJ/min" },
  Pc: { value: 12, units: "kW" },
};

export function solve(): Record<string, number> {
  const Qw = (inputs.m.value * inputs.c.value * inputs.dT.value) / 1e6; // MJ per minute
  const P = ((inputs.Qh.value - Qw - inputs.Qa.value) * 1000) / 60; // kW
  return { Qw, P, excess: inputs.Pc.value - P };
}
