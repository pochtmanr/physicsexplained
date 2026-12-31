/**
 * FIG.28b — the vapour-compression cycle with real refrigerants.
 *
 * Tables, not formulas: saturation pressures and enthalpies were computed once
 * with CoolProp 8.2 (Bell et al., Ind. Eng. Chem. Res. 53, 2498, 2014), which
 * evaluates the published reference equations of state. Enthalpies in kJ/kg,
 * counted from the liquid at −40 °C. Pressures in bar.
 *
 * The cycle: dry saturated vapour leaves the evaporator, the compressor takes
 * 1/0.7 of the work of a loss-free (isentropic) one, saturated liquid leaves
 * the condenser, and the throttle keeps the enthalpy. React-free.
 */

export const EVAPORATING_C = [-40, -35, -30, -25, -20] as const;
export const CONDENSING_C = [30, 35, 40, 45, 50, 55] as const;
/** Share of the compressor's work that an ideal compressor would have needed. */
export const COMPRESSOR_EFFICIENCY = 0.7;
/** The fridge of the whole page: −18 °C in the box, 25 °C in the kitchen. */
export const BOX_K = 255;
export const KITCHEN_K = 298;

export type RefrigerantKey = "ammonia" | "r12" | "r134a" | "isobutane" | "propane";
export const REFRIGERANTS: readonly RefrigerantKey[] = ["ammonia", "r12", "r134a", "isobutane", "propane"];

interface RefrigerantTable {
  lowPressure: readonly number[];
  highPressure: readonly number[];
  coldLiquid: readonly number[];
  coldVapour: readonly number[];
  warmLiquid: readonly number[];
  /** Isentropic work, rows by evaporating and columns by condensing temperature. */
  idealWork: readonly (readonly number[])[];
  /** Temperature after the real compressor, °C, same layout. */
  discharge: readonly (readonly number[])[];
}

const TABLES: Readonly<Record<RefrigerantKey, RefrigerantTable>> = {
  ammonia: {
    lowPressure: [0.7163, 0.9304, 1.1938, 1.5142, 1.9003],
    highPressure: [11.665, 13.5, 15.545, 17.817, 20.33, 23.1],
    coldLiquid: [0, 22.27, 44.63, 67.09, 89.66],
    coldVapour: [1389.19, 1396.91, 1404.38, 1411.56, 1418.46],
    warmLiquid: [322.63, 346.94, 371.5, 396.35, 421.52, 447.03],
    idealWork: [
      [435.75, 466.67, 497.43, 528.01, 558.39, 588.57],
      [388.38, 418.05, 447.57, 476.93, 506.11, 535.1],
      [344.59, 373.1, 401.48, 429.7, 457.76, 485.65],
      [304.01, 331.44, 358.74, 385.91, 412.92, 439.78],
      [266.31, 292.73, 319.03, 345.21, 371.25, 397.14],
    ],
    discharge: [
      [241, 259, 276.8, 294.2, 311.3, 328.2],
      [217.4, 235.1, 252.5, 269.5, 286.3, 302.9],
      [195.5, 212.8, 229.9, 246.6, 263.1, 279.3],
      [175.2, 192.1, 208.8, 225.3, 241.5, 257.4],
      [156.2, 172.9, 189.3, 205.4, 221.3, 236.9],
    ],
  },
  r12: {
    lowPressure: [0.6409, 0.8059, 1.0026, 1.2349, 1.507],
    highPressure: [7.437, 8.462, 9.588, 10.821, 12.166, 13.63],
    coldLiquid: [0, 4.39, 8.81, 13.27, 17.76],
    coldVapour: [170.32, 172.71, 175.08, 177.45, 179.8],
    warmLiquid: [65.19, 70.24, 75.36, 80.57, 85.86, 91.24],
    idealWork: [
      [43.3, 45.8, 48.23, 50.59, 52.88, 55.1],
      [39.26, 41.73, 44.14, 46.47, 48.73, 50.93],
      [35.42, 37.87, 40.24, 42.55, 44.79, 46.96],
      [31.75, 34.18, 36.53, 38.82, 41.03, 43.18],
      [28.25, 30.65, 32.99, 35.25, 37.45, 39.57],
    ],
    discharge: [
      [73.9, 80.5, 86.9, 93.3, 99.5, 105.7],
      [69, 75.6, 82.1, 88.5, 94.7, 100.9],
      [64.5, 71.2, 77.7, 84.1, 90.3, 96.5],
      [60.4, 67, 73.6, 80, 86.3, 92.5],
      [56.6, 63.2, 69.8, 76.2, 82.5, 88.8],
    ],
  },
  r134a: {
    lowPressure: [0.5121, 0.6614, 0.8438, 1.064, 1.3273],
    highPressure: [7.702, 8.87, 10.166, 11.599, 13.179, 14.915],
    coldLiquid: [0, 6.3, 12.65, 19.04, 25.49],
    coldVapour: [225.86, 229.02, 232.17, 235.31, 238.41],
    warmLiquid: [93.58, 100.86, 108.27, 115.8, 123.48, 131.32],
    idealWork: [
      [56.29, 59.46, 62.52, 65.47, 68.33, 71.09],
      [50.97, 54.1, 57.12, 60.04, 62.86, 65.58],
      [45.91, 49.01, 52, 54.89, 57.67, 60.36],
      [41.09, 44.16, 47.12, 49.98, 52.74, 55.41],
      [36.5, 39.54, 42.48, 45.32, 48.05, 50.69],
    ],
    discharge: [
      [69, 75.1, 81.1, 87, 92.7, 98.4],
      [64.5, 70.7, 76.7, 82.7, 88.5, 94.2],
      [60.5, 66.7, 72.7, 78.7, 84.5, 90.3],
      [56.7, 63, 69.1, 75.1, 80.9, 86.7],
      [53.3, 59.6, 65.7, 71.7, 77.7, 83.5],
    ],
  },
  isobutane: {
    lowPressure: [0.287, 0.368, 0.4662, 0.5843, 0.7248],
    highPressure: [4.047, 4.648, 5.312, 6.044, 6.849, 7.73],
    coldLiquid: [0, 10.53, 21.17, 31.92, 42.79],
    coldVapour: [388.84, 395.34, 401.89, 408.47, 415.1],
    warmLiquid: [158.73, 171.16, 183.77, 196.56, 209.55, 222.74],
    idealWork: [
      [96.36, 101.75, 106.96, 111.98, 116.81, 121.46],
      [87.64, 93, 98.17, 103.15, 107.95, 112.57],
      [79.3, 84.63, 89.77, 94.72, 99.49, 104.08],
      [71.31, 76.61, 81.73, 86.66, 91.41, 95.97],
      [63.63, 68.92, 74.02, 78.93, 83.66, 88.21],
    ],
    discharge: [
      [53.8, 58.9, 63.8, 68.7, 73.4, 78],
      [50.7, 55.8, 60.8, 65.6, 70.4, 75],
      [47.8, 53, 58, 62.9, 67.7, 72.3],
      [45.3, 50.4, 55.5, 60.4, 65.2, 69.9],
      [42.9, 48.2, 53.2, 58.2, 63, 67.8],
    ],
  },
  propane: {
    lowPressure: [1.1112, 1.3723, 1.6783, 2.0343, 2.4452],
    highPressure: [10.79, 12.179, 13.694, 15.343, 17.133, 19.072],
    coldLiquid: [0, 11.36, 22.85, 34.47, 46.24],
    coldVapour: [423.36, 429.32, 435.26, 441.16, 447.01],
    warmLiquid: [173.71, 187.72, 202.02, 216.67, 231.68, 247.11],
    idealWork: [
      [106.9, 112.99, 118.88, 124.58, 130.1, 135.43],
      [96.9, 102.91, 108.74, 114.37, 119.82, 125.09],
      [87.37, 93.33, 99.09, 104.67, 110.05, 115.26],
      [78.28, 84.18, 89.89, 95.42, 100.75, 105.9],
      [69.6, 75.45, 81.11, 86.59, 91.87, 96.98],
    ],
    discharge: [
      [66.9, 72.9, 78.8, 84.5, 90.1, 95.7],
      [62.8, 68.9, 74.8, 80.6, 86.2, 91.8],
      [59.1, 65.2, 71.1, 77, 82.7, 88.3],
      [55.6, 61.7, 67.7, 73.6, 79.4, 85.1],
      [52.4, 58.6, 64.6, 70.5, 76.4, 82.1],
    ],
  },
};

/**
 * Warming over 100 years of one kilogram released, relative to one kilogram of
 * CO₂ (IPCC AR6; hydrocarbons are below 1), and ozone depletion relative to CFC-11.
 */
export const REFRIGERANT_IMPACT: Readonly<Record<RefrigerantKey, { gwp: number; ozone: number }>> = {
  ammonia: { gwp: 0, ozone: 0 },
  r12: { gwp: 12500, ozone: 1 },
  r134a: { gwp: 1530, ozone: 0 },
  isobutane: { gwp: 0.006, ozone: 0 },
  propane: { gwp: 0.02, ozone: 0 },
};

export interface CompressionCycle {
  /** Evaporator and condenser pressure, bar. */
  lowPressure: number;
  highPressure: number;
  /** Per kilogram going round, kJ/kg: heat taken in, work, heat given out. */
  heatIn: number;
  work: number;
  heatOut: number;
  cop: number;
  /** Temperature of the vapour leaving the compressor, °C. */
  dischargeC: number;
  /** Mass share already vapour after the throttle. */
  flash: number;
  /** Latent heat at the evaporating temperature, kJ/kg. */
  latent: number;
}

/** One lap of the cycle at tabulated temperatures (°C). */
export function compressionCycle(fluid: RefrigerantKey, evaporatingC: number, condensingC: number): CompressionCycle {
  const i = EVAPORATING_C.findIndex((t) => t === evaporatingC);
  const j = CONDENSING_C.findIndex((t) => t === condensingC);
  if (i < 0 || j < 0) throw new RangeError("temperature is not in the table");
  const d = TABLES[fluid];
  const latent = d.coldVapour[i] - d.coldLiquid[i];
  const heatIn = d.coldVapour[i] - d.warmLiquid[j];
  const work = d.idealWork[i][j] / COMPRESSOR_EFFICIENCY;
  return {
    lowPressure: d.lowPressure[i],
    highPressure: d.highPressure[j],
    heatIn,
    work,
    heatOut: heatIn + work,
    cop: heatIn / work,
    dischargeC: d.discharge[i][j],
    flash: (d.warmLiquid[j] - d.coldLiquid[i]) / latent,
    latent,
  };
}
