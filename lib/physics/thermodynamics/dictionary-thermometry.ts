/**
 * Maths for the three figures that only the dictionary articles on
 * thermometry use (thermometer, kelvin-scale, thermal-equilibrium,
 * zeroth-law-of-thermodynamics).
 *
 *   1. A constant-volume gas thermometer filled with a real gas: what it
 *      reads at the boiling point of water, and how the reading of every gas
 *      tends to the same number as the filling is made thinner.
 *   2. Three electrical thermometers (platinum resistance, type K
 *      thermocouple, NTC thermistor), each marked at the ice point and the
 *      steam point and divided into 100 equal steps of its own property.
 *   3. A thermometer C carried from body A to body B, and the wall between A
 *      and B then removed: the zeroth law as a prediction.
 *
 * SI units unless a name says otherwise. No React.
 */

import { R_GAS } from "./ideal-gas";
import { contactPairAt } from "./temperature";

// ── 1. The gas thermometer and its limit ───────────────────────────────────

/** Triple point of water, K. Exact by definition from 1954 to 2019. */
export const TRIPLE_POINT_WATER_K = 273.16;

/**
 * Boiling point of water at one standard atmosphere on the thermodynamic
 * scale, K (99.9839 °C). It is a measured value, not a defined one.
 */
export const STEAM_POINT_K = 373.1339;

export type ThermometerGasKey = "helium" | "hydrogen" | "nitrogen" | "oxygen";

export interface ThermometerGas {
  key: ThermometerGasKey;
  /** Second virial coefficient at the triple point of water, m³/mol. */
  bTriple: number;
  /** Second virial coefficient at the steam point, m³/mol. */
  bSteam: number;
}

/**
 * Second virial coefficients B(T), from the densities the NIST Chemistry
 * WebBook gives for each gas at 273.16 K and 373.124 K between 0.05 and
 * 0.2 MPa: B = (Z − 1)/ρ with Z = P/(ρRT), rounded to 0.1 cm³/mol.
 */
export const THERMOMETER_GASES: Readonly<Record<ThermometerGasKey, ThermometerGas>> = {
  helium: { key: "helium", bTriple: 11.9e-6, bSteam: 11.5e-6 },
  hydrogen: { key: "hydrogen", bTriple: 14.0e-6, bSteam: 15.6e-6 },
  nitrogen: { key: "nitrogen", bTriple: -10.1e-6, bSteam: 6.5e-6 },
  oxygen: { key: "oxygen", bTriple: -22.0e-6, bSteam: -4.0e-6 },
};

/** Pressure of a slightly imperfect gas, P = ρRT(1 + Bρ), with ρ in mol/m³. */
export function virialPressure(density: number, kelvin: number, b: number): number {
  return density * R_GAS * kelvin * (1 + b * density);
}

/** The molar density, mol/m³, at which that gas has pressure `pressure` at `kelvin`. */
export function virialDensity(pressure: number, kelvin: number, b: number): number {
  if (pressure < 0 || kelvin <= 0) throw new RangeError("pressure must be non-negative and temperature positive");
  const ideal = pressure / (R_GAS * kelvin);
  if (b === 0 || ideal === 0) return ideal;
  // ρ(1 + Bρ) = ideal, the root that tends to `ideal` as B → 0.
  return (2 * ideal) / (1 + Math.sqrt(1 + 4 * b * ideal));
}

export interface GasThermometerReading {
  /** Molar density of the gas in the bulb, mol/m³. It does not change: the bulb is closed and rigid. */
  density: number;
  /** Pressure in the bulb at the steam point, Pa. */
  steamPressure: number;
  /** steamPressure / fillPressure. */
  ratio: number;
  /** The temperature the instrument assigns to boiling water, 273.16 K × ratio. */
  reading: number;
  /** reading − STEAM_POINT_K, K. */
  error: number;
}

/**
 * What a constant-volume gas thermometer reads in boiling water when its bulb
 * holds `gas` at pressure `fillPressure` (Pa) at the triple point of water.
 * The instrument's rule is T = 273.16 K × P / P_triple, which is exact for an
 * ideal gas; the second virial coefficient makes a real gas miss by an amount
 * proportional to the filling pressure.
 */
export function gasThermometerReading(gas: ThermometerGasKey, fillPressure: number): GasThermometerReading {
  if (fillPressure <= 0) throw new RangeError("filling pressure must be positive");
  const { bTriple, bSteam } = THERMOMETER_GASES[gas];
  const density = virialDensity(fillPressure, TRIPLE_POINT_WATER_K, bTriple);
  const steamPressure = virialPressure(density, STEAM_POINT_K, bSteam);
  const ratio = steamPressure / fillPressure;
  const reading = TRIPLE_POINT_WATER_K * ratio;
  return { density, steamPressure, ratio, reading, error: reading - STEAM_POINT_K };
}

// ── 2. Thermometers that divide their own property into equal steps ───────

/** Callendar–Van Dusen coefficients of standard platinum (IEC 60751), for 0 °C to 850 °C. */
export const PLATINUM_A = 3.9083e-3;
export const PLATINUM_B = -5.775e-7;

/** Resistance of a platinum thermometer, Ω, with `r0` ohms at 0 °C (100 for a Pt100). */
export function platinumResistance(celsius: number, r0 = 100): number {
  if (celsius < 0 || celsius > 850) throw new RangeError("this form holds from 0 °C to 850 °C");
  return r0 * (1 + PLATINUM_A * celsius + PLATINUM_B * celsius * celsius);
}

/** NIST ITS-90 reference function of the type K thermocouple, 0 °C to 1372 °C. */
const TYPE_K = [
  -0.17600413686e-1,
  0.38921204975e-1,
  0.18558770032e-4,
  -0.9945759287e-7,
  0.31840945719e-9,
  -0.56072844889e-12,
  0.56075059059e-15,
  -0.32020720003e-18,
  0.97151147152e-22,
  -0.12104721275e-25,
] as const;
const TYPE_K_A0 = 0.1185976;
const TYPE_K_A1 = -0.1183432e-3;
const TYPE_K_A2 = 0.1269686e3;

/** Voltage of a type K (chromel–alumel) thermocouple with its other junction at 0 °C, mV. */
export function typeKVoltage(celsius: number): number {
  if (celsius < 0 || celsius > 1372) throw new RangeError("this form holds from 0 °C to 1372 °C");
  let sum = 0;
  for (let i = TYPE_K.length - 1; i >= 0; i--) sum = sum * celsius + TYPE_K[i];
  return sum + TYPE_K_A0 * Math.exp(TYPE_K_A1 * (celsius - TYPE_K_A2) ** 2);
}

/** A common bead thermistor: 10 kΩ at 25 °C, B = 3950 K. Example values, not a standard. */
export const THERMISTOR_R25 = 10_000;
export const THERMISTOR_B = 3950;

/** Resistance of an NTC thermistor by the B-parameter equation, Ω. */
export function thermistorResistance(celsius: number, r25 = THERMISTOR_R25, b = THERMISTOR_B): number {
  const kelvin = celsius + 273.15;
  if (kelvin <= 0) throw new RangeError("temperature must be above absolute zero");
  return r25 * Math.exp(b * (1 / kelvin - 1 / 298.15));
}

export type SensorKey = "platinum" | "thermocouple" | "thermistor";

/** The property each sensor shows, in its usual unit: Ω, mV, kΩ. */
export function sensorProperty(sensor: SensorKey, celsius: number): number {
  if (sensor === "platinum") return platinumResistance(celsius);
  if (sensor === "thermocouple") return typeKVoltage(celsius);
  return thermistorResistance(celsius) / 1000;
}

/**
 * The number a thermometer shows when its scale was made the old way: mark
 * the property at the ice point 0 and at the steam point 100, and divide the
 * change between them into 100 equal steps.
 */
export function twoPointReading(value: number, atIce: number, atSteam: number): number {
  if (atIce === atSteam) throw new RangeError("the property must differ between the fixed points");
  return (100 * (value - atIce)) / (atSteam - atIce);
}

/** That reading for one of the three sensors at a true temperature of `celsius` (0 to 100). */
export function sensorOwnScale(sensor: SensorKey, celsius: number): number {
  return twoPointReading(sensorProperty(sensor, celsius), sensorProperty(sensor, 0), sensorProperty(sensor, 100));
}

// ── 3. The zeroth law as a prediction ──────────────────────────────────────

export interface ZerothLawSetup {
  /** Starting temperatures of bodies A and B, and of the thermometer C (one scale throughout). */
  startA: number;
  startB: number;
  startC: number;
  /** Heat capacity of A and of B, J/K. */
  capacityBody: number;
  /** Heat capacity of the thermometer, J/K. */
  capacityThermometer: number;
  /** Conductance between the thermometer and the body it touches, W/K. */
  probeContact: number;
  /** Conductance between A and B once the wall is out, W/K. */
  wallContact: number;
  /** How long the thermometer stays on each body, s. */
  probeTime: number;
}

/** The run drawn in the figure: two copper-sized bodies and a thermometer that starts at 20 °C. */
export const ZEROTH_LAW_DEFAULTS = {
  startC: 20,
  capacityBody: 400,
  probeContact: 4,
  wallContact: 8,
  probeTime: 100,
} as const;

export interface ZerothLawState {
  /** 1: C touches A. 2: C touches B. 3: the wall is out and A touches B. */
  phase: 1 | 2 | 3;
  tA: number;
  tB: number;
  tC: number;
  /** Heat flowing from A to B, W. Zero while the wall is in. */
  flowAB: number;
}

const pairEnd = (cX: number, cY: number, x: number, y: number, contact: number, t: number) =>
  contactPairAt({ capacityA: cX, capacityB: cY, startA: x, startB: y, contact, leak: 0, room: 0 }, t);

/**
 * Temperatures a time `t` after the thermometer is put on A. For `probeTime`
 * seconds C exchanges heat with A alone, then for as long with B alone, and
 * from then on A and B exchange heat with each other. Nothing leaks, so
 * every stage is the exact two-body solution (`contactPairAt`).
 */
export function zerothLawAt(setup: ZerothLawSetup, t: number): ZerothLawState {
  if (t < 0) throw new RangeError("time must be non-negative");
  const { capacityBody: c, capacityThermometer: cT, probeContact: g, wallContact: G, probeTime: tp } = setup;
  const one = pairEnd(c, cT, setup.startA, setup.startC, g, Math.min(t, tp));
  if (t <= tp) return { phase: 1, tA: one.tA, tB: setup.startB, tC: one.tB, flowAB: 0 };
  const two = pairEnd(cT, c, one.tB, setup.startB, g, Math.min(t - tp, tp));
  if (t <= 2 * tp) return { phase: 2, tA: one.tA, tB: two.tB, tC: two.tA, flowAB: 0 };
  const three = pairEnd(c, c, one.tA, two.tB, G, t - 2 * tp);
  return { phase: 3, tA: three.tA, tB: three.tB, tC: two.tA, flowAB: three.flowAB };
}

export interface ZerothLawReadings {
  /** What the thermometer shows at the end of its stay on A, and on B. */
  onA: number;
  onB: number;
  /** Heat flow from A to B at the moment the wall comes out, W. */
  firstFlow: number;
}

/** The two readings and the flow they predict. */
export function zerothLawReadings(setup: ZerothLawSetup): ZerothLawReadings {
  const endA = zerothLawAt(setup, setup.probeTime);
  const endB = zerothLawAt(setup, 2 * setup.probeTime);
  return { onA: endA.tC, onB: endB.tC, firstFlow: setup.wallContact * (endB.tA - endB.tB) };
}
