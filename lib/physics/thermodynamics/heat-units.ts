/**
 * Units of heat and energy, for the dictionary articles on heat, the joule,
 * the calorie and the mechanical equivalent of heat.
 *
 * - The named calories and other energy units in joules (NIST SP 811, B.9).
 * - The specific heat of liquid water against temperature at one atmosphere
 *   (NIST Chemistry WebBook, IAPWS-95), which is why "the heat that warms a
 *   gram of water by one degree" is not one number.
 * - What one joule does: lifting, warming, moving.
 * - A ladder of energies in joules.
 * - The published determinations of the mechanical equivalent, 1842–1850.
 * - Water warmed by heat and by work together.
 *
 * React-free. SI inside.
 */

import {
  BOLTZMANN_CONSTANT,
  ELECTRON_VOLT,
  PLANCK_CONSTANT,
  SPEED_OF_LIGHT,
  g_SI,
} from "@/lib/physics/constants";
import {
  FOOT_POUND_J,
  JOULES_PER_CALORIE_15C,
  footPoundsToJoulesPerCalorie,
  frictionHeating,
} from "@/lib/physics/thermodynamics/heat-from-work";
import { BOIL_C, C_WATER } from "@/lib/physics/thermodynamics/phase-change";

// ── Units in joules ─────────────────────────────────────────────────────────

/** The thermochemical calorie, J (exact by definition). */
export const JOULES_PER_CALORIE_TH = 4.184;
/** The International Table calorie of 1956, J (exact by definition). */
export const JOULES_PER_CALORIE_IT = 4.1868;
/** The 15 °C calorie to five figures, J (NIST SP 811; the CIPM table of 1950 gives 4.1855). */
export const JOULES_PER_CALORIE_15C_NIST = 4.1858;
/** The 20 °C calorie, J (NIST SP 811). */
export const JOULES_PER_CALORIE_20C = 4.1819;
/** The mean calorie, a hundredth of the heat from 0 to 100 °C, J (NIST SP 811). */
export const JOULES_PER_CALORIE_MEAN = 4.19002;
/** One kilowatt-hour, J (exact). */
export const KILOWATT_HOUR_J = 3.6e6;
/** One British thermal unit (International Table), J. */
export const BTU_IT_J = 1055.056;
/** One erg, J (exact). */
export const ERG_J = 1e-7;
/** One tonne of TNT, J (by convention, 10⁹ thermochemical calories). */
export const TONNE_TNT_J = 4.184e9;

/** The named calories, in joules, in the order they are listed in the articles. */
export const CALORIES = [
  { key: "thermochemical", joules: JOULES_PER_CALORIE_TH, exact: true },
  { key: "internationalTable", joules: JOULES_PER_CALORIE_IT, exact: true },
  { key: "fifteen", joules: JOULES_PER_CALORIE_15C_NIST, exact: false },
  { key: "twenty", joules: JOULES_PER_CALORIE_20C, exact: false },
  { key: "mean", joules: JOULES_PER_CALORIE_MEAN, exact: false },
] as const;
export type CalorieKind = (typeof CALORIES)[number]["key"];

/** Energy units the figures convert between, in joules. */
export const ENERGY_UNITS = {
  J: 1,
  cal: JOULES_PER_CALORIE_TH,
  kcal: JOULES_PER_CALORIE_TH * 1000,
  kWh: KILOWATT_HOUR_J,
  eV: ELECTRON_VOLT,
  ftlb: FOOT_POUND_J,
  Btu: BTU_IT_J,
} as const;
export type EnergyUnit = keyof typeof ENERGY_UNITS;

/** An amount of energy in one unit, expressed in another. Calories are thermochemical. */
export function convertEnergy(value: number, from: EnergyUnit, to: EnergyUnit): number {
  return (value * ENERGY_UNITS[from]) / ENERGY_UNITS[to];
}

// ── Water: why there are several calories ───────────────────────────────────

/**
 * Specific heat of liquid water at constant pressure, 1 atm, every 5 °C from
 * 0 to 100 °C, J/(g·K). NIST Chemistry WebBook (IAPWS-95 formulation), read
 * on 2026-12-27; the formulation is good to about 0.1 % here.
 */
export const WATER_CP_TABLE = [
  4.2194, 4.205, 4.1951, 4.1884, 4.184, 4.1813, 4.1798, 4.1793, 4.1794, 4.1801, 4.1813, 4.183, 4.185,
  4.1873, 4.1901, 4.1932, 4.1968, 4.2008, 4.2052, 4.2102, 4.2156,
] as const;
/** Step of the table, °C. */
export const WATER_CP_STEP_C = 5;
/** Ends of the table, °C. */
export const WATER_CP_MIN_C = 0;
export const WATER_CP_MAX_C = 100;

function checkWaterRange(celsius: number): void {
  if (!(celsius >= WATER_CP_MIN_C && celsius <= WATER_CP_MAX_C)) {
    throw new RangeError("liquid water at 1 atm: 0 to 100 °C");
  }
}

/** Specific heat of liquid water at 1 atm, J/(g·K), by straight lines between the table values. */
export function waterSpecificHeat(celsius: number): number {
  checkWaterRange(celsius);
  const position = (celsius - WATER_CP_MIN_C) / WATER_CP_STEP_C;
  const i = Math.min(WATER_CP_TABLE.length - 2, Math.floor(position));
  const f = position - i;
  return WATER_CP_TABLE[i]! * (1 - f) + WATER_CP_TABLE[i + 1]! * f;
}

/**
 * Heat that warms `grams` of water from one temperature to another at 1 atm,
 * J: the area under the specific-heat curve. Negative when the water cools.
 */
export function heatToWarmWater(grams: number, fromC: number, toC: number): number {
  if (grams < 0) throw new RangeError("mass must be ≥ 0");
  checkWaterRange(fromC);
  checkWaterRange(toC);
  if (toC < fromC) return -heatToWarmWater(grams, toC, fromC);
  // Exact for the straight pieces: trapezoids between the table points.
  let area = 0;
  let a = fromC;
  while (a < toC) {
    const next = (Math.floor(a / WATER_CP_STEP_C + 1e-9) + 1) * WATER_CP_STEP_C;
    const b = Math.min(toC, next);
    area += ((waterSpecificHeat(a) + waterSpecificHeat(b)) / 2) * (b - a);
    a = b;
  }
  return grams * area;
}

/**
 * The "calorie" that the curve gives at a temperature: the heat that warms
 * one gram of water through the degree centred there, J. Defined from 0.5 to
 * 99.5 °C.
 */
export function degreeCalorie(celsius: number): number {
  return heatToWarmWater(1, celsius - 0.5, celsius + 0.5);
}

/** A hundredth of the heat that takes one gram of water from 0 to 100 °C, J. */
export function meanCalorieFromCurve(): number {
  return heatToWarmWater(1, WATER_CP_MIN_C, WATER_CP_MAX_C) / 100;
}

/** The temperature, to 0.1 °C, at which water's specific heat is least, and that value. */
export function waterSpecificHeatMinimum(): { celsius: number; value: number } {
  let best = { celsius: WATER_CP_MIN_C, value: waterSpecificHeat(WATER_CP_MIN_C) };
  for (let i = 0; i <= 1000; i++) {
    const celsius = i / 10;
    const value = waterSpecificHeat(celsius);
    if (value < best.value) best = { celsius, value };
  }
  return best;
}

// ── What one joule does ─────────────────────────────────────────────────────

/** Weight of a mass at standard gravity, N. */
export function weightNewtons(massKg: number): number {
  if (massKg < 0) throw new RangeError("mass must be ≥ 0");
  return massKg * g_SI;
}

/** Work to lift a mass slowly through a height, W = m·g·h, J. */
export function liftWork(massKg: number, heightM: number): number {
  if (heightM < 0) throw new RangeError("height must be ≥ 0");
  return weightNewtons(massKg) * heightM;
}

/** Height through which an energy lifts a mass, m. */
export function heightForEnergy(energyJ: number, massKg: number): number {
  if (massKg <= 0) throw new RangeError("mass must be positive");
  return energyJ / weightNewtons(massKg);
}

/** The mass that one joule lifts through one metre, kg: 1/g, about 102 g. */
export const ONE_JOULE_MASS_KG = 1 / g_SI;

/** Rise in temperature of `grams` of water given an energy, K, with the site's 4186 J/(kg·K). */
export function waterRise(energyJ: number, grams: number): number {
  if (grams <= 0) throw new RangeError("mass must be positive");
  return energyJ / ((grams / 1000) * C_WATER);
}

/** Speed of a mass that carries an energy as motion, v = √(2E/m), m/s. */
export function speedForEnergy(energyJ: number, massKg: number): number {
  if (massKg <= 0 || energyJ < 0) throw new RangeError("mass must be positive and energy ≥ 0");
  return Math.sqrt((2 * energyJ) / massKg);
}

/** Seconds for which an energy runs a device of a given power. */
export function secondsOfPower(energyJ: number, powerW: number): number {
  if (powerW <= 0) throw new RangeError("power must be positive");
  return energyJ / powerW;
}

// ── A ladder of energies ────────────────────────────────────────────────────

export type EnergyKind = "nature" | "everyday" | "unit";

export interface EnergyMark {
  key: string;
  joules: number;
  kind: EnergyKind;
}

/** Energy of one photon of green light, 550 nm, J. */
export const GREEN_PHOTON_J = (PLANCK_CONSTANT * SPEED_OF_LIGHT) / 550e-9;
/** k_B·T at 300 K, J. */
export const THERMAL_ENERGY_300K_J = BOLTZMANN_CONSTANT * 300;

/**
 * Energies from the jostling of one molecule to the Sun's output in a second,
 * largest first. Round figures from the "Orders of magnitude (energy)" list
 * on Wikipedia unless they follow from a definition or a constant.
 */
export const ENERGY_LADDER: readonly EnergyMark[] = [
  { key: "sunSecond", joules: 3.828e26, kind: "nature" },
  { key: "worldYear", joules: 5e20, kind: "everyday" },
  { key: "sunlightEarth", joules: 1.7e17, kind: "nature" },
  { key: "hiroshima", joules: 6.3e13, kind: "everyday" },
  { key: "lightning", joules: 1e9, kind: "nature" },
  { key: "dayOfFood", joules: 8.4e6, kind: "everyday" },
  { key: "kilowattHour", joules: KILOWATT_HOUR_J, kind: "unit" },
  { key: "battery", joules: 9e3, kind: "everyday" },
  { key: "foodCalorie", joules: JOULES_PER_CALORIE_TH * 1000, kind: "unit" },
  { key: "pitch", joules: 125, kind: "everyday" },
  { key: "calorie", joules: JOULES_PER_CALORIE_TH, kind: "unit" },
  { key: "joule", joules: 1, kind: "unit" },
  { key: "mosquito", joules: 1.6e-7, kind: "nature" },
  { key: "photon", joules: GREEN_PHOTON_J, kind: "nature" },
  { key: "electronvolt", joules: ELECTRON_VOLT, kind: "unit" },
  { key: "thermal", joules: THERMAL_ENERGY_300K_J, kind: "nature" },
];

const SI_PREFIXES = [
  [1e24, "Y"],
  [1e21, "Z"],
  [1e18, "E"],
  [1e15, "P"],
  [1e12, "T"],
  [1e9, "G"],
  [1e6, "M"],
  [1e3, "k"],
  [1, ""],
  [1e-3, "m"],
  [1e-6, "µ"],
  [1e-9, "n"],
  [1e-12, "p"],
  [1e-15, "f"],
  [1e-18, "a"],
  [1e-21, "z"],
] as const;

/** A positive quantity to three figures with its SI prefix, yotta to zepto: "3.6 MJ". */
export function withSiPrefix(value: number, unit: string): string {
  if (!(value > 0)) return `0 ${unit}`;
  // 999.6 rounds to 1000, so the step up comes slightly early.
  const [size, prefix] = SI_PREFIXES.find(([s]) => value >= s * 0.9995) ?? SI_PREFIXES[SI_PREFIXES.length - 1]!;
  return `${Number((value / size).toPrecision(3))} ${prefix}${unit}`;
}

/** A number to three figures as a decimal or, when very large or small, as "1.2 × 10⁻⁷". */
export function threeFigures(value: number): string {
  if (value === 0) return "0";
  const magnitude = Math.floor(Math.log10(Math.abs(value)) + 1e-12);
  if (magnitude >= -3 && magnitude < 6) {
    const text = Number(value.toPrecision(3));
    return magnitude >= 3 ? text.toLocaleString("en-US") : String(text);
  }
  const superscript = (n: number) =>
    String(n)
      .split("")
      .map((ch) => (ch === "-" ? "⁻" : "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(ch)]))
      .join("");
  let mantissa = Number((value / 10 ** magnitude).toPrecision(3));
  let power = magnitude;
  if (Math.abs(mantissa) >= 10) {
    mantissa /= 10;
    power += 1;
  }
  return `${mantissa} × 10${superscript(power)}`;
}

// ── The mechanical equivalent, as it was measured ───────────────────────────

/** One kilogram-force metre per kilocalorie (Mayer's unit), in joules per calorie. */
export function kilogramMetresToJoulesPerCalorie(kgfMetres: number): number {
  return (kgfMetres * g_SI) / 1000;
}

export interface EquivalentMeasurement {
  key: string;
  /** Year of publication. */
  year: number;
  who: "mayer" | "joule" | "rumford";
  /** The figure as published, and its unit. */
  published: number;
  unit: "ftlb" | "kgm";
  /** The same in joules per calorie. */
  joulesPerCalorie: number;
}

function inFootPounds(key: string, year: number, who: EquivalentMeasurement["who"], value: number): EquivalentMeasurement {
  return { key, year, who, published: value, unit: "ftlb", joulesPerCalorie: footPoundsToJoulesPerCalorie(value) };
}
function inKilogramMetres(key: string, year: number, value: number): EquivalentMeasurement {
  return { key, year, who: "mayer", published: value, unit: "kgm", joulesPerCalorie: kilogramMetresToJoulesPerCalorie(value) };
}

/**
 * Published values of the mechanical equivalent of heat, in order of
 * publication. Joule's are in foot-pounds per pound of water per °F, as he
 * lists them in Phil. Trans. 140 (1850); the first is his own reading of
 * Rumford's 1798 run. Mayer's is in kilogram-metres per kilocalorie (1842);
 * he later revised it to 425, in a year the sources opened do not give, so
 * that value is left out. The paddle-wheel values of 1845 and 1847 are given
 * by Joule together and are placed in 1847 here.
 */
export const EQUIVALENT_MEASUREMENTS: readonly EquivalentMeasurement[] = [
  inFootPounds("rumford", 1798, "rumford", 1034),
  inKilogramMetres("mayer1842", 1842, 365),
  inFootPounds("magneto", 1843, "joule", 838),
  inFootPounds("tubes", 1843, "joule", 770),
  inFootPounds("paddleWater", 1847, "joule", 781.5),
  inFootPounds("paddleOil", 1847, "joule", 782.1),
  inFootPounds("paddleMercury", 1847, "joule", 787.6),
  inFootPounds("water1850", 1850, "joule", 772.692),
  inFootPounds("mercury1850", 1850, "joule", 774.083),
  inFootPounds("iron1850", 1850, "joule", 774.987),
];

/** Joules per calorie as a figure in foot-pounds per pound of water per °F. */
export function joulesPerCalorieToFootPounds(joulesPerCalorie: number): number {
  return joulesPerCalorie / footPoundsToJoulesPerCalorie(1);
}

/** How far a measured equivalent lies from today's 4.186 J/cal, as a fraction of it. */
export function equivalentError(joulesPerCalorie: number): number {
  return joulesPerCalorie / JOULES_PER_CALORIE_15C - 1;
}

// ── Heat and work into the same water ───────────────────────────────────────

export interface WarmedWater {
  /** Energy that came in as heat, J. */
  heatJ: number;
  /** Energy that came in as work done on the water, J. */
  workJ: number;
  /** Rise of the water's internal energy, J: the sum of the two. */
  internalJ: number;
  /** Water temperature, °C. */
  temperatureC: number;
  /** True once the water has reached 100 °C. */
  boiling: boolean;
  /** Water turned to steam so far, kg. */
  steamKg: number;
}

/**
 * Water in an insulated vessel that receives heat from a heater at `heatW`
 * and work from a stirrer at `workW`, both steady. Its internal energy rises
 * by the sum, and the thermometer cannot tell the two apart. At 100 °C the
 * temperature stops and the energy boils water away.
 */
export function warmWater(seconds: number, heatW: number, workW: number, massKg: number, startC: number): WarmedWater {
  if (heatW < 0 || workW < 0) throw new RangeError("powers must be ≥ 0");
  if (massKg <= 0) throw new RangeError("mass must be positive");
  const state = frictionHeating(seconds, heatW + workW, massKg * C_WATER, startC, BOIL_C, massKg);
  const heatJ = heatW * seconds;
  const workJ = workW * seconds;
  return {
    heatJ,
    workJ,
    internalJ: heatJ + workJ,
    temperatureC: state.temperatureC,
    boiling: state.boiling,
    steamKg: state.steamKg,
  };
}
