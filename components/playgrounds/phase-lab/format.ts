import { formatSi } from "@/lib/physics/format-si";

export { logTravel } from "../motion-lab/format";

export const ZERO_C = 273.15;

const minus = (text: string) => text.replace("-", "−");

/** A number with a fixed count of decimals, a true minus and no "−0". */
export function fixed(value: number, digits: number): string {
  const text = value.toFixed(digits);
  return Number(text) === 0 ? (0).toFixed(digits) : minus(text);
}

export function celsiusText(kelvin: number): string {
  return `${fixed(kelvin - ZERO_C, 1)} °C`;
}

export function kelvinText(kelvin: number): string {
  return `${kelvin.toFixed(1)} K`;
}

export function pressureText(pascal: number): string {
  return formatSi(pascal, "Pa");
}

export function altitudeText(metres: number): string {
  return `${minus(Math.round(metres).toLocaleString("en-US"))} m`;
}

/** Heat of the kilogram, or latent heat for each. */
export function heatText(joule: number, unit = "J"): string {
  return formatSi(joule, unit);
}

export function shareText(share: number): string {
  return `${Math.round(share * 100)} %`;
}
