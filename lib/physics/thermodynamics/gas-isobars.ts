/**
 * FIG.16b — the volume of one mole of four real gases along lines of constant
 * pressure, and the zero a straight line through two of its values points to.
 *
 * The values are those of the NIST Chemistry WebBook, "Thermophysical
 * Properties of Fluid Systems", which evaluates reference equations fitted to
 * measurements. Read 2026-12-27. Between two points the volume is taken as
 * linear in the temperature, which is good to 0.7 % close to condensation and
 * to 0.1 % above 100 K. The first point of each list is the gas about to turn
 * liquid; for carbon dioxide, which turns solid at 1 to 4 bar, the list
 * starts at 223.15 K instead.
 */
import { ABSOLUTE_ZERO_C, R_GAS } from "./ideal-gas";

export const LINE_GASES = ["helium", "hydrogen", "nitrogen", "carbonDioxide"] as const;
export type LineGas = (typeof LINE_GASES)[number];

export const LINE_PRESSURES = [1, 2, 4] as const;
/** bar */
export type LinePressure = (typeof LINE_PRESSURES)[number];

/** [temperature in K, volume of one mole in litres]. */
export const ISOBARS: Readonly<Record<LineGas, Readonly<Record<LinePressure, readonly (readonly [number, number])[]>>>> = {
  helium: {
    1: [
      [4.2098, 0.24009], [8.15, 0.64439], [13.15, 1.08], [23.15, 1.9246], [28.15, 2.3434], [33.15, 2.7611],
      [48.15, 4.0118], [73.15, 6.0927], [98.15, 8.1722], [123.15, 10.251], [148.15, 12.33], [173.15, 14.409],
      [198.15, 16.487], [223.15, 18.566], [248.15, 20.644], [273.15, 22.723], [298.15, 24.801],
      [323.15, 26.88], [348.15, 28.958], [373.15, 31.037], [398.15, 33.115], [423.15, 35.194],
      [448.15, 37.272], [473.15, 39.351], [498.15, 41.43],
    ],
    2: [
      [5.0243, 0.097194], [8.15, 0.30456], [13.15, 0.53351], [23.15, 0.96238], [28.15, 1.1732],
      [33.15, 1.3831], [48.15, 2.0101], [73.15, 3.0517], [98.15, 4.0919], [123.15, 5.1316], [148.15, 6.1711],
      [173.15, 7.2104], [198.15, 8.2497], [223.15, 9.289], [248.15, 10.328], [273.15, 11.367],
      [298.15, 12.407], [323.15, 13.446], [348.15, 14.485], [373.15, 15.524], [398.15, 16.563],
      [423.15, 17.603], [448.15, 18.642], [473.15, 19.681], [498.15, 20.72],
    ],
    4: [
      [8.15, 0.13367], [13.15, 0.26053], [23.15, 0.48145], [28.15, 0.58827], [33.15, 0.69419], [48.15, 1.0093],
      [73.15, 1.5312], [98.15, 2.0518], [123.15, 2.5718], [148.15, 3.0916], [173.15, 3.6113], [198.15, 4.131],
      [223.15, 4.6505], [248.15, 5.1701], [273.15, 5.6897], [298.15, 6.2092], [323.15, 6.7288],
      [348.15, 7.2483], [373.15, 7.7679], [398.15, 8.2874], [423.15, 8.807], [448.15, 9.3265],
      [473.15, 9.8461], [498.15, 10.366],
    ],
  },
  hydrogen: {
    1: [
      [20.324, 1.5313], [23.15, 1.798], [28.15, 2.2485], [33.15, 2.6861], [48.15, 3.9678], [73.15, 6.0695],
      [98.15, 8.1584], [123.15, 10.243], [148.15, 12.325], [173.15, 14.406], [198.15, 16.486],
      [223.15, 18.566], [248.15, 20.646], [273.15, 22.725], [298.15, 24.804], [323.15, 26.883],
      [348.15, 28.962], [373.15, 31.041], [398.15, 33.12], [423.15, 35.199], [448.15, 37.277],
      [473.15, 39.356], [498.15, 41.435],
    ],
    2: [
      [22.91, 0.812], [23.15, 0.82492], [28.15, 1.0748], [33.15, 1.3065], [48.15, 1.966], [73.15, 3.0285],
      [98.15, 4.0781], [123.15, 5.1231], [148.15, 6.1659], [173.15, 7.2076], [198.15, 8.2486],
      [223.15, 9.2892], [248.15, 10.329], [273.15, 11.369], [298.15, 12.409], [323.15, 13.449],
      [348.15, 14.489], [373.15, 15.528], [398.15, 16.568], [423.15, 17.607], [448.15, 18.647],
      [473.15, 19.686], [498.15, 20.726],
    ],
    4: [
      [26.076, 0.41646], [28.15, 0.4806], [33.15, 0.61426], [48.15, 0.96484], [73.15, 1.5081], [98.15, 2.038],
      [123.15, 2.5633], [148.15, 3.0865], [173.15, 3.6086], [198.15, 4.1299], [223.15, 4.6508],
      [248.15, 5.1714], [273.15, 5.6917], [298.15, 6.2119], [323.15, 6.732], [348.15, 7.252], [373.15, 7.772],
      [398.15, 8.2918], [423.15, 8.8117], [448.15, 9.3315], [473.15, 9.8512], [498.15, 10.371],
    ],
  },
  nitrogen: {
    1: [
      [77.244, 6.1481], [98.15, 7.9915], [123.15, 10.131], [148.15, 12.244], [173.15, 14.345],
      [198.15, 16.439], [223.15, 18.528], [248.15, 20.616], [273.15, 22.701], [298.15, 24.785],
      [323.15, 26.868], [348.15, 28.95], [373.15, 31.032], [398.15, 33.113], [423.15, 35.194],
      [448.15, 37.275], [473.15, 39.355], [498.15, 41.435],
    ],
    2: [
      [83.626, 3.2342], [98.15, 3.9077], [123.15, 5.0105], [148.15, 6.0848], [173.15, 7.1463], [198.15, 8.201],
      [223.15, 9.2515], [248.15, 10.299], [273.15, 11.345], [298.15, 12.39], [323.15, 13.434],
      [348.15, 14.477], [373.15, 15.519], [398.15, 16.561], [423.15, 17.603], [448.15, 18.644],
      [473.15, 19.685], [498.15, 20.726],
    ],
    4: [
      [91.233, 1.6821], [98.15, 1.8594], [123.15, 2.4489], [148.15, 3.0049], [173.15, 3.5471],
      [198.15, 4.0823], [223.15, 4.6132], [248.15, 5.1414], [273.15, 5.6677], [298.15, 6.1927],
      [323.15, 6.7168], [348.15, 7.2401], [373.15, 7.7628], [398.15, 8.2851], [423.15, 8.807],
      [448.15, 9.3287], [473.15, 9.85], [498.15, 10.371],
    ],
  },
  carbonDioxide: {
    1: [
      [223.15, 18.311], [248.15, 20.444], [273.15, 22.56], [298.15, 24.666], [323.15, 26.766],
      [348.15, 28.861], [373.15, 30.953], [398.15, 33.043], [423.15, 35.131], [448.15, 37.218],
      [473.15, 39.303], [498.15, 41.388],
    ],
    2: [
      [223.15, 9.0315], [248.15, 10.126], [273.15, 11.204], [298.15, 12.271], [323.15, 13.332],
      [348.15, 14.388], [373.15, 15.441], [398.15, 16.491], [423.15, 17.54], [448.15, 18.587],
      [473.15, 19.633], [498.15, 20.678],
    ],
    4: [
      [223.15, 4.3861], [248.15, 4.9648], [273.15, 5.5243], [298.15, 6.0727], [323.15, 6.6141],
      [348.15, 7.1508], [373.15, 7.6841], [398.15, 8.215], [423.15, 8.744], [448.15, 9.2716], [473.15, 9.7981],
      [498.15, 10.324],
    ],
  },
};

const last = (points: readonly (readonly [number, number])[]) => points[points.length - 1]!;

/** Lowest and highest temperature of a list, K. */
export function isobarRange(gas: LineGas, bar: LinePressure): readonly [number, number] {
  const points = ISOBARS[gas][bar];
  return [points[0]![0], last(points)[0]];
}

/** Measured volume, L, of `moles` of the gas; null where the table has no gas. */
export function measuredVolume(gas: LineGas, bar: LinePressure, moles: number, kelvin: number): number | null {
  const points = ISOBARS[gas][bar];
  if (kelvin < points[0]![0] || kelvin > last(points)[0]) return null;
  for (let i = 1; i < points.length; i++) {
    const [Ta, Va] = points[i - 1]!;
    const [Tb, Vb] = points[i]!;
    if (kelvin <= Tb) return moles * (Va + ((kelvin - Ta) / (Tb - Ta)) * (Vb - Va));
  }
  return null;
}

/** V = nRT/P in litres, for a pressure in bar. */
export function idealLitres(bar: number, moles: number, kelvin: number): number {
  return (moles * R_GAS * kelvin) / (bar * 100);
}

export interface TwoPointLine {
  /** Volume at 0 °C, L. */
  atIce: number;
  /** Volume at 100 °C, L. */
  atSteam: number;
  /** Where the line reaches zero volume, °C. */
  zero: number;
}

/** The straight line through the volumes at 0 and 100 °C, the two points Gay-Lussac used. */
export function twoPointLine(gas: LineGas, bar: LinePressure, moles = 1): TwoPointLine {
  const atIce = measuredVolume(gas, bar, moles, -ABSOLUTE_ZERO_C)!;
  const atSteam = measuredVolume(gas, bar, moles, 100 - ABSOLUTE_ZERO_C)!;
  return { atIce, atSteam, zero: (-100 * atIce) / (atSteam - atIce) };
}
