/**
 * Figures of wave 5, term set 2: compressibility factor, van der Waals
 * equation, kinetic theory, mean free path. SI units unless a name says otherwise.
 *
 * Reference data: NIST Chemistry WebBook, "Thermophysical Properties of Fluid
 * Systems", read 2026-12-27.
 */
import { realCondensation, realZ, vdwBoyleTemperature, vdwCriticalTemperature, vdwGas } from "./compressibility-isotherms";
import type { LineGas } from "./gas-isobars";
import { N_A, R_GAS } from "./ideal-gas";
import { NITROGEN_DIAMETER, meanFreePath, numberDensity } from "./mean-free-path";

const BAR = 1e5;
const ROOM = 300;

// ---- Compressibility factor: a real gas beside an ideal one --------------------

/** Molar masses, kg/mol. */
export const MOLAR_MASS: Readonly<Record<LineGas, number>> = {
  helium: 0.0040026,
  hydrogen: 0.00201588,
  nitrogen: 0.0280134,
  carbonDioxide: 0.0440098,
};
/** The bottle of the figure, m³. */
export const BOTTLE = 0.05;

export interface SameAmount {
  z: number;
  /** Volume of one mole, litres. */
  ideal: number;
  real: number;
  /** Mass in the 50-litre bottle at this pressure, kg. */
  idealMass: number;
  realMass: number;
  liquid: boolean;
}

/** One mole of a gas at 300 K under a pressure in bar, beside an ideal gas. */
export function sameAmount(gas: LineGas, bar: number): SameAmount {
  const z = realZ(gas, ROOM, bar);
  const ideal = (R_GAS * ROOM) / (bar * BAR);
  const step = realCondensation(gas, ROOM);
  const idealMass = (BOTTLE / ideal) * MOLAR_MASS[gas];
  return {
    z,
    ideal: ideal * 1000,
    real: z * ideal * 1000,
    idealMass,
    realMass: idealMass / z,
    liquid: step !== null && bar > step.bar,
  };
}

// ---- Van der Waals: the room the molecules take ---------------------------------

/** Diameter of the hard spheres that give this b: b = 4 N_A (π/6) d³. */
export const diameterFromB = (b: number): number => Math.cbrt((3 * b) / (2 * Math.PI * N_A));

export interface VolumeShares {
  /** Shares of the vessel: the molecules themselves, the room lost to centres (nb/V), and the rest. */
  own: number;
  lost: number;
  free: number;
}

/** Shares of a vessel that gives `litres` to each mole. */
export function volumeShares(b: number, litres: number): VolumeShares {
  const lost = b / (litres / 1000);
  return { own: lost / 4, lost, free: 1 - lost };
}

// ---- Van der Waals: the two corrections to the pressure -------------------------

/** Densities go up to this, mol/L. */
export const MAX_DENSITY = 8;

export interface Corrections {
  /** All in bar. */
  ideal: number;
  /** RT/(v − b) − RT/v: what the size of the molecules adds. */
  size: number;
  /** a/v²: what their attraction takes away. */
  attraction: number;
  result: number;
}

export function corrections(gas: LineGas, kelvin: number, molPerLitre: number): Corrections {
  const g = vdwGas(gas);
  const rho = molPerLitre * 1000;
  const ideal = (rho * R_GAS * kelvin) / BAR;
  const size = (ideal * g.b * rho) / (1 - g.b * rho);
  const attraction = (g.a * rho * rho) / BAR;
  return { ideal, size, attraction, result: ideal + size - attraction };
}

/** Density at which the two corrections cancel, (1 − T/T_B)/b in mol/L; null at and above T_B. */
export function balanceDensity(gas: LineGas, kelvin: number): number | null {
  const g = vdwGas(gas);
  const rest = 1 - kelvin / vdwBoyleTemperature(g);
  return rest > 0 ? rest / g.b / 1000 : null;
}

/** Temperatures of the figure: from just above the critical one, where no liquid can form, to five times it. */
export function temperatureRange(gas: LineGas): [number, number] {
  const Tc = vdwCriticalTemperature(vdwGas(gas));
  return [Math.ceil(1.1 * Tc), Math.floor(5 * Tc)];
}

// ---- Kinetic theory: the drag of nitrogen between two plates --------------------

/** Viscosity of nitrogen at 300 K: [bar, µPa·s]. */
export const NITROGEN_VISCOSITY: readonly (readonly [number, number])[] = [
  [1, 17.89], [21, 18.18], [41, 18.54], [61, 18.97], [81, 19.45], [101, 19.99], [121, 20.57], [141, 21.20], [161, 21.85],
  [181, 22.53], [201, 23.22], [221, 23.93], [241, 24.64], [261, 25.37], [281, 26.10], [301, 26.84],
];
/** Pressures of the graph, Pa. */
export const DRAG_RANGE = [1e-2, 3e7] as const;

/** Viscosity of nitrogen at 300 K, µPa·s. Constant below the first entry of the table. */
export function nitrogenViscosity(pascal: number): number {
  const bar = pascal / BAR;
  const table = NITROGEN_VISCOSITY;
  if (bar <= table[0]![0]) return table[0]![1];
  for (let i = 1; i < table.length; i++) {
    const [a, x] = table[i - 1]!;
    const [b, y] = table[i]!;
    if (bar <= b) return x + ((bar - a) / (b - a)) * (y - x);
  }
  return table[table.length - 1]![1];
}

/** Mean free path of nitrogen at 300 K, m. */
export const nitrogenPath = (pascal: number): number => meanFreePath(NITROGEN_DIAMETER, numberDensity(pascal, ROOM));

/**
 * The viscosity two plates a distance `gap` apart would seem to have, µPa·s:
 * η/(1 + 2λ/gap), after Maxwell's slip at a wall. For λ ≪ gap this is η; for
 * λ ≫ gap the drag on a plate becomes ¼ρv̄ times the speed, as it must be when
 * molecules fly from plate to plate.
 */
export const plateDrag = (pascal: number, gap: number): number =>
  nitrogenViscosity(pascal) / (1 + (2 * nitrogenPath(pascal)) / gap);

// ---- Mean free path from vacuum to compressed gas -------------------------------

/** Exact theory of hard spheres: η = 0.4987 ρ v̄ λ, that is 5π/32 times 1.016. */
export const HARD_SPHERE_FACTOR = ((5 * Math.PI) / 32) * 1.016;

/** Mean speed √(8RT/πM), m/s. */
export const meanSpeed = (molarMass: number, kelvin: number): number =>
  Math.sqrt((8 * R_GAS * kelvin) / (Math.PI * molarMass));

/** Diameter of the hard spheres that would give a gas its measured viscosity, m. */
export const diameterFromViscosity = (molarMass: number, viscosity: number, kelvin: number): number =>
  Math.sqrt((HARD_SPHERE_FACTOR * (molarMass / N_A) * meanSpeed(molarMass, kelvin)) / (Math.SQRT2 * Math.PI * viscosity));

export const PATH_GASES = ["hydrogen", "helium", "nitrogen", "carbonDioxide"] as const satisfies readonly LineGas[];

/** Viscosity at 300 K and 1 atm, Pa·s (NIST WebBook). */
export const VISCOSITY_300: Readonly<Record<LineGas, number>> = {
  helium: 19.9297e-6,
  hydrogen: 8.93847e-6,
  nitrogen: 17.8901e-6,
  carbonDioxide: 15.0032e-6,
};

/** Hard-sphere diameter used for a gas, m. Nitrogen has the value of the whole site, 0.37 nm. */
export const pathDiameter = (gas: LineGas): number =>
  gas === "nitrogen" ? NITROGEN_DIAMETER : diameterFromViscosity(MOLAR_MASS[gas], VISCOSITY_300[gas], ROOM);

/** Pressures of the graph, Pa. */
export const PATH_RANGE = [1e-6, 1e7] as const;

export interface PathState {
  /** Mean free path and mean distance between neighbours, m. */
  path: number;
  spacing: number;
  /** Collisions of one molecule in a second. */
  hits: number;
}

export function pathState(gas: LineGas, pascal: number): PathState {
  const n = numberDensity(pascal, ROOM);
  const path = meanFreePath(pathDiameter(gas), n);
  return { path, spacing: 1 / Math.cbrt(n), hits: meanSpeed(MOLAR_MASS[gas], ROOM) / path };
}

// ---- Numbers as text --------------------------------------------------------------

const three = (v: number) => {
  const r = Number(v.toPrecision(2));
  return r >= 100 ? String(r) : r >= 10 ? r.toFixed(0) : r.toFixed(1);
};

/** A length with a unit that suits it: "67 nm", "6.8 mm". */
export function lengthText(metres: number): string {
  for (const [limit, factor, unit] of [
    [1e-6, 1e9, "nm"], [1e-3, 1e6, "µm"], [1e-2, 1e3, "mm"], [1, 1e2, "cm"], [1e3, 1, "m"], [Infinity, 1e-3, "km"],
  ] as const) {
    if (Number(metres.toPrecision(2)) < limit) return `${three(metres * factor)} ${unit}`;
  }
  return "";
}

/** A pressure with a unit that suits it: "10 mPa", "101 kPa". */
export function pressureText(pascal: number): string {
  const p = Number(pascal.toPrecision(3));
  if (p < 1e-3) return `${Number((p * 1e6).toPrecision(2))} µPa`;
  if (p < 1) return `${Number((p * 1e3).toPrecision(2))} mPa`;
  if (p < 1e3) return `${Number(p.toPrecision(2))} Pa`;
  if (p < 1e6) return `${Number((p / 1e3).toPrecision(3))} kPa`;
  return `${Number((p / 1e6).toPrecision(2))} MPa`;
}

const UP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
/** 10ⁿ as text; 1 and 10 written out. */
export const tenPower = (n: number): string =>
  n === 0 ? "1" : n === 1 ? "10" : `10${n < 0 ? "⁻" : ""}${[...String(Math.abs(n))].map((c) => UP[Number(c)]).join("")}`;

/** "7.1 × 10⁹", plain below 1000. */
export function scientific(value: number): string {
  // Too small to represent: log10(0) would print "NaN × 10⁻".
  if (value === 0) return "0";
  if (value >= 0.01 && value < 1000) return String(Number(value.toPrecision(2)));
  let e = Math.floor(Math.log10(value));
  let m = value / 10 ** e;
  if (Number(m.toFixed(1)) >= 10) {
    m /= 10;
    e++;
  }
  return `${m.toFixed(1)} × ${tenPower(e)}`;
}

/** `digits` significant figures, with a power of ten where a number would print as "3.1e-7". */
export function significant(value: number, digits: number): string {
  const plain = value.toPrecision(digits);
  return plain.includes("e") ? scientific(value) : plain;
}
