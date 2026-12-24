/**
 * How well materials conduct: resistivities at 20 °C, the current through a
 * plain rod, and the opposite effect of heat on copper and on pure silicon.
 *
 * Resistivities: Wikipedia, "Electrical resistivity and conductivity" (table
 * at 20 °C, largely from Serway and the CRC Handbook).
 */
import { ELEMENTARY_CHARGE } from "./constants";

export type ConductionGroup = "conductor" | "semiconductor" | "insulator";

export interface ConductingMaterial {
  id: string;
  group: ConductionGroup;
  /** Lowest and highest listed resistivity, Ω·m. Equal where one value is given. */
  low: number;
  high: number;
}

const one = (id: string, group: ConductionGroup, rho: number): ConductingMaterial => ({ id, group, low: rho, high: rho });

export const MATERIALS: readonly ConductingMaterial[] = [
  one("silver", "conductor", 1.59e-8),
  one("copper", "conductor", 1.68e-8),
  one("aluminium", "conductor", 2.82e-8),
  one("iron", "conductor", 9.7e-8),
  one("nichrome", "conductor", 1.1e-6),
  one("seaWater", "conductor", 0.21),
  one("germanium", "semiconductor", 0.46),
  one("silicon", "semiconductor", 2.3e3),
  one("pureWater", "insulator", 1.8e5),
  { id: "glass", group: "insulator", low: 1e11, high: 1e15 },
  one("rubber", "insulator", 1e13),
  { id: "dryWood", group: "insulator", low: 1e14, high: 1e16 },
  one("quartz", "insulator", 7.5e17),
];

/** The value used for a sum: the middle of the range on a logarithmic scale. */
export function typicalResistivity(m: ConductingMaterial): number {
  return Math.sqrt(m.low * m.high);
}

/** Resistance of a uniform rod, Ω. */
export function rodResistance(resistivity: number, length: number, area: number): number {
  return (resistivity * length) / area;
}

/** Electrons that pass each second when `voltage` drives a current through `resistance`. */
export function electronsPerSecond(voltage: number, resistance: number): number {
  return voltage / resistance / ELEMENTARY_CHARGE;
}

export const COPPER_20 = 1.68e-8;
export const COPPER_COEFFICIENT = 3.93e-3;

/** Resistivity of copper, Ω·m, near room temperature: a straight line in the temperature in °C. */
export function copperResistivity(celsius: number): number {
  return COPPER_20 * (1 + COPPER_COEFFICIENT * (celsius - 20));
}

/** The fit for silicon was measured from 78 to 340 K. */
export const SILICON_MAX_CELSIUS = 65;
/** Mobilities of electrons and holes in pure silicon at 300 K, m²/(V·s) (Ioffe Institute). */
export const SILICON_MOBILITY = { electrons: 0.14, holes: 0.045 } as const;

/** Free electrons per m³ in pure silicon, and as many holes (Misiakos and Tsamakis, 1993). */
export function siliconCarriers(celsius: number): number {
  const kelvin = celsius + 273.15;
  return 5.29e25 * (kelvin / 300) ** 2.54 * Math.exp(-6726 / kelvin);
}

/** The mobilities fall with these powers of the absolute temperature (Wikipedia, "Electron mobility"). */
export const SILICON_MOBILITY_POWER = { electrons: -2.4, holes: -2.2 } as const;

/** Resistivity of pure silicon, Ω·m, from the number of carriers and how easily they move. */
export function siliconResistivity(celsius: number): number {
  const warm = (celsius + 273.15) / 300;
  const mobility =
    SILICON_MOBILITY.electrons * warm ** SILICON_MOBILITY_POWER.electrons +
    SILICON_MOBILITY.holes * warm ** SILICON_MOBILITY_POWER.holes;
  return 1 / (siliconCarriers(celsius) * ELEMENTARY_CHARGE * mobility);
}
