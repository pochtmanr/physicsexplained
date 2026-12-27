import { formatSi } from "@/lib/physics/format-si";
import { numberText, roundSig } from "../motion-lab/format";
import type { GasState } from "./physics";

export { logTravel, numberText, roundSig, type Travel } from "../motion-lab/format";

export function temperatureText(kelvin: number): string {
  return Number.isFinite(kelvin) ? `${Math.round(kelvin)} K` : "—";
}

/** Two-dimensional pressure in mN/m. */
export function flatPressureText(value: number): string {
  return Number.isFinite(value) ? `${value.toFixed(2)} mN/m` : "—";
}

/** An amount of energy or entropy, or a dash. Rounding dust counts as zero. */
export function amountText(value: number | null, unit: string, scale = 1): string {
  if (value === null || !Number.isFinite(value)) return "—";
  return Math.abs(value) < 1e-9 * scale ? `0 ${unit}` : formatSi(value, unit);
}

export function percentText(share: number): string {
  return Number.isFinite(share) ? `${roundSig(share * 100)} %` : "—";
}

export function speedText(metresPerSecond: number): string {
  return `${Math.round(metresPerSecond)} m/s`;
}

export interface Unit {
  name: string;
  /** How many of it make one SI unit. */
  per: number;
}

/** Units for the axes of one loop, from the largest value on each. */
export function axisUnits(states: readonly GasState[]): { P: Unit; V: Unit; S: Unit } {
  const top = (key: "P" | "V" | "S") => Math.max(...states.map((s) => s[key]));
  return {
    P: top("P") >= 5e6 ? { name: "MPa", per: 1e-6 } : { name: "kPa", per: 1e-3 },
    V: top("V") >= 1e-3 ? { name: "L", per: 1e3 } : { name: "cm³", per: 1e6 },
    S: top("S") >= 0.2 ? { name: "J/K", per: 1 } : { name: "mJ/K", per: 1e3 },
  };
}

export function inUnit(value: number, unit: Unit): string {
  return `${numberText(value * unit.per)} ${unit.name}`;
}
