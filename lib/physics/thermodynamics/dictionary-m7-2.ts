/**
 * Figures of the dictionary articles critical-point, critical-exponent,
 * critical-opalescence and universality (wave 7, term set 2).
 *
 * 1. A sealed tube of carbon dioxide: where the surface of the liquid stands.
 * 2. Density of carbon dioxide along lines of constant pressure (NIST).
 * 3. A power law with a chosen exponent, laid through the measured densities of xenon.
 * 4. The share of light of three wavelengths that crosses a near-critical fluid.
 * 5. Exact magnetisation of the Ising model on three flat lattices.
 *
 * The critical constants, saturation tables and light scattering come from
 * critical-figures.ts. React-free.
 */
import { ISING_3D } from "./critical";
import {
  CO2_CRITICAL,
  FIT_RANGE,
  SATURATED_FLUIDS,
  co2Turbidity,
  gapPoints,
  scatteredShare,
} from "./critical-figures";
import { TC_2D, onsagerMagnetization } from "./ising";

// ── A sealed tube of carbon dioxide ─────────────────────────────────────────

const CO2 = SATURATED_FLUIDS.find((f) => f.id === "carbonDioxide")!;
/** Saturated densities against s = ((T_c − T)/T_c)^0.326, in which both branches are nearly straight. */
const BRANCHES = [
  [0, CO2.rhoC, CO2.rhoC] as const,
  ...CO2.saturation.map(([T, liquid, vapour]) => [((CO2.tcK - T) / CO2.tcK) ** ISING_3D.beta, liquid, vapour] as const),
];

/**
 * Densities of liquid and vapour CO₂ in balance at `tempK`, kg/m³, or null at
 * and above T_c. Interpolated in the NIST table; against the full table it is
 * good to 4 kg/m³.
 */
export function co2SaturatedDensities(tempK: number): { liquid: number; vapour: number } | null {
  if (tempK >= CO2.tcK) return null;
  const s = ((CO2.tcK - tempK) / CO2.tcK) ** ISING_3D.beta;
  for (let i = 1; i < BRANCHES.length; i++) {
    const [s1, l1, v1] = BRANCHES[i];
    if (s > s1) continue;
    const [s0, l0, v0] = BRANCHES[i - 1];
    const f = (s - s0) / (s1 - s0);
    return { liquid: l0 + f * (l1 - l0), vapour: v0 + f * (v1 - v0) };
  }
  throw new RangeError("below the triple point");
}

export type TubeState = "two" | "liquid" | "vapour" | "one";

/**
 * A closed tube with mean density `mean`: the share of its volume that is
 * liquid, from "the masses must add up", ρ̄ = xρ_liq + (1 − x)ρ_gas.
 */
export function sealedTube(tempK: number, mean: number): { state: TubeState; liquidShare: number } {
  const rho = co2SaturatedDensities(tempK);
  if (!rho) return { state: "one", liquidShare: 0 };
  const x = (mean - rho.vapour) / (rho.liquid - rho.vapour);
  if (x >= 1) return { state: "liquid", liquidShare: 1 };
  if (x <= 0) return { state: "vapour", liquidShare: 0 };
  return { state: "two", liquidShare: x };
}

// ── Density along lines of constant pressure ────────────────────────────────

export interface Co2Isobar {
  /** Pressure, MPa. */
  mpa: number;
  /** [T in K, density in kg/m³]; two pieces where the liquid boils. */
  pieces: readonly (readonly (readonly [number, number])[])[];
}

/**
 * NIST Chemistry WebBook, isobars of CO₂ (equation of Span and Wagner), read
 * 2026-12-31 in steps of 0.5 K and thinned so that straight lines between the
 * points stay within 2.5 kg/m³ of the full table.
 */
export const CO2_ISOBARS: readonly Co2Isobar[] = [
  { mpa: 5, pieces: [
    [[280, 893.9], [286.5, 837.3], [287.434, 827.3]],
    [[287.434, 156.7], [297.5, 132.3], [320.5, 106.8], [330, 100.2]],
  ] },
  { mpa: 6, pieces: [
    [[280, 904.7], [288, 840.8], [292.5, 791.4], [295.128, 751]],
    [[295.128, 210.9], [299, 186.6], [308, 159.1], [326.5, 131.4], [330, 127.9]],
  ] },
  { mpa: 6.8, pieces: [
    [[280, 912.4], [289, 844.9], [294.5, 788.4], [297.5, 745.3], [299.5, 703.6], [300.563, 668.1]],
    [[300.563, 278.1], [301.5, 257.1], [304, 229.2], [309, 201.2], [319, 172.1], [330, 153.2]],
  ] },
  { mpa: 7.3773, pieces: [
    [[280, 917.6], [289.5, 849.4], [295.5, 791.4], [299, 745], [301, 708.5], [302.5, 669.1], [303, 650.4], [303.5, 624.8], [304, 574.9], [304.128, 467.6], [304.5, 338.5], [305, 313.1], [306, 286.7], [308, 258.6], [312, 228.5], [319.5, 198.2], [330, 173.8]],
  ] },
  { mpa: 8, pieces: [
    [[280, 922.9], [290, 854.2], [296.5, 795.1], [301, 738.8], [303.5, 694.5], [305, 656.8], [306, 620.5], [306.5, 595.3], [307, 560.3], [307.5, 504.9], [308, 436.2], [308.5, 389], [309, 361.1], [310, 327.7], [311.5, 298.6], [314.5, 265.3], [319.5, 234.2], [329, 201.4], [330, 198.9]],
  ] },
  { mpa: 9, pieces: [
    [[280, 930.9], [291.5, 855.9], [299, 791.3], [304, 733], [307, 685.3], [309, 642.3], [310.5, 599.1], [312, 540.5], [314, 446.5], [315.5, 392.9], [317, 357.4], [319.5, 319.2], [323.5, 282.5], [330, 247.3]],
  ] },
  { mpa: 11, pieces: [
    [[280, 945.1], [293.5, 865.5], [303, 793.4], [309.5, 729.1], [314.5, 664.1], [319, 587.1], [325.5, 457.5], [329, 403.2], [330, 390.7]],
  ] },
];

/** Density on an isobar, kg/m³; at the boiling point the value of the liquid. */
export function isobarDensity(isobar: Co2Isobar, tempK: number): number {
  for (const piece of isobar.pieces) {
    for (let i = 1; i < piece.length; i++) {
      const [Ta, a] = piece[i - 1];
      const [Tb, b] = piece[i];
      if (tempK >= Ta && tempK <= Tb) return a + ((tempK - Ta) / (Tb - Ta)) * (b - a);
    }
  }
  throw new RangeError("temperature outside the table");
}

/** Boiling temperature and the fall of density there, or null at and above the critical pressure. */
export function isobarJump(isobar: Co2Isobar): { tempK: number; liquid: number; vapour: number } | null {
  if (isobar.pieces.length < 2) return null;
  const [tempK, liquid] = isobar.pieces[0][isobar.pieces[0].length - 1];
  return { tempK, liquid, vapour: isobar.pieces[1][0][1] };
}

// ── A power law with a chosen exponent ──────────────────────────────────────

export const XENON = SATURATED_FLUIDS.find((f) => f.id === "xenon")!;
export const XENON_POINTS = gapPoints(XENON);
const FITTED = XENON_POINTS.filter((p) => p.distance >= FIT_RANGE.from && p.distance <= FIT_RANGE.to);

/**
 * The curve B·x^β that comes closest to the xenon points for a given β: B is
 * the best constant on logarithmic axes, `miss` the typical (rms) deviation of
 * a point from the curve as a share of its value.
 */
export function xenonCurve(beta: number): { amplitude: number; miss: number } {
  const logs = FITTED.map((p) => Math.log(p.reducedGap) - beta * Math.log(p.distance));
  const mean = logs.reduce((s, v) => s + v, 0) / logs.length;
  const spread = Math.sqrt(logs.reduce((s, v) => s + (v - mean) ** 2, 0) / logs.length);
  return { amplitude: Math.exp(mean), miss: Math.exp(spread) - 1 };
}

// ── Light through a near-critical fluid ─────────────────────────────────────

/** Wavelengths in empty space, m. */
export const LIGHT = { blue: 450e-9, green: 550e-9, red: 650e-9 } as const;
export type LightName = keyof typeof LIGHT;

/** Share of a beam that crosses `length` metres of CO₂ at the critical density, `kelvin` above T_c, unscattered. */
export const transmittedShare = (kelvin: number, light: LightName, length: number) =>
  1 - scatteredShare(co2Turbidity(kelvin / CO2_CRITICAL.tcK, LIGHT[light]), length);

// ── The Ising model on three flat lattices ──────────────────────────────────

export type LatticeName = "honeycomb" | "square" | "triangular";
export const LATTICES: readonly LatticeName[] = ["honeycomb", "square", "triangular"];
export const NEIGHBOURS: Readonly<Record<LatticeName, number>> = { honeycomb: 3, square: 4, triangular: 6 };

/** Critical temperatures in units of J/k_B: 2/ln(2 + √3), 2/ln(1 + √2), 4/ln 3. */
export const LATTICE_TC: Readonly<Record<LatticeName, number>> = {
  honeycomb: 2 / Math.log(2 + Math.sqrt(3)),
  square: TC_2D,
  triangular: 4 / Math.log(3),
};

/** Triangular lattice (Potts 1952) with w = e^(−4J/k_BT). */
const triangular = (w: number) =>
  Math.max(0, 1 - (16 * w ** 3) / ((1 + 3 * w) * (1 - w) ** 3)) ** (1 / 8);

/**
 * Exact spontaneous magnetisation per site; T in units of J/k_B.
 *
 * Honeycomb: summing over every second site leaves a triangular lattice whose
 * coupling K obeys e^(4K) = 2cosh(2J/k_BT) − 1 (star–triangle relation), and
 * the remaining sites keep their magnetisation.
 */
export function latticeMagnetization(lattice: LatticeName, temperature: number): number {
  if (temperature >= LATTICE_TC[lattice]) return 0;
  if (temperature <= 0) return 1;
  if (lattice === "square") return onsagerMagnetization(temperature);
  if (lattice === "triangular") return triangular(Math.exp(-4 / temperature));
  return triangular(1 / (2 * Math.cosh(2 / temperature) - 1));
}

/** Slope of ln m against ln(−t) at the distance −t = `distance` below the critical point. */
export function latticeSlope(lattice: LatticeName, distance: number): number {
  const at = (d: number) => Math.log(latticeMagnetization(lattice, LATTICE_TC[lattice] * (1 - d)));
  const h = 1.01;
  return (at(distance * h) - at(distance / h)) / (2 * Math.log(h));
}
