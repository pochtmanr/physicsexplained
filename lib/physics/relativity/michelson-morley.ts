/**
 * The Michelson–Morley experiment: the two round trips, the fringe shift a wind of aether
 * should give, and the readings published in 1887.
 *
 * Notation (docs/relativity/charter.md §2): L is the length of an arm ONE WAY, after folding;
 * v the speed of the instrument through the aether; β = v/c; γ = 1/√(1 − β²).
 *
 * Source: A. A. Michelson and E. W. Morley, "On the Relative Motion of the Earth and the
 * Luminiferous Ether", American Journal of Science 34 (1887) 333–345.
 * No React. Used by the michelson-morley scenes and by the dictionary's aether figures.
 */

import { SPEED_OF_LIGHT } from "@/lib/physics/constants";

/** Mean speed of the Earth on its orbit round the Sun (m/s). */
export const EARTH_ORBITAL_SPEED = 2.978e4;

/** Wavelength of the sodium lines (m). The authors used sodium light only to set the instrument up. */
export const SODIUM_D_WAVELENGTH = 5.89e-7;

/** One-way length of an arm of the 1887 instrument, after folding (m): "about eleven meters". */
export const MICHELSON_1887_ARM_LENGTH = 11;

/** Wavelength the 1887 paper reckons with (m): 11 m are "2 × 10⁷ wave-lengths of yellow light". */
export const MICHELSON_1887_WAVELENGTH = MICHELSON_1887_ARM_LENGTH / 2e7;

/** The authors' limit as a part of the 0.4 fringe they expected (p. 341): "certainly less than the twentieth part". */
export const LIMIT_1887_CERTAIN = 1 / 20;

function requireSpeed(beta: number): void {
  if (!(Math.abs(beta) < 1)) throw new RangeError(`speed must be below that of light (v/c = ${beta})`);
}

function requirePositive(name: string, value: number): void {
  if (!(value > 0)) throw new RangeError(`${name} must be positive (got ${value})`);
}

// ── The two round trips, seen from the aether ───────────────────────────────

/** FitzGerald–Lorentz length of an arm that points along the motion: L√(1 − β²). */
export function contractedArm(L: number, beta: number): number {
  requireSpeed(beta);
  return L * Math.sqrt(1 - beta * beta);
}

/** Time out against the motion and back with it (s): L/(c − v) + L/(c + v) = (2L/c)γ². */
export function roundTripAlong(L: number, beta: number, c: number = SPEED_OF_LIGHT): number {
  requireSpeed(beta);
  return L / (c * (1 - beta)) + L / (c * (1 + beta));
}

/** Time across the motion and back (s): 2L/√(c² − v²) = (2L/c)γ. */
export function roundTripAcross(L: number, beta: number, c: number = SPEED_OF_LIGHT): number {
  requireSpeed(beta);
  return (2 * L) / (c * Math.sqrt(1 - beta * beta));
}

/**
 * Fringes by which the light of the along-arm is late, exactly: c(t∥ − t⊥)/λ.
 * Written so that it does not lose its digits at the Earth's β ≈ 10⁻⁴.
 */
export function delayInFringes(L: number, lambda: number, beta: number): number {
  requireSpeed(beta);
  requirePositive("lambda", lambda);
  const root = Math.sqrt(1 - beta * beta);
  // γ² − γ = γ²(1 − 1/γ) = γ² β² / (1 + 1/γ)
  return ((2 * L) / lambda) * ((beta * beta) / ((1 - beta * beta) * (1 + root)));
}

/** A point in the aether's frame: x along the motion, y across it. The splitter starts at the origin. */
export interface AetherPoint {
  x: number;
  y: number;
}

/**
 * Where the light in the along-arm is at time t after leaving the splitter, in units of
 * the arm L at rest and with c = 1. `arm` is the arm's length while it moves.
 */
export function alongLightAt(t: number, beta: number, arm = 1): AetherPoint {
  requireSpeed(beta);
  const out = arm / (1 - beta);
  const home = out + arm / (1 + beta);
  if (t <= out) return { x: Math.max(0, t), y: 0 };
  return { x: out - (Math.min(t, home) - out), y: 0 };
}

/** The same for the arm across the motion. The light covers the hypotenuse at speed 1, so it climbs at √(1 − β²). */
export function acrossLightAt(t: number, beta: number): AetherPoint {
  requireSpeed(beta);
  const climb = Math.sqrt(1 - beta * beta);
  const half = 1 / climb;
  const s = Math.min(Math.max(0, t), 2 * half);
  return { x: beta * s, y: s <= half ? climb * s : climb * (2 * half - s) };
}

// ── The fringe shift that was looked for ────────────────────────────────────

/**
 * Whole change of the fringes when the instrument is turned through 90°, to second order:
 *
 *     ΔN = 2 L v² / (λ c²)
 *
 * Turning swaps the arms, so the change is twice the delay in one position.
 */
export function predictedFringeShift(
  L: number,
  lambda: number,
  v: number,
  c: number = SPEED_OF_LIGHT,
): number {
  requirePositive("L", L);
  requirePositive("lambda", lambda);
  requirePositive("c", c);
  return (((2 * L) / lambda) * (v * v)) / (c * c);
}

/**
 * Shift with one arm at the angle θ (radians) from the motion, measured from its mean:
 *
 *     ΔN(θ) = (L v² / λ c²) cos 2θ
 *
 * The amplitude is HALF of `predictedFringeShift`, because the change from θ = 0 to 90°
 * runs from +amplitude to −amplitude.
 */
export function predictedFringeShiftAtAngle(
  L: number,
  lambda: number,
  v: number,
  theta: number,
  c: number = SPEED_OF_LIGHT,
): number {
  return (predictedFringeShift(L, lambda, v, c) / 2) * Math.cos(2 * theta);
}

/** Speed through the aether (m/s) that would give the change ΔN on turning through 90°. */
export function windFromFringeChange(
  change: number,
  L: number,
  lambda: number,
  c: number = SPEED_OF_LIGHT,
): number {
  requirePositive("L", L);
  if (change < 0) throw new RangeError(`change must not be negative (got ${change})`);
  return c * Math.sqrt((change * lambda) / (2 * L));
}

/** The change expected of the 1887 instrument in a wind of speed v (m/s): 0.39 fringe at the Earth's 29.8 km/s. */
export function change1887(v: number = EARTH_ORBITAL_SPEED): number {
  return predictedFringeShift(MICHELSON_1887_ARM_LENGTH, MICHELSON_1887_WAVELENGTH, v);
}

/** Three instruments of the same design, with the numbers their own papers use. */
export interface Instrument {
  id: "potsdam1881" | "cleveland1887" | "cleveland1904";
  /** Arm, one way (m), and the wavelength reckoned with (m). */
  L: number;
  lambda: number;
  /** Does the light cross the instrument several times? */
  folded: boolean;
  /** Largest change of the fringes that the readings allowed. */
  seenBelow: number;
}

export const INSTRUMENTS: readonly Instrument[] = [
  // Michelson 1881: 1200 mm, "2 000 000" waves of yellow light; freed of drift, −0.004 and −0.015, "simply errors of experiment".
  { id: "potsdam1881", L: 1.2, lambda: 6e-7, folded: false, seenBelow: 0.02 },
  { id: "cleveland1887", L: MICHELSON_1887_ARM_LENGTH, lambda: MICHELSON_1887_WAVELENGTH, folded: true, seenBelow: 0.02 },
  // Morley and Miller, July 1904, published 1905: 3224 cm, 5.5 × 10⁷ waves of sodium light;
  // "not more than the hundredth part" of the 1.5 fringe they computed with the Sun's motion added.
  { id: "cleveland1904", L: 32.24, lambda: 32.24 / 5.5e7, folded: true, seenBelow: 0.015 },
];

// ── The published readings of July 1887 (p. 340 of the paper) ───────────────

export type SeriesId = "noon" | "evening";

export interface Run1887 {
  day: string;
  /** Mean of six turns at the marks 16, 1, 2 … 15, 16, in divisions of the micrometer screw. */
  readings: readonly number[];
}

export const RUNS_1887: Readonly<Record<SeriesId, readonly Run1887[]>> = {
  noon: [
    { day: "1887-07-08", readings: [44.7, 44.0, 43.5, 39.7, 35.2, 34.7, 34.3, 32.5, 28.2, 26.2, 23.8, 23.2, 20.3, 18.7, 17.5, 16.8, 13.7] },
    { day: "1887-07-09", readings: [57.4, 57.3, 58.2, 59.2, 58.7, 60.2, 60.8, 62.0, 61.5, 63.3, 65.8, 67.3, 69.7, 70.7, 73.0, 70.2, 72.2] },
    { day: "1887-07-11", readings: [27.3, 23.5, 22.0, 19.3, 19.2, 19.3, 18.7, 18.8, 16.2, 14.3, 13.3, 12.8, 13.3, 12.3, 10.2, 7.3, 6.5] },
  ],
  evening: [
    { day: "1887-07-08", readings: [61.2, 63.3, 63.3, 68.2, 67.7, 69.3, 70.3, 69.8, 69.0, 71.3, 71.3, 70.5, 71.2, 71.2, 70.5, 72.5, 75.7] },
    { day: "1887-07-09", readings: [26.0, 26.0, 28.2, 29.2, 31.5, 32.0, 31.3, 31.7, 33.0, 35.8, 36.5, 37.3, 38.8, 41.0, 42.7, 43.7, 44.0] },
    { day: "1887-07-12", readings: [66.8, 66.5, 66.0, 64.3, 62.2, 61.0, 61.3, 59.7, 58.2, 55.7, 53.7, 54.7, 55.0, 58.2, 58.5, 57.0, 56.0] },
  ],
};

/** The paper's own "Final mean" rows, in fringes. The code recomputes them from the runs; the test compares. */
export const FINAL_MEAN_1887: Readonly<Record<SeriesId, readonly number[]>> = {
  noon: [0.784, 0.762, 0.755, 0.738, 0.721, 0.72, 0.715, 0.692, 0.661],
  evening: [1.047, 1.062, 1.063, 1.081, 1.088, 1.109, 1.115, 1.114, 1.12],
};

/** "One division means 0.02 wave-length." */
export const FRINGE_PER_DIVISION = 0.02;

/** Angle of the stone at each folded point, in degrees: sixteen marks to a turn. */
export const ANGLES_1887: readonly number[] = [0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5, 180];

/** Marks half a turn apart must agree, so each run is folded: the mean of marks i and i + 8, in fringes. */
export function foldRun(run: Run1887): number[] {
  return ANGLES_1887.map(
    (_, i) => ((run.readings[i] + run.readings[i + 8]) / 2) * FRINGE_PER_DIVISION,
  );
}

/**
 * Takes the steady creep of the fringes (warming, not wind) out of a folded run: the straight
 * line through the first and last points, which are the same position half a turn apart.
 * The sign is that of the authors' own fig. 6.
 */
export function removeDrift(folded: readonly number[]): number[] {
  const last = folded.length - 1;
  const slope = (folded[last] - folded[0]) / last;
  return folded.map((y, i) => folded[0] + slope * i - y);
}

export interface Point1887 {
  /** Turn of the stone from the first mark, in degrees. */
  angle: number;
  /** Mean of the three days, in fringes. */
  shift: number;
  /** Standard error of that mean, from the scatter of the three days. */
  error: number;
}

/** The nine points of one series, with the drift removed. The two ends are zero by construction. */
export function points1887(series: SeriesId): Point1887[] {
  const days = RUNS_1887[series].map((run) => removeDrift(foldRun(run)));
  return ANGLES_1887.map((angle, i) => {
    const values = days.map((day) => day[i]);
    const shift = values.reduce((sum, y) => sum + y, 0) / values.length;
    const variance = values.reduce((sum, y) => sum + (y - shift) ** 2, 0) / (values.length - 1);
    return { angle, shift, error: Math.sqrt(variance / values.length) };
  });
}

/**
 * Whole change (fringes) of the wave with two crests a turn that fits the points best, whatever its
 * direction: twice the amplitude of the second harmonic. Noise alone always gives something above zero.
 */
export function fittedChange1887(series: SeriesId): number {
  const points = points1887(series).slice(0, 8);
  const sum = (f: (angle: number) => number) =>
    points.reduce((s, p) => s + p.shift * f((2 * p.angle * Math.PI) / 180), 0) / 4;
  return 2 * Math.hypot(sum(Math.sin), sum(Math.cos));
}

/** Fringe shift of the prediction as the authors drew it: zero at the first mark, sine of twice the angle. */
export function predictionAtMark(angleDeg: number, v: number): number {
  return (change1887(v) / 2) * Math.sin((2 * angleDeg * Math.PI) / 180);
}

// ── A year in the wind ──────────────────────────────────────────────────────

/** Part of the year (0 = 1 January) of 10 July, the middle of the days of observation. */
export const JULY_1887 = 190 / 365;

/** Direction of the Earth from the Sun (radians, seen from the north), about 100.5° on 1 January; circular orbit. */
export function earthLongitude(yearPart: number): number {
  return ((100.5 + 360 * yearPart) * Math.PI) / 180;
}

/** The Earth's velocity in the Sun's frame (m/s): at right angles to the radius, anticlockwise from the north. */
export function earthVelocity(yearPart: number): AetherPoint {
  const a = earthLongitude(yearPart);
  return { x: -EARTH_ORBITAL_SPEED * Math.sin(a), y: EARTH_ORBITAL_SPEED * Math.cos(a) };
}

/**
 * Velocity of the Earth through the aether (m/s) when the Sun itself drifts through it at `drift`.
 * The direction of the drift is the worst case: straight against the Earth's motion in July.
 */
export function speedThroughAether(yearPart: number, drift: number): AetherPoint {
  const july = earthVelocity(JULY_1887);
  const v = earthVelocity(yearPart);
  return {
    x: v.x - (drift * july.x) / EARTH_ORBITAL_SPEED,
    y: v.y - (drift * july.y) / EARTH_ORBITAL_SPEED,
  };
}
