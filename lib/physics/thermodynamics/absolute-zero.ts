import { ATOMIC_MASS_UNIT } from "@/lib/physics/constants";
import { R_GAS, K_B } from "./ideal-gas";
import { ABSOLUTE_ZERO_C } from "./thermometry";

/**
 * Gas pressure run back to absolute zero, and the ladder of temperatures
 * between the core of the Sun and the coldest atoms made so far.
 *
 * Pressures are in bar, concentrations in moles per litre, temperatures in
 * kelvin unless a name says otherwise.
 */

const PA_PER_BAR = 1e5;

export type GasName = "helium" | "hydrogen" | "nitrogen";

/** Pressure of an ideal gas, p = cRT, in bar. */
export function idealGasPressure(molPerLitre: number, kelvin: number): number {
  return (molPerLitre * 1000 * R_GAS * kelvin) / PA_PER_BAR;
}

/** Where the straight line through two readings (°C, pressure) reaches zero, °C. */
export function zeroPressureCelsius(
  a: readonly [number, number],
  b: readonly [number, number],
): number {
  return a[0] - (a[1] * (b[0] - a[0])) / (b[1] - a[1]);
}

// ---- Vapour pressure: the most a gas can have before it starts to condense ----

/** Triple point, boiling point and critical point as [K, bar]. NIST WebBook, Wikipedia. */
const FIXED_POINTS = {
  hydrogen: [
    [13.95, 0.0721],
    [20.37, 1.01325],
    [33.18, 13.0],
  ],
  nitrogen: [
    [63.14, 0.1252],
    [77.355, 1.01325],
    [126.19, 33.978],
  ],
} as const;

/** ln p = a − b/T + c ln T, drawn exactly through three points. */
function vapourCurve(points: readonly (readonly [number, number])[]) {
  const [p0, p1, p2] = points as readonly [
    readonly [number, number],
    readonly [number, number],
    readonly [number, number],
  ];
  const row = ([t1, p1]: readonly [number, number], [t2, p2]: readonly [number, number]) => ({
    b: 1 / t1 - 1 / t2,
    c: Math.log(t2 / t1),
    y: Math.log(p2 / p1),
  });
  const r = row(p0, p1);
  const s = row(p1, p2);
  const det = r.b * s.c - s.b * r.c;
  const b = (r.y * s.c - s.y * r.c) / det;
  const c = (r.b * s.y - s.b * r.y) / det;
  const a = Math.log(p1[1]) + b / p1[0] - c * Math.log(p1[0]);
  return (t: number) => Math.exp(a - b / t + c * Math.log(t));
}

const hydrogenCurve = vapourCurve(FIXED_POINTS.hydrogen);
const nitrogenCurve = vapourCurve(FIXED_POINTS.nitrogen);

/** Coefficients of the ITS-90 vapour-pressure scale for helium-4, below and above 2.1768 K. */
const HELIUM_SUPERFLUID = {
  below: 5041.8,
  terms: [1.392408, 0.527153, 0.166756, 0.050988, 0.026514, 0.001975, -0.017976, 0.005409, 0.013259],
  b: 5.6,
  c: 2.9,
};
const HELIUM_NORMAL = {
  terms: [3.146631, 1.357655, 0.413923, 0.091159, 0.016349, 0.001826, -0.004325, -0.004973],
  b: 10.3,
  c: 1.9,
};

/** Temperature at which helium-4 boils under a pressure in Pa: the ITS-90 scale. */
function heliumBoilingPoint(pa: number): number {
  const { terms, b, c } = pa < HELIUM_SUPERFLUID.below ? HELIUM_SUPERFLUID : HELIUM_NORMAL;
  const x = (Math.log(pa) - b) / c;
  return terms.reduce((sum, k, i) => sum + k * x ** i, 0);
}

/** Lowest temperature the helium scale covers, K. Below it the pressure is under 0.0012 bar. */
const HELIUM_LOW = 1.25;

function bisect(f: (x: number) => number, low: number, high: number): number {
  for (let i = 0; i < 60; i++) {
    const mid = (low + high) / 2;
    if (f(mid) < 0) low = mid;
    else high = mid;
  }
  return (low + high) / 2;
}

/** Range in which condensation is looked for: triple point (or 1.25 K) to critical point. */
const CONDENSING: Record<GasName, readonly [number, number]> = {
  helium: [HELIUM_LOW, 5],
  hydrogen: [13.95, 33.18],
  nitrogen: [63.14, 126.19],
};

/** Pressure of the vapour over its own liquid, bar. */
export function vapourPressure(gas: GasName, kelvin: number): number {
  if (kelvin <= 0) return 0;
  if (gas === "hydrogen") return hydrogenCurve(kelvin);
  if (gas === "nitrogen") return nitrogenCurve(kelvin);
  if (kelvin < HELIUM_LOW) return 0;
  const ln = bisect((x) => heliumBoilingPoint(Math.exp(x)) - kelvin, Math.log(50), Math.log(2.3e5));
  return Math.exp(ln) / PA_PER_BAR;
}

/** Temperature at which a gas cooled in a closed vessel starts to turn liquid, K. */
export function condensationTemperature(gas: GasName, molPerLitre: number): number {
  const [low, high] = CONDENSING[gas];
  return bisect((t) => vapourPressure(gas, t) - idealGasPressure(molPerLitre, t), low, high);
}

/**
 * Pressure in a closed vessel, bar: the straight line of an ideal gas until
 * the gas starts to condense, then the pressure of the vapour that is left.
 */
export function vesselPressure(gas: GasName, molPerLitre: number, kelvin: number): number {
  if (kelvin <= 0) return 0;
  const line = idealGasPressure(molPerLitre, kelvin);
  return kelvin >= condensationTemperature(gas, molPerLitre)
    ? line
    : Math.min(line, vapourPressure(gas, kelvin));
}

// ---- The ladder of temperatures ----

export type LadderKind = "nature" | "lab" | "reference";

export interface LadderMark {
  /** Key of the name in the scene's strings. */
  key: string;
  kelvin: number;
  /** The value as printed, with its unit. */
  value: string;
  kind: LadderKind;
}

/** Hottest first. The sources are listed in the article on absolute zero. */
export const TEMPERATURE_LADDER: readonly LadderMark[] = [
  { key: "sunCore", kelvin: 1.571e7, value: "15.7 MK", kind: "nature" },
  { key: "sunSurface", kelvin: 5772, value: "5772 K", kind: "nature" },
  { key: "room", kelvin: 293.15, value: "293 K", kind: "reference" },
  { key: "coldestAir", kelvin: 183.95, value: "184 K", kind: "nature" },
  { key: "nitrogen", kelvin: 77.355, value: "77.4 K", kind: "reference" },
  { key: "helium", kelvin: 4.222, value: "4.22 K", kind: "reference" },
  { key: "space", kelvin: 2.7255, value: "2.73 K", kind: "nature" },
  { key: "boomerang", kelvin: 1, value: "1 K", kind: "nature" },
  { key: "dilution", kelvin: 2e-3, value: "2 mK", kind: "lab" },
  { key: "condensate", kelvin: 170e-9, value: "170 nK", kind: "lab" },
  { key: "dropTower", kelvin: 38e-12, value: "38 pK", kind: "lab" },
  { key: "spaceStation", kelvin: 9.7e-12, value: "9.7 pK", kind: "lab" },
];

/** Mass of a rubidium-87 atom, kg. */
const RUBIDIUM_MASS = 86.909 * ATOMIC_MASS_UNIT;

/** Root-mean-square speed of a free rubidium-87 atom in a classical gas, m/s. */
export function rubidiumSpeed(kelvin: number): number {
  return Math.sqrt((3 * K_B * kelvin) / RUBIDIUM_MASS);
}

/** A number with a fitting prefix and three significant digits: "170 nK", "1.50 km/s". */
export function withPrefix(value: number, unit: string): string {
  const prefixes = [
    [1e6, "M"],
    [1e3, "k"],
    [1, ""],
    [1e-3, "m"],
    [1e-6, "µ"],
    [1e-9, "n"],
    [1e-12, "p"],
  ] as const;
  // 999.6 rounds to 1000, so the step up comes slightly early.
  const [size, prefix] = prefixes.find(([s]) => value >= s * 0.9995) ?? prefixes[prefixes.length - 1]!;
  const digits = Number((value / size).toPrecision(3));
  return `${digits} ${prefix}${unit}`;
}

/** Kelvin to Celsius, to the hundredth of a degree: far enough down it stops changing. */
export function celsiusText(kelvin: number): string {
  const c = kelvin + ABSOLUTE_ZERO_C;
  const text =
    Math.abs(c) >= 1e4
      ? Number(c.toPrecision(3)).toLocaleString("en-US")
      : c.toFixed(2);
  return `${text.replace("-", "−")} °C`;
}

/**
 * Moves labels apart so that neighbours are at least `gap` from each other,
 * each as near as possible to where it wants to be. `wanted` runs downwards.
 */
export function spreadLabels(
  wanted: readonly number[],
  gap: number,
  top: number,
  bottom: number,
): number[] {
  // With the gaps taken out, "in order" is all that is left to satisfy.
  const groups: { sum: number; count: number }[] = [];
  wanted.forEach((y, i) => {
    let group = { sum: y - i * gap, count: 1 };
    for (
      let last = groups[groups.length - 1];
      last && last.sum / last.count > group.sum / group.count;
      last = groups[groups.length - 1]
    ) {
      groups.pop();
      group = { sum: last.sum + group.sum, count: last.count + group.count };
    }
    groups.push(group);
  });
  const highest = Math.max(top, bottom - (wanted.length - 1) * gap);
  return groups
    .flatMap((g) => Array<number>(g.count).fill(g.sum / g.count))
    .map((y, i) => Math.min(highest, Math.max(top, y)) + i * gap);
}
