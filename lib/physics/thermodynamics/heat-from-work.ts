/**
 * FIG.02 Heat and the caloric theory: heat made from work.
 *
 * Two published experiments, with the numbers their authors printed:
 *
 * - Rumford, "An Inquiry concerning the Source of the Heat which is excited by
 *   Friction", Phil. Trans. 88 (1798) 80–102, Experiment No. 3: a blunt borer
 *   pressed against a brass cylinder turning in a box of water.
 * - Joule, "On the Mechanical Equivalent of Heat", Phil. Trans. 140 (1850)
 *   61–82, first series (friction of water).
 *
 * Plus the small model both figures run on: steady power into a fixed heat
 * capacity, with boiling as the limit.
 *
 * React-free. SI inside; the old units appear only in the published records
 * and in the converters.
 */

import { g_SI } from "@/lib/physics/constants";
import { C_WATER, L_VAPORISATION } from "@/lib/physics/thermodynamics/phase-change";

// ── Old units ───────────────────────────────────────────────────────────────

/** One avoirdupois pound, kg (exact). */
export const POUND_KG = 0.45359237;
/** One grain, kg (exact): 7000 grains to the pound. */
export const GRAIN_KG = POUND_KG / 7000;
/** One inch, m (exact). */
export const INCH_M = 0.0254;
/** One foot-pound of work at standard gravity, J. */
export const FOOT_POUND_J = POUND_KG * g_SI * 12 * INCH_M;
/** Watt's horsepower, 33 000 foot-pounds a minute, W. */
export const HORSEPOWER_W = (33_000 * FOOT_POUND_J) / 60;
/**
 * The 15 °C calorie in joules: the heat that warms 1 g of water from 14.5 to
 * 15.5 °C. Quoted to four figures, as the site does (4.1855 to five). The
 * thermochemical calorie is 4.184 J by definition and is not used here.
 */
export const JOULES_PER_CALORIE_15C = 4.186;

/** A Fahrenheit reading in degrees Celsius. */
export function fahrenheitToCelsius(f: number): number {
  return ((f - 32) * 5) / 9;
}

/** A Celsius reading in degrees Fahrenheit. */
export function celsiusToFahrenheit(c: number): number {
  return (c * 9) / 5 + 32;
}

/** A temperature difference in Fahrenheit degrees, in kelvin. */
export function fahrenheitDegreesToKelvin(df: number): number {
  return (df * 5) / 9;
}

/**
 * A mechanical equivalent given in foot-pounds per pound of water per
 * Fahrenheit degree (Joule's unit), in joules per gram per kelvin, which is
 * joules per calorie.
 */
export function footPoundsToJoulesPerCalorie(footPounds: number): number {
  return (footPounds * FOOT_POUND_J) / (POUND_KG * 1000 * fahrenheitDegreesToKelvin(1));
}

// ── Rumford, 1798 ───────────────────────────────────────────────────────────

/** One thermometer reading of Rumford's Experiment No. 3. */
export interface RumfordReading {
  /** Minutes after the machinery started. */
  minutes: number;
  /** Water temperature, °F, as printed. */
  fahrenheit: number;
}

/** Experiment No. 3 as printed in Phil. Trans. 88 (1798). */
export const RUMFORD_RUN = {
  /** Water and machinery at the start, °F. */
  startF: 60,
  /** "The heat of boiling water at Munich", °F. */
  boilF: 210,
  /** Water in the box, lb avoirdupois. */
  waterLb: 18.77,
  /** The hollow gun-metal cylinder, lb. */
  cylinderLb: 113.13,
  /** Rumford's measured specific heat of gun-metal, water = 1. */
  gunMetalSpecificHeat: 0.11,
  /** The part of the iron bar inside the box, as lb of water (his estimate). */
  ironBarAsWaterLb: 1.21,
  /** Turns of the cylinder a minute. */
  turnsPerMinute: 32,
  /** Minutes until the water boiled. */
  boilMinutes: 150,
  /** His total: ice-cold water that the heat would have brought to the boil (180 °F), lb. */
  iceColdWaterBoiledLb: 26.58,
  /** Force pressing the borer on the cylinder, lb weight. */
  borerForceLb: 10_000,
  readings: [
    { minutes: 0, fahrenheit: 60 },
    { minutes: 60, fahrenheit: 107 },
    { minutes: 90, fahrenheit: 142 },
    { minutes: 120, fahrenheit: 178 },
    { minutes: 140, fahrenheit: 200 },
    { minutes: 150, fahrenheit: 210 },
  ] as readonly RumfordReading[],
} as const;

/** Mass of water in Rumford's box, kg. */
export const RUMFORD_WATER_KG = RUMFORD_RUN.waterLb * POUND_KG;

/**
 * The metal that warmed with the water (cylinder and iron bar), as the mass
 * of water with the same heat capacity, kg.
 */
export const RUMFORD_METAL_AS_WATER_KG =
  (RUMFORD_RUN.cylinderLb * RUMFORD_RUN.gunMetalSpecificHeat + RUMFORD_RUN.ironBarAsWaterLb) * POUND_KG;

/** Heat capacity of water plus the metal of Rumford's apparatus, J/K. */
export function rumfordHeatCapacity(waterKg: number = RUMFORD_WATER_KG): number {
  if (waterKg <= 0) throw new RangeError("water mass must be positive");
  return (waterKg + RUMFORD_METAL_AS_WATER_KG) * C_WATER;
}

/** The heat in Rumford's own total (26.58 lb of water through 180 °F), J. */
export function rumfordPublishedHeat(): number {
  return RUMFORD_RUN.iceColdWaterBoiledLb * POUND_KG * C_WATER * fahrenheitDegreesToKelvin(180);
}

/**
 * The steady power that takes Rumford's water and metal from 60 °F to 210 °F
 * in his 150 minutes, W. About 570 W, three quarters of a horsepower.
 */
export function rumfordMeanPower(): number {
  const rise = fahrenheitDegreesToKelvin(RUMFORD_RUN.boilF - RUMFORD_RUN.startF);
  return (rumfordHeatCapacity() * rise) / (RUMFORD_RUN.boilMinutes * 60);
}

/** State of a body of water heated at steady power. */
export interface FrictionHeatingState {
  /** Water temperature, °C. */
  temperatureC: number;
  /** True once the water has reached its boiling point. */
  boiling: boolean;
  /** Water turned to steam so far, kg. */
  steamKg: number;
  /** Work turned into heat so far, J. */
  heatJ: number;
}

/**
 * Seconds for steady power to bring a heat capacity from `startC` to `boilC`.
 * Infinity with no power.
 */
export function timeToBoil(powerW: number, capacityJK: number, startC: number, boilC: number): number {
  if (powerW < 0 || capacityJK <= 0) throw new RangeError("power must be ≥ 0 and capacity positive");
  if (boilC <= startC) return 0;
  return powerW === 0 ? Infinity : (capacityJK * (boilC - startC)) / powerW;
}

/**
 * Water heated by friction at steady power, with nothing lost to the room:
 * the temperature climbs in a straight line, T = T₀ + P·t/C, until it reaches
 * the boiling point. From then on it stays there and the work boils water
 * away, P·(t − t_boil)/L_v, until none is left.
 *
 * @param seconds time since the start, ≥ 0
 * @param powerW frictional power, W
 * @param capacityJK heat capacity of everything that warms, J/K
 * @param startC starting temperature, °C
 * @param boilC boiling point, °C
 * @param waterKg water available to boil, kg
 */
export function frictionHeating(
  seconds: number,
  powerW: number,
  capacityJK: number,
  startC: number,
  boilC: number,
  waterKg: number,
): FrictionHeatingState {
  if (seconds < 0) throw new RangeError("time must be ≥ 0");
  const heatJ = powerW * seconds;
  const boilAt = timeToBoil(powerW, capacityJK, startC, boilC);
  if (seconds < boilAt) {
    return { temperatureC: startC + heatJ / capacityJK, boiling: false, steamKg: 0, heatJ };
  }
  const steamKg = Math.min(waterKg, (powerW * (seconds - boilAt)) / L_VAPORISATION);
  return { temperatureC: boilC, boiling: true, steamKg, heatJ };
}

// ── Joule, 1850 ─────────────────────────────────────────────────────────────

/** First series (friction of water) as printed in Phil. Trans. 140 (1850). */
export const JOULE_1850 = {
  /** The two leaden weights with their string, grains. */
  weightsGrains: [203_066, 203_086] as const,
  /** Fall of the weights in one descent, inches (about). */
  fallInches: 63,
  /** Descents in one experiment. */
  drops: 20,
  /** Mean total fall in one experiment, inches. */
  totalFallInches: 1260.248,
  /** Speed of the descending weights, inches per second. */
  descentInchesPerSecond: 2.42,
  /** Water in the copper vessel, grains. */
  waterGrains: 93_229.7,
  /** Copper vessel, brass paddle wheel and stopper, as grains of water. */
  vesselAsWaterGrains: 2430.2 + 1810.3,
  /** Mean rise in temperature after all corrections, °F. */
  riseF: 0.563209,
  /** Mean corrected work in one experiment, foot-pounds. */
  workFootPounds: 6067.114,
  /** Result of the series before the correction to vacuum, foot-pounds. */
  equivalentInAirFootPounds: 773.64,
  /** Result of the series, foot-pounds per pound of water per °F. */
  equivalentFootPounds: 772.692,
  /** The smallest temperature difference Joule could read, °F. */
  thermometerStepF: 1 / 200,
  /** Earlier results he lists: 1843 magneto-electric, 1843 narrow tubes, 1845 and 1847 paddle wheels. */
  earlierFootPounds: { magnetoElectric1843: 838, narrowTubes1843: 770, paddleWater: 781.5, paddleSpermOil: 782.1, paddleMercury: 787.6 },
  /** His reading of Rumford's Experiment No. 3 with one horse at 33 000 ft·lb a minute. */
  rumfordFootPounds: 1034,
} as const;

/** Both of Joule's weights together, kg. */
export const JOULE_WEIGHTS_KG = (JOULE_1850.weightsGrains[0] + JOULE_1850.weightsGrains[1]) * GRAIN_KG;
/** One descent of Joule's weights, m. */
export const JOULE_FALL_M = JOULE_1850.fallInches * INCH_M;
/** Water in Joule's vessel, kg. */
export const JOULE_WATER_KG = JOULE_1850.waterGrains * GRAIN_KG;
/** Joule's vessel and paddle wheel as the mass of water with the same heat capacity, kg. */
export const JOULE_VESSEL_AS_WATER_KG = JOULE_1850.vesselAsWaterGrains * GRAIN_KG;
/** The smallest difference Joule's thermometer showed, K. */
export const JOULE_THERMOMETER_STEP_K = fahrenheitDegreesToKelvin(JOULE_1850.thermometerStepF);

/** One paddle-wheel experiment: weights wound up and let fall several times. */
export interface PaddleRun {
  /** Mass of both weights together, kg. */
  weightsKg: number;
  /** Height of one descent, m. */
  fallM: number;
  /** Number of descents so far; a fraction while a descent is under way. */
  drops: number;
  /** Mass of water, kg. */
  waterKg: number;
  /** Vessel and paddle as kg of water. Default: Joule's. */
  vesselAsWaterKg?: number;
}

/** Work done by the weights so far, W = N·m·g·h, J. */
export function paddleWork({ weightsKg, fallM, drops }: PaddleRun): number {
  if (weightsKg < 0 || fallM < 0 || drops < 0) throw new RangeError("mass, fall and drops must be ≥ 0");
  return drops * weightsKg * g_SI * fallM;
}

/** Mass of water with the heat capacity of the water, vessel and paddle, kg. */
export function paddleWaterEquivalent({ waterKg, vesselAsWaterKg = JOULE_VESSEL_AS_WATER_KG }: PaddleRun): number {
  if (waterKg <= 0) throw new RangeError("water mass must be positive");
  return waterKg + vesselAsWaterKg;
}

/** True rise in temperature when all of the work becomes heat, K. */
export function paddleRise(run: PaddleRun): number {
  return paddleWork(run) / (paddleWaterEquivalent(run) * C_WATER);
}

/** What a thermometer that resolves `stepK` shows for a true rise, K. */
export function thermometerReading(riseK: number, stepK: number = JOULE_THERMOMETER_STEP_K): number {
  if (stepK <= 0) throw new RangeError("step must be positive");
  return Math.round(riseK / stepK) * stepK;
}

/** Heat that warms `waterEquivalentKg` of water by `riseK`, in 15 °C calories: one per gram per kelvin. */
export function heatInCalories(waterEquivalentKg: number, riseK: number): number {
  return waterEquivalentKg * 1000 * riseK;
}

/**
 * The mechanical equivalent as the experiment gives it: work in joules over
 * heat in calories, with the heat taken from the thermometer reading. Null
 * while the thermometer has not moved.
 */
export function joulesPerCalorieFromReading(run: PaddleRun, stepK: number = JOULE_THERMOMETER_STEP_K): number | null {
  const reading = thermometerReading(paddleRise(run), stepK);
  if (reading <= 0) return null;
  return paddleWork(run) / heatInCalories(paddleWaterEquivalent(run), reading);
}
