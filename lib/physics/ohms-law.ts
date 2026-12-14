/**
 * Current against voltage for three small parts (a resistor, a filament lamp
 * and a red LED), and the resistance of a wire. SI units throughout.
 */

/** A lamp made for 6 V and 60 mA. Its filament runs at about 2500 K. */
export const LAMP = { voltage: 6, current: 0.06, temperature: 2500 } as const;
const ROOM = 293;
/** Resistivity of tungsten grows close to T^1.2 (13 times from 300 to 2500 K). */
const TUNGSTEN_EXPONENT = 1.2;

/** Root of a rising function between `low` and `high`. */
function bisect(f: (x: number) => number, low: number, high: number): number {
  for (let i = 0; i < 60; i++) {
    const mid = (low + high) / 2;
    if (f(mid) < 0) low = mid;
    else high = mid;
  }
  return (low + high) / 2;
}

/** Resistance of the filament at an absolute temperature, Ω. */
export function lampResistance(temperature: number): number {
  return (LAMP.voltage / LAMP.current) * (temperature / LAMP.temperature) ** TUNGSTEN_EXPONENT;
}

/**
 * Temperature at which the filament radiates what the circuit feeds it, K.
 * Heat lost through the supports is left out.
 */
export function lampTemperature(voltage: number): number {
  const loss = (t: number) =>
    (LAMP.voltage * LAMP.current * (t ** 4 - ROOM ** 4)) / (LAMP.temperature ** 4 - ROOM ** 4);
  return bisect((t) => loss(t) - voltage ** 2 / lampResistance(t), ROOM, 4000);
}

/** Current through the lamp once it has warmed up, A. */
export function lampCurrent(voltage: number): number {
  return voltage / lampResistance(lampTemperature(voltage));
}

/** A red LED: 20 mA at 2.0 V, with 5 Ω of its own in series. */
const LED = { voltage: 2, current: 0.02, series: 5, slope: 2 * 0.02525 } as const;
/** Most voltage the figure puts on the LED, V. */
export const LED_VOLTAGE_MAX = 2.05;

/** Voltage across the LED at a given forward current (Shockley's equation), V. */
export function ledVoltage(current: number): number {
  const saturation = LED.current / Math.expm1((LED.voltage - LED.current * LED.series) / LED.slope);
  return LED.slope * Math.log1p(current / saturation) + current * LED.series;
}

/** Forward current through the LED, A. */
export function ledCurrent(voltage: number): number {
  return voltage <= 0 ? 0 : bisect((i) => ledVoltage(i) - voltage, 0, 1);
}

export type OhmPart = "resistor" | "lamp" | "led";

/** Current through a part with `voltage` across it, A. `resistance` is the resistor's, Ω. */
export function partCurrent(part: OhmPart, voltage: number, resistance: number): number {
  if (part === "lamp") return lampCurrent(voltage);
  if (part === "led") return ledCurrent(voltage);
  return voltage / resistance;
}

/** Resistivities at 20 °C, Ω·m (OpenStax, University Physics 2, table 9.1). */
export const RESISTIVITY = {
  copper: 1.68e-8,
  aluminium: 2.65e-8,
  iron: 9.71e-8,
  nichrome: 100e-8,
} as const;
export type WireMaterial = keyof typeof RESISTIVITY;

/** Cross-section of a round wire, m², from its diameter in m. */
export function wireArea(diameter: number): number {
  return (Math.PI / 4) * diameter ** 2;
}

/** Resistance of a round wire, Ω; length and diameter in m. */
export function wireResistance(resistivity: number, length: number, diameter: number): number {
  return (resistivity * length) / wireArea(diameter);
}
