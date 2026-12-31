/**
 * Figures of the dictionary terms vapour-compression-cycle, refrigerant,
 * joule-thomson-effect and dewar-flask (wave 8a, term set 2). React-free.
 *
 * Fluid properties are tables, computed once with CoolProp 8.2 (Bell et al.,
 * Ind. Eng. Chem. Res. 53, 2498, 2014) like those of refrigerants.ts.
 */
import { STEFAN_BOLTZMANN } from "@/lib/physics/constants";
import { R_GAS } from "./ideal-gas";
import { meanFreePath, numberDensity, NITROGEN_DIAMETER } from "./mean-free-path";
import { COMPRESSOR_EFFICIENCY, compressionCycle } from "./refrigerants";

// ---- The cycle on a graph of pressure against enthalpy ------------------------

/** Isobutane where liquid and vapour meet: pressure in bar, enthalpy of each in kJ/kg from the liquid at −40 °C. */
export const ISOBUTANE_DOME: readonly { bar: number; liquid: number; vapour: number }[] = [
  [0.221, -10.4, 382.4], [0.287, 0, 388.8], [0.466, 21.2, 401.9], [0.725, 42.8, 415.1], [1.085, 64.9, 428.4],
  [1.57, 87.5, 441.8], [2.206, 110.6, 455.3], [3.022, 134.4, 468.7], [4.047, 158.7, 482.1], [5.312, 183.8, 495.3],
  [6.849, 209.5, 508.3], [8.692, 236.1, 521], [10.875, 263.7, 533.3], [13.438, 292.2, 544.8], [16.42, 322, 555.3],
  [19.865, 353.4, 564.4], [23.826, 386.9, 571.2], [26.019, 404.8, 573.3], [28.366, 423.7, 573.9], [30.88, 444.5, 572.3],
  [32.475, 458.4, 569.4], [33.578, 468.7, 565.9], [34.715, 480.8, 560.1], [35.298, 488.2, 555.4], [35.891, 498.3, 547.1],
  [36.29, 521.4, 521.4],
].map(([bar, liquid, vapour]) => ({ bar, liquid, vapour }));

export interface EnthalpyCorners {
  low: number;
  high: number;
  /** Enthalpy at the four numbered points, kJ/kg; h3 = h4. */
  h1: number;
  h2: number;
  h3: number;
  heatIn: number;
  work: number;
  heatOut: number;
  cop: number;
  flash: number;
}

/** The lap of refrigerants.ts for isobutane, with a compressor of any quality (1 = no loss). */
export function enthalpyCorners(evaporatingC: number, condensingC: number, quality: number): EnthalpyCorners {
  const c = compressionCycle("isobutane", evaporatingC, condensingC);
  const work = (c.work * COMPRESSOR_EFFICIENCY) / quality;
  const h1 = saturatedVapourAt(c.lowPressure);
  const h3 = h1 - c.heatIn;
  return {
    low: c.lowPressure,
    high: c.highPressure,
    h1,
    h2: h1 + work,
    h3,
    heatIn: c.heatIn,
    work,
    heatOut: c.heatIn + work,
    cop: c.heatIn / work,
    flash: c.flash,
  };
}

/** Enthalpy of isobutane vapour at the edge of the dome, kJ/kg, between two entries by ln P. */
export function saturatedVapourAt(bar: number): number {
  const i = Math.max(1, ISOBUTANE_DOME.findIndex((d) => d.bar >= bar));
  const [a, b] = [ISOBUTANE_DOME[i - 1], ISOBUTANE_DOME[i]];
  return a.vapour + ((b.vapour - a.vapour) * Math.log(bar / a.bar)) / Math.log(b.bar / a.bar);
}

// ---- Boiling point and pressure of six refrigerants ----------------------------

export type WorkingFluid = "carbonDioxide" | "ammonia" | "propane" | "r134a" | "isobutane" | "water";
export const WORKING_FLUIDS: readonly WorkingFluid[] = ["carbonDioxide", "ammonia", "propane", "r134a", "isobutane", "water"];

export interface FluidCurve {
  /** First temperature of the lists, °C; the next entries follow in steps of 5. */
  from: number;
  /** Critical point: °C and bar. */
  critical: number;
  criticalPressure: number;
  /** Boiling point at one atmosphere, °C; null where the solid turns straight into gas. */
  boils: number | null;
  /** Pressure at which it boils, bar. */
  pressure: readonly number[];
  /** Litres of vapour that have taken in 1 kJ by boiling. */
  vapour: readonly number[];
}

export const FLUID_CURVES: Readonly<Record<WorkingFluid, FluidCurve>> = {
  carbonDioxide: { from: -50, critical: 31.0, criticalPressure: 73.8, boils: null,
    pressure: [6.823, 8.318, 10.04, 12.02, 14.28, 16.83, 19.7, 22.91, 26.49, 30.46, 34.85, 39.69, 45.02, 50.87, 57.29, 64.34, 72.14],
    vapour: [0.164, 0.139, 0.119, 0.102, 0.0888, 0.0777, 0.0685, 0.0608, 0.0543, 0.0489, 0.0444, 0.0406, 0.0375, 0.0352, 0.0339, 0.0344, 0.0478] },
  ammonia: { from: -50, critical: 132.4, criticalPressure: 113.6, boils: -33.3,
    pressure: [0.4078, 0.5443, 0.7163, 0.9304, 1.194, 1.514, 1.9, 2.361, 2.906, 3.547, 4.292, 5.156, 6.148, 7.282, 8.57, 10.03, 11.67, 13.5, 15.545, 17.82, 20.33, 23.1, 26.14, 29.48, 33.12, 37.1, 41.41, 46.1, 51.16, 56.64, 62.55],
    vapour: [1.86, 1.43, 1.12, 0.885, 0.709, 0.574, 0.469, 0.387, 0.323, 0.271, 0.229, 0.195, 0.168, 0.145, 0.126, 0.11, 0.0966, 0.0853, 0.0756, 0.0674, 0.0603, 0.0542, 0.0489, 0.0443, 0.0403, 0.0368, 0.0338, 0.0311, 0.0287, 0.0267, 0.0249] },
  propane: { from: -50, critical: 96.7, criticalPressure: 42.5, boils: -42.1,
    pressure: [0.7057, 0.8905, 1.111, 1.372, 1.678, 2.034, 2.445, 2.916, 3.453, 4.06, 4.745, 5.511, 6.366, 7.315, 8.365, 9.521, 10.79, 12.18, 13.69, 15.34, 17.13, 19.07, 21.17, 23.43, 25.87, 28.49, 31.32, 34.36, 37.64, 41.19],
    vapour: [1.34, 1.09, 0.897, 0.747, 0.627, 0.531, 0.453, 0.39, 0.337, 0.294, 0.258, 0.227, 0.201, 0.179, 0.161, 0.144, 0.131, 0.118, 0.108, 0.0988, 0.0909, 0.0839, 0.0779, 0.0728, 0.0684, 0.0649, 0.0624, 0.0614, 0.0633, 0.0805] },
  r134a: { from: -50, critical: 101.1, criticalPressure: 40.6, boils: -26.1,
    pressure: [0.2945, 0.3912, 0.5121, 0.6614, 0.8438, 1.064, 1.327, 1.639, 2.006, 2.433, 2.928, 3.497, 4.146, 4.884, 5.717, 6.654, 7.702, 8.87, 10.17, 11.6, 13.18, 14.92, 16.82, 18.9, 21.17, 23.64, 26.33, 29.26, 32.44, 35.91, 39.72],
    vapour: [2.61, 2.03, 1.6, 1.28, 1.03, 0.84, 0.692, 0.576, 0.484, 0.409, 0.349, 0.3, 0.259, 0.226, 0.197, 0.174, 0.154, 0.137, 0.122, 0.11, 0.0994, 0.0902, 0.0823, 0.0754, 0.0696, 0.0646, 0.0606, 0.0576, 0.0559, 0.0572, 0.078] },
  isobutane: { from: -50, critical: 134.7, criticalPressure: 36.3, boils: -11.7,
    pressure: [0.168, 0.2211, 0.287, 0.368, 0.4662, 0.5843, 0.7248, 0.8905, 1.085, 1.31, 1.57, 1.867, 2.206, 2.59, 3.022, 3.507, 4.047, 4.648, 5.312, 6.044, 6.849, 7.73, 8.692, 9.739, 10.88, 12.11, 13.44, 14.87, 16.42, 18.08, 19.87],
    vapour: [4.74, 3.71, 2.94, 2.36, 1.91, 1.57, 1.3, 1.08, 0.913, 0.775, 0.663, 0.571, 0.495, 0.431, 0.378, 0.333, 0.295, 0.263, 0.235, 0.211, 0.19, 0.172, 0.157, 0.143, 0.131, 0.12, 0.111, 0.103, 0.0954, 0.0891, 0.0836] },
  water: { from: 0, critical: 373.9, criticalPressure: 220.6, boils: 100.0,
    pressure: [0.006117, 0.008726, 0.01228, 0.01706, 0.02339, 0.0317, 0.04247, 0.05629, 0.07385, 0.09595, 0.1235, 0.1576, 0.1995, 0.2504, 0.312, 0.386, 0.4741, 0.5787, 0.7018, 0.8461, 1.014],
    vapour: [82.4, 59.1, 42.9, 31.6, 23.5, 17.7, 13.5, 10.4, 8.11, 6.37, 5.05, 4.04, 3.25, 2.64, 2.16, 1.78, 1.48, 1.23, 1.03, 0.873, 0.741] },
};

export const CURVE_STEP = 5;

export interface FluidState {
  /** Boiling pressure, bar, and litres of vapour per kJ. */
  pressure: number;
  vapour: number;
}

/** State of the boiling fluid at a tabulated temperature: "solid" below the list, "gas" above the critical point. */
export function boilingAt(fluid: WorkingFluid, celsius: number): FluidState | "solid" | "gas" {
  const c = FLUID_CURVES[fluid];
  const i = Math.round((celsius - c.from) / CURVE_STEP);
  // Water at 0 °C is at its triple point: colder than that nothing is left to boil.
  if (i < 0 || (fluid === "water" && celsius <= 0)) return "solid";
  if (i >= c.pressure.length) return "gas";
  return { pressure: c.pressure[i], vapour: c.vapour[i] };
}

/** Points of a curve for drawing, °C and bar, up to the critical point. */
export function curvePoints(fluid: WorkingFluid, to: number): { c: number; bar: number }[] {
  const f = FLUID_CURVES[fluid];
  const points = f.pressure.map((bar, i) => ({ c: f.from + i * CURVE_STEP, bar }));
  if (f.critical <= to) points.push({ c: f.critical, bar: f.criticalPressure });
  return points;
}

// ---- A refrigerant that leaks --------------------------------------------------

export type LeakFluid = "r12" | "r134a" | "r32" | "propane";
export const LEAK_FLUIDS: readonly LeakFluid[] = ["r12", "r134a", "r32", "propane"];

/** Lifetime in the air, years, and warming over 100 years against the same mass of CO₂. IPCC AR6, table 7.SM.7. */
export const LEAKS: Readonly<Record<LeakFluid, { lifetime: number; gwp: number }>> = {
  r12: { lifetime: 102, gwp: 12500 },
  r134a: { lifetime: 14, gwp: 1530 },
  r32: { lifetime: 5.4, gwp: 771 },
  propane: { lifetime: 0.036, gwp: 0.02 },
};

/** Share of a leak still in the air after some years, e^(−t/τ). */
export const leftInAir = (fluid: LeakFluid, years: number): number => Math.exp(-years / LEAKS[fluid].lifetime);

/** Mass of CO₂ that warms as much over a century, in the unit of `mass`. */
export const carbonDioxideEquivalent = (fluid: LeakFluid, mass: number): number => mass * LEAKS[fluid].gwp;

// ---- The porous plug -------------------------------------------------------------

export type PlugGas = "nitrogen" | "carbonDioxide" | "hydrogen" | "helium";
export const PLUG_GASES: readonly PlugGas[] = ["nitrogen", "carbonDioxide", "hydrogen", "helium"];
/** Before the plug: 300 K. Behind it: 1 bar. */
export const PLUG_START = 300;
export const PLUG_PRESSURES = [5, 10, 15, 20, 25, 30, 35, 40] as const;

/** Per entry pressure: temperature behind the plug (K), P₁V₁ and P₂V₂ of one mole (J). */
const PLUG_TABLE: Readonly<Record<PlugGas, readonly (readonly [number, number, number])[]>> = {
  nitrogen: [[299.16, 2492, 2487], [298.11, 2490, 2478], [297.07, 2489, 2470], [296.05, 2487, 2461], [295.04, 2486, 2453], [294.04, 2486, 2444], [293.05, 2485, 2436], [292.07, 2485, 2428]],
  carbonDioxide: [[295.61, 2433, 2445], [289.86, 2369, 2397], [283.79, 2302, 2346], [277.34, 2233, 2291], [270.45, 2160, 2233], [263.03, 2083, 2170], [254.96, 2002, 2102], [246.08, 1914, 2027]],
  hydrogen: [[300.12, 2502, 2497], [300.27, 2509, 2498], [300.43, 2516, 2499], [300.58, 2524, 2501], [300.74, 2531, 2502], [300.9, 2538, 2503], [301.06, 2546, 2505], [301.22, 2553, 2506]],
  helium: [[300.25, 2500, 2498], [300.57, 2506, 2500], [300.88, 2512, 2503], [301.19, 2518, 2505], [301.51, 2524, 2508], [301.82, 2530, 2511], [302.13, 2536, 2513], [302.45, 2541, 2516]],
};

export interface PlugRun {
  /** Temperature behind the plug and its change, K. */
  out: number;
  change: number;
  /** Per mole, J: work done on the gas, work done by it, and what stays with it. */
  pushedIn: number;
  pushedOut: number;
  energyChange: number;
}

/** One mole of real gas pressed through the plug from `bar` to 1 bar. */
export function plugRun(gas: PlugGas, bar: number): PlugRun {
  const i = PLUG_PRESSURES.findIndex((p) => p === bar);
  if (i < 0) throw new RangeError("pressure is not in the table");
  const [out, pushedIn, pushedOut] = PLUG_TABLE[gas][i];
  return { out, change: out - PLUG_START, pushedIn, pushedOut, energyChange: pushedIn - pushedOut };
}

// ---- Heat leaking into a flask -----------------------------------------------------

export type FlaskWall = "single" | "air" | "vacuum" | "silvered";
export const FLASK_WALLS: readonly FlaskWall[] = ["single", "air", "vacuum", "silvered"];
export type FlaskContents = "nitrogen" | "helium";
export type FlaskBath = "room" | "nitrogen";

/** One litre: boiling point at 1 atm (K) and heat to boil it all away (J). CoolProp. */
export const FLASK_LIQUIDS: Readonly<Record<FlaskContents, { boils: number; heatPerLitre: number }>> = {
  nitrogen: { boils: 77.36, heatPerLitre: 160_550 },
  helium: { boils: 4.22, heatPerLitre: 2_564 },
};
export const BATH_KELVIN: Readonly<Record<FlaskBath, number>> = { room: 300, nitrogen: 77.36 };

/** A one-litre glass flask, SI units. The neck is one glass wall between the cold and the warm end. */
export const FLASK = {
  area: 0.05,
  gap: 0.005,
  glassEmissivity: 0.9,
  silverEmissivity: 0.02,
  /** Moving room air against a cold wall, W/(m²·K). */
  airTransfer: 10,
  neck: { conductivity: 0.9, area: Math.PI * 0.03 * 0.0015, length: 0.1 },
} as const;

/** Conductivity of air at ordinary pressure, W/(m·K): 0.0259 at 300 K, close to proportional to T. */
const AIR_K300 = 0.0259;
const AIR_POWER = 0.96;

/** Mean conductivity of still air between two temperatures. */
export function meanAirConductivity(cold: number, warm: number): number {
  if (warm - cold < 1e-9) return AIR_K300 * (warm / 300) ** AIR_POWER;
  const n = AIR_POWER + 1;
  return ((AIR_K300 / 300 ** AIR_POWER) * (warm ** n - cold ** n)) / (n * (warm - cold));
}

/** Radiation between two close walls of the same emissivity, W/m². */
export function wallRadiation(warm: number, cold: number, emissivity: number): number {
  return (STEFAN_BOLTZMANN * (warm ** 4 - cold ** 4)) / (2 / emissivity - 1);
}

export interface FlaskLeak {
  /** W */
  gas: number;
  radiation: number;
  neck: number;
  total: number;
  /** Time until one litre has boiled away, s. */
  seconds: number;
}

/** Heat entering a full one-litre flask, by the way it takes. */
export function flaskLeak(wall: FlaskWall, contents: FlaskContents, bath: FlaskBath): FlaskLeak {
  const { boils, heatPerLitre } = FLASK_LIQUIDS[contents];
  const warm = BATH_KELVIN[bath];
  const dT = warm - boils;
  const gas =
    wall === "single"
      ? FLASK.area * FLASK.airTransfer * dT
      : wall === "air"
        ? (FLASK.area * meanAirConductivity(boils, warm) * dT) / FLASK.gap
        : 0;
  const radiation =
    FLASK.area *
    (wall === "single"
      ? FLASK.glassEmissivity * STEFAN_BOLTZMANN * (warm ** 4 - boils ** 4)
      : wallRadiation(warm, boils, wall === "silvered" ? FLASK.silverEmissivity : FLASK.glassEmissivity));
  const neck = (FLASK.neck.conductivity * FLASK.neck.area * dT) / FLASK.neck.length;
  const total = gas + radiation + neck;
  return { gas, radiation, neck, total, seconds: total > 0 ? heatPerLitre / total : Infinity };
}

// ---- How empty the gap has to be ------------------------------------------------------

/** The two walls of the figure, K, and molar mass and γ of the air left between them. */
export const GAP = { warm: 300, cold: 77.36, molarMass: 0.028965, gamma: 1.4 } as const;

/** Heat a very thin gas carries between two walls, W/m²: proportional to the pressure, whatever the gap. */
export function thinGasFlux(pascal: number): number {
  const { warm, cold, molarMass, gamma } = GAP;
  const perPascal = ((gamma + 1) / (gamma - 1)) * Math.sqrt(R_GAS / (8 * Math.PI * molarMass * warm));
  return perPascal * pascal * (warm - cold);
}

/** Heat still air at ordinary pressure conducts across the gap, W/m²: whatever the pressure. */
export function denseGasFlux(gap: number): number {
  return (meanAirConductivity(GAP.cold, GAP.warm) * (GAP.warm - GAP.cold)) / gap;
}

/** Both limits joined (Sherman's rule): 1/q = 1/q_thin + 1/q_dense. */
export function residualGasFlux(pascal: number, gap: number): number {
  return 1 / (1 / thinGasFlux(pascal) + 1 / denseGasFlux(gap));
}

export const gapRadiation = (silvered: boolean): number =>
  wallRadiation(GAP.warm, GAP.cold, silvered ? FLASK.silverEmissivity : FLASK.glassEmissivity);

/** Mean free path of the air in the gap at its mean temperature, m. */
export const gapFreePath = (pascal: number): number =>
  meanFreePath(NITROGEN_DIAMETER, numberDensity(pascal, (GAP.warm + GAP.cold) / 2));

