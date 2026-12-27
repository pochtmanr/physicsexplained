/**
 * One mole of carbon dioxide at three temperatures: the reference data and two
 * equations of state to set beside them (dictionary: equation of state).
 *
 * The table comes from the NIST Chemistry WebBook, which evaluates the
 * reference equation of Span and Wagner (1996), itself fitted to
 * measurements. Between its points the pressure is taken as linear in the
 * density; against the full WebBook tables this is good to 0.6 %.
 */
import { VDW_GASES, idealPressure, vanDerWaalsPressure } from "./ideal-gas";

export const CO2_TEMPERATURES = [280, 320, 400] as const;
export type Co2Temperature = (typeof CO2_TEMPERATURES)[number];

/** [volume of one mole in litres, pressure in bar], from thin to dense. */
export const CO2_TABLE: Readonly<Record<Co2Temperature, readonly (readonly [number, number])[]>> = {
  280: [
    [2.7624, 8], [2.4383, 9], [2.1788, 10], [1.9663, 11], [1.7891, 12], [1.639, 13], [1.5102, 14],
    [1.3984, 15], [1.3005, 16], [1.2139, 17], [1.1014, 18.5], [1.0054, 20], [0.92257, 21.5], [0.85022, 23],
    [0.78641, 24.5], [0.72966, 26], [0.67876, 27.5], [0.63279, 29], [0.59097, 30.5], [0.54061, 32.5],
    [0.49531, 34.5], [0.45408, 36.5], [0.41607, 38.5], [0.38048, 40.5], [0.3615, 41.6074],
    [0.049808, 41.6074], [0.049429, 47], [0.049048, 53], [0.048647, 60], [0.048234, 68], [0.047816, 77],
    [0.047396, 87], [0.046961, 98.5], [0.046518, 111.5],
  ],
  320: [
    [2.6938, 9.5], [2.4268, 10.5], [2.2062, 11.5], [2.0208, 12.5], [1.8628, 13.5], [1.7266, 14.5],
    [1.6079, 15.5], [1.456, 17], [1.3287, 18.5], [1.2204, 20], [1.1271, 21.5], [1.0459, 23],
    [0.97457, 24.5], [0.89194, 26.5], [0.8208, 28.5], [0.75887, 30.5], [0.70446, 32.5], [0.65625, 34.5],
    [0.61322, 36.5], [0.56549, 39], [0.52335, 41.5], [0.48584, 44], [0.4522, 46.5], [0.42183, 49],
    [0.38901, 52], [0.35952, 55], [0.33283, 58], [0.30848, 61], [0.28612, 64], [0.26546, 67], [0.24622, 70],
    [0.2282, 73], [0.22242, 74], [0.20571, 77], [0.18977, 80], [0.17697, 82.5], [0.16451, 85],
    [0.15233, 87.5], [0.1404, 90], [0.13106, 92], [0.12199, 94], [0.11332, 96], [0.10529, 98],
    [0.098175, 100], [0.090861, 102.5], [0.084246, 105.5], [0.07817, 109.5], [0.072844, 115],
    [0.067876, 123.5], [0.063314, 137], [0.059795, 154.5], [0.057172, 174.5], [0.055086, 197],
    [0.053236, 224], [0.051667, 254], [0.050267, 288], [0.04901, 326], [0.047874, 368], [0.046799, 416],
  ],
  400: [
    [2.6002, 12.5], [2.4032, 13.5], [2.2332, 14.5], [2.0853, 15.5], [1.8959, 17], [1.7373, 18.5],
    [1.6024, 20], [1.4864, 21.5], [1.3855, 23], [1.2698, 25], [1.1712, 27], [1.0863, 29], [1.0123, 31],
    [0.9322, 33.5], [0.86324, 36], [0.80324, 38.5], [0.75055, 41], [0.69523, 44], [0.64697, 47],
    [0.6045, 50], [0.56098, 53.5], [0.5228, 57], [0.48455, 61], [0.45101, 65], [0.42136, 69],
    [0.39189, 73.5], [0.38883, 74], [0.36312, 78.5], [0.33781, 83.5], [0.3154, 88.5], [0.29353, 94],
    [0.27412, 99.5], [0.2553, 105.5], [0.23857, 111.5], [0.22243, 118], [0.20703, 125], [0.19336, 132],
    [0.18036, 139.5], [0.1681, 147.5], [0.15664, 156], [0.146, 165], [0.1362, 174.5], [0.12725, 184.5],
    [0.11877, 195.5], [0.1106, 208], [0.10298, 222], [0.09585, 238], [0.089402, 256], [0.083213, 278],
    [0.077615, 304], [0.072449, 336], [0.067511, 378], [0.063293, 428], [0.059851, 484], [0.057005, 546],
    [0.054552, 616], [0.052379, 696],
  ],
};

/** At 280 K liquid and gas share the cylinder between these volumes (L), at one pressure (bar). */
export const CO2_COEXISTENCE_280 = { liquid: 0.0498083, gas: 0.361497, bar: 41.6074 } as const;

const BAR = 1e5;
const co2 = VDW_GASES.find((g) => g.name === "CO₂")!;

/** Reference pressure of one mole, bar, for a volume in litres inside the table. */
export function co2Pressure(T: Co2Temperature, litres: number): number {
  const table = CO2_TABLE[T];
  for (let i = 1; i < table.length; i++) {
    const [Va, Pa] = table[i - 1];
    const [Vb, Pb] = table[i];
    if (litres <= Va && litres >= Vb) return Pa + ((1 / litres - 1 / Va) / (1 / Vb - 1 / Va)) * (Pb - Pa);
  }
  throw new RangeError("volume outside the table");
}

/** nRT/V for one mole, bar. */
export function idealBar(T: number, litres: number): number {
  return idealPressure(1, T, litres / 1000) / BAR;
}

/** Van der Waals pressure of one mole of CO₂, bar. */
export function vdwBar(T: number, litres: number): number {
  return vanDerWaalsPressure(co2, 1, T, litres / 1000) / BAR;
}
