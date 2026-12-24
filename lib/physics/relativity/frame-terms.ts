import { AU_M, SPEED_OF_LIGHT } from "@/lib/physics/constants";

/**
 * Maths for the dictionary figures on frames, time and the speed of light:
 * one collision in two frames, the Galilean rule on two rulers, "now" in two
 * frames, the lag of a moving clock, light travel times, the measured values
 * of c, and Foucault's air-and-water mirror.
 */

// ── One collision, two frames ──────────────────────────────────────────────

export interface TwoCarts {
  /** Masses, kg. */
  m1: number;
  m2: number;
  /** Velocities along the track before the hit, m/s. */
  u1: number;
  u2: number;
  /** 1: they bounce without loss, 0: they stick together. */
  restitution: number;
}

/** Velocities of both carts after the hit, in the frame of `c`, m/s. */
export function velocitiesAfter(c: TwoCarts): [number, number] {
  const total = c.m1 + c.m2;
  const common = (c.m1 * c.u1 + c.m2 * c.u2) / total;
  const spread = c.restitution * (c.u1 - c.u2);
  return [common - (c.m2 / total) * spread, common + (c.m1 / total) * spread];
}

/** The same carts described from a frame that moves at `frame` m/s along the track. */
export function cartsInFrame(c: TwoCarts, frame: number): TwoCarts {
  return { ...c, u1: c.u1 - frame, u2: c.u2 - frame };
}

export function pairMomentum(c: TwoCarts, v: readonly [number, number]): number {
  return c.m1 * v[0] + c.m2 * v[1];
}

export function pairKineticEnergy(c: TwoCarts, v: readonly [number, number]): number {
  return 0.5 * c.m1 * v[0] ** 2 + 0.5 * c.m2 * v[1] ** 2;
}

/** Kinetic energy turned into heat and sound: it depends only on the relative velocity. */
export function collisionLoss(c: TwoCarts): number {
  const reduced = (c.m1 * c.m2) / (c.m1 + c.m2);
  return 0.5 * reduced * (1 - c.restitution ** 2) * (c.u1 - c.u2) ** 2;
}

// ── "Now" in two frames ────────────────────────────────────────────────────

export type TimeRule = "newton" | "einstein";

/**
 * Time t′ that a traveller at βc gives to an event at time `t` (s) and place
 * `x` (light-seconds). Both clocks showed 0 when the traveller passed x = 0.
 */
export function travellerTime(rule: TimeRule, beta: number, t: number, x: number): number {
  if (rule === "newton") return t;
  return (t - beta * x) / Math.sqrt(1 - beta * beta);
}

/** Time t in the home frame of the point `x` on the traveller's line t′ = `now`. */
export function nowLine(rule: TimeRule, beta: number, now: number, x: number): number {
  if (rule === "newton") return now;
  return now * Math.sqrt(1 - beta * beta) + beta * x;
}

// ── A moving clock ─────────────────────────────────────────────────────────

const DAY = 86400;

/** γ − 1 for a speed in m/s, exact also where β² is far below rounding. */
export function gammaMinusOne(speed: number): number {
  const b2 = (speed / SPEED_OF_LIGHT) ** 2;
  const gamma = 1 / Math.sqrt(1 - b2);
  return (gamma * gamma * b2) / (gamma + 1);
}

/** How many seconds pass on resting clocks, beyond 86400, while the moving clock counts one day. */
export function lagPerDay(speed: number): number {
  return DAY * gammaMinusOne(speed);
}

/** Speed (m/s) at which the lag reaches `lag` seconds a day. */
export function speedForLag(lag: number): number {
  const g = lag / DAY;
  // β² = 1 − 1/γ² = g(g + 2)/(1 + g)²
  return SPEED_OF_LIGHT * (Math.sqrt(g * (g + 2)) / (1 + g));
}

// ── How long light takes ───────────────────────────────────────────────────

export type LightTarget = "satellite" | "moon" | "sun";

/** Distance from the Earth's centre or surface as used in the figure, and radius of the target, m. */
export const LIGHT_TARGETS: Readonly<Record<LightTarget, { distance: number; radius: number }>> = {
  /** Geostationary orbit, height above the equator. */
  satellite: { distance: 3.5786e7, radius: 0 },
  moon: { distance: 3.844e8, radius: 1.7374e6 },
  sun: { distance: AU_M, radius: 6.957e8 },
};

export function lightTime(distance: number): number {
  return distance / SPEED_OF_LIGHT;
}

// ── Three centuries of measurements ────────────────────────────────────────

export type LightMethod = "sky" | "wheel" | "mirror" | "electric" | "microwave" | "laser";

export interface LightMeasurement {
  id: string;
  year: number;
  /** Published value, km/s. */
  value: number;
  /** Published uncertainty, km/s; null where the sources used give none. */
  error: number | null;
  method: LightMethod;
}

/**
 * Published values. Bradley: his ratio 10,210 times the Earth's speed, 29.78 km/s
 * today. Foucault: Comptes rendus 55, 501. Cornu, Michelson 1879 (as
 * reduced later) and Newcomb: Encyclopædia Britannica 1911, "Light". Rosa and
 * Dorsey (as corrected later), Michelson 1926, Froome: table after Froome and Essen (Physics FAQ).
 * Essen and Gordon-Smith, Evenson: as published.
 */
export const LIGHT_MEASUREMENTS: readonly LightMeasurement[] = [
  { id: "romer", year: 1676, value: 214_000, error: null, method: "sky" },
  { id: "bradley", year: 1729, value: 304_000, error: null, method: "sky" },
  { id: "fizeau", year: 1849, value: 315_000, error: null, method: "wheel" },
  { id: "foucault", year: 1862, value: 298_000, error: 500, method: "mirror" },
  { id: "cornu", year: 1874, value: 300_400, error: null, method: "wheel" },
  { id: "michelson1879", year: 1879, value: 299_910, error: 50, method: "mirror" },
  { id: "newcomb", year: 1882, value: 299_860, error: 30, method: "mirror" },
  { id: "rosa", year: 1907, value: 299_788, error: 30, method: "electric" },
  { id: "michelson1926", year: 1926, value: 299_796, error: 4, method: "mirror" },
  { id: "essen", year: 1950, value: 299_792.5, error: 3, method: "microwave" },
  { id: "froome", year: 1958, value: 299_792.5, error: 0.1, method: "microwave" },
  { id: "evenson", year: 1972, value: 299_792.4562, error: 0.0011, method: "laser" },
];

const C_KM_S = SPEED_OF_LIGHT / 1000;

/** Published value minus today's fixed value, km/s. */
export function deviationFromC(m: LightMeasurement): number {
  return m.value - C_KM_S;
}

// ── Foucault, 1850: air or water ───────────────────────────────────────────

/** Lengths of the 1850 apparatus, m, as Foucault printed them. */
export const FOUCAULT_1850 = {
  /** Slit to turning mirror. */
  slit: 3,
  /** Turning mirror to fixed mirror, one way. */
  arm: 4,
  /** Part of the arm filled with water. */
  water: 3,
  /** Turning mirror to lens. */
  lens: 1.18,
} as const;

/** Refractive index of water. */
export const WATER_INDEX = 1.333;

export type LightTheory = "waves" | "particles";

/**
 * Time for the way out and back, s. Waves are slower in water by the factor n;
 * in Newton's particle theory light is faster there by the same factor.
 */
export function armTime(path: "air" | "water", theory: LightTheory): number {
  const { arm, water } = FOUCAULT_1850;
  if (path === "air") return (2 * arm) / SPEED_OF_LIGHT;
  const factor = theory === "waves" ? WATER_INDEX : 1 / WATER_INDEX;
  return (2 * (arm - water + water * factor)) / SPEED_OF_LIGHT;
}

/**
 * Shift of the returning image, m, for a mirror at `turns` per second. The
 * mirror turns by ωt while the light is away and the ray by 2ωt; the lens
 * between the mirrors reduces the angle by arm/(arm + lens).
 */
export function imageShift(turns: number, time: number): number {
  const { slit, arm, lens } = FOUCAULT_1850;
  return 2 * (2 * Math.PI * turns * time) * slit * (arm / (arm + lens));
}

/**
 * Speed of light from a rotating-mirror measurement without that lens factor:
 * c = 8π n l r / d, with l the one-way path and d the shift at distance r.
 */
export function speedFromShift(turns: number, path: number, radius: number, shift: number): number {
  return (8 * Math.PI * turns * path * radius) / shift;
}

/**
 * Distance of a flash from the turning mirror, m, `t` seconds after it left.
 * The water stands in the middle of its arm. The flash is back at 0 after `armTime`.
 */
export function flashPosition(path: "air" | "water", theory: LightTheory, t: number): number {
  const { arm, water } = FOUCAULT_1850;
  const total = armTime(path, theory);
  if (t <= 0 || t >= total) return 0;
  const oneWay = t <= total / 2 ? t : total - t;
  if (path === "air") return SPEED_OF_LIGHT * oneWay;
  const lead = (arm - water) / 2;
  const slow = theory === "waves" ? SPEED_OF_LIGHT / WATER_INDEX : SPEED_OF_LIGHT * WATER_INDEX;
  const enter = lead / SPEED_OF_LIGHT;
  const leave = enter + water / slow;
  if (oneWay <= enter) return SPEED_OF_LIGHT * oneWay;
  if (oneWay <= leave) return lead + slow * (oneWay - enter);
  return lead + water + SPEED_OF_LIGHT * (oneWay - leave);
}
