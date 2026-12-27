/**
 * Maths of the figures made for the dictionary articles internal-energy,
 * state-function, thermodynamic-system and enthalpy. React-free, SI units.
 * Signs as in the whole branch: Q into the system, W by the system, ΔU = Q − W.
 */
import { R_GAS } from "./calorimetry";
import { firstLaw, type FirstLawAccount } from "./first-law";
import { GAMMA_GASES, cvOverR, type GammaGas } from "./gas-gamma";
import { CUP, CUP_BASE_AREA, cupLosses, sampleRun } from "./heat-transfer";
import { vapourPressure } from "./phase-diagram";
import { START, alongLeg, energyChange, gasState, rectangleCycle, straightLeg, type Ledger } from "./pv-paths";
import { ZERO_CELSIUS_K, latentHeatOfVaporisation } from "./water-saturation";

// ── internal-energy: where the energy of a gas sits ─────────────────────────

export type EnergyGas = Exclude<GammaGas, "hydrogen">;

export interface EnergyShares {
  /** Flight of the molecules, J/mol. */
  translation: number;
  /** Tumbling, J/mol. */
  rotation: number;
  /** Vibration above its lowest level, J/mol. */
  vibration: number;
  total: number;
  /** Heat capacity at constant volume, J/(mol·K). */
  cv: number;
}

/**
 * Internal energy of one mole of a dilute gas at T, counted from molecules at
 * rest in their lowest level. Rotation is classical, which is good for N₂ and
 * CO₂ at every temperature where they are gases; vibration is quantised.
 */
export function gasEnergyShares(gas: EnergyGas, T: number): EnergyShares {
  if (T <= 0) throw new RangeError("temperature must be positive (kelvin)");
  const translation = 1.5 * R_GAS * T;
  const rotation = gas === "helium" ? 0 : R_GAS * T;
  const vibration = GAMMA_GASES[gas].vibrations.reduce((sum, theta) => sum + (R_GAS * theta) / Math.expm1(theta / T), 0);
  return { translation, rotation, vibration, total: translation + rotation + vibration, cv: R_GAS * cvOverR(gas, T) };
}

// ── state-function: running totals round a cycle ────────────────────────────

/** The cycle: one mole of monatomic gas between 10 and 25 L, 249 and 100 kPa. */
export function lapLoop(forward: boolean) {
  return rectangleCycle(START.V, 0.025, gasState(300, 0.025).P, START.P, forward);
}

/** Totals of Q and W since the start, and U − U(A), after `laps` laps (fractions allowed). */
export function lapTotals(laps: number, forward: boolean): Ledger {
  const loop = lapLoop(forward);
  const legs = loop.map((a, i) => straightLeg(a, loop[(i + 1) % 4]));
  const whole = Math.floor(laps + 1e-9);
  const net = legs.reduce((s, l) => s + l.W, 0);
  const sum: Ledger = { W: whole * net, Q: whole * net, dU: 0 };
  let part = Math.max(0, laps - whole) * 4;
  for (let i = 0; i < 4 && part > 1e-9; i++, part -= 1) {
    const f = Math.min(1, part);
    const here = straightLeg(loop[i], alongLeg(loop[i], loop[(i + 1) % 4], f));
    sum.W += here.W;
    sum.Q += here.Q;
  }
  sum.dU = energyChange(loop[0], lapState(laps, forward));
  return sum;
}

/** State of the gas after `laps` laps. */
export function lapState(laps: number, forward: boolean) {
  const loop = lapLoop(forward);
  const walked = ((laps % 1) + 1e-12) * 4;
  const i = Math.min(3, Math.floor(walked));
  return alongLeg(loop[i], loop[(i + 1) % 4], Math.min(1, walked - i));
}

// ── thermodynamic-system: the same hot water in three vessels ───────────────

export type Vessel = "open" | "closed" | "flask";
export const VESSELS: readonly Vessel[] = ["open", "closed", "flask"];

export const HOT_WATER = { massKg: CUP.waterMass, startC: 90, roomC: 20, hours: 3, humidity: 0.5 } as const;

/**
 * Heat loss of the flask per kelvin, W/K: that of a half-litre flask whose
 * water cools from 95 °C to 70 °C in six hours in a room at 20 °C.
 */
export const FLASK_LOSS = (0.5 * CUP.c * Math.log(75 / 50)) / (6 * 3600);

const ROOM = { roomC: HOT_WATER.roomC, emissivity: 0.9, airSpeed: 0 } as const;
/** Gas constant of water vapour, J/(kg·K). */
const R_VAPOUR = R_GAS / 0.018015;
/** Air near the cup: density × specific heat, J/(m³·K), and (α/D)^(2/3) for vapour in air. */
const AIR_RHO_CP = 1.1 * 1007;
const LEWIS = Math.pow(0.85, 2 / 3);

/** Water that evaporates from the open cup, kg/s, by the analogy of heat and mass transfer. */
export function evaporationRate(waterC: number): number {
  const density = (c: number) => vapourPressure("water", c + ZERO_CELSIUS_K) / (R_VAPOUR * (c + ZERO_CELSIUS_K));
  const drive = density(waterC) - HOT_WATER.humidity * density(ROOM.roomC);
  const h = cupLosses(waterC, ROOM).h;
  return Math.max(0, (h / (AIR_RHO_CP * LEWIS)) * CUP_BASE_AREA * drive);
}

export interface VesselFlow {
  /** Heat through the walls (and lid), W. */
  heat: number;
  /** Energy carried off by vapour, W. */
  vapour: number;
  /** Matter leaving, kg/s. */
  matter: number;
}

export function vesselFlow(vessel: Vessel, waterC: number): VesselFlow {
  if (vessel === "flask") return { heat: FLASK_LOSS * (waterC - ROOM.roomC), vapour: 0, matter: 0 };
  const heat = cupLosses(waterC, ROOM).total;
  if (vessel === "closed") return { heat, vapour: 0, matter: 0 };
  const matter = evaporationRate(waterC);
  return { heat, vapour: matter * latentHeatOfVaporisation(waterC + ZERO_CELSIUS_K), matter };
}

export interface VesselRun {
  dt: number;
  /** Temperature of the water at each sample, °C. */
  tempC: number[];
  /** Mass of the water at each sample, kg. */
  massKg: number[];
}

/** The water cooling for `HOT_WATER.hours`, by the midpoint rule. */
export function vesselRun(vessel: Vessel, steps = 360): VesselRun {
  const dt = (HOT_WATER.hours * 3600) / steps;
  const tempC: number[] = [HOT_WATER.startC];
  const massKg: number[] = [HOT_WATER.massKg];
  let T: number = HOT_WATER.startC;
  let m: number = HOT_WATER.massKg;
  for (let i = 0; i < steps; i++) {
    const a = vesselFlow(vessel, T);
    const b = vesselFlow(vessel, T - (0.5 * dt * (a.heat + a.vapour)) / (m * CUP.c));
    T -= (dt * (b.heat + b.vapour)) / (m * CUP.c);
    m -= dt * b.matter;
    tempC.push(T);
    massKg.push(m);
  }
  return { dt, tempC, massKg };
}

export function vesselAt(run: VesselRun, hours: number): { tempC: number; massKg: number } {
  return { tempC: sampleRun(run.tempC, run.dt, hours * 3600), massKg: sampleRun(run.massKg, run.dt, hours * 3600) };
}

// ── thermodynamic-system: where the boundary is drawn ───────────────────────

export type Boundary = "water" | "heater" | "everything";
export const BOUNDARIES: readonly Boundary[] = ["water", "heater", "everything"];

/** A battery drives a heater in a well-insulated cup of water. */
export const HEATER_RIG = { powerW: 40, waterKg: 0.2, startC: 20 } as const;

/**
 * Heat, work and ΔU after `seconds`, for the system inside the chosen
 * boundary. The energy that leaves the battery is the same each time; what it
 * is called depends on the boundary. Losses and the heater's own heat capacity
 * are left out.
 */
export function boundaryAccount(boundary: Boundary, seconds: number): FirstLawAccount {
  const E = HEATER_RIG.powerW * seconds;
  if (boundary === "water") return firstLaw(E, 0);
  if (boundary === "heater") return firstLaw(0, E === 0 ? 0 : -E);
  return firstLaw(0, 0);
}

export function rigTemperature(seconds: number): number {
  return HEATER_RIG.startC + (HEATER_RIG.powerW * seconds) / (HEATER_RIG.waterKg * CUP.c);
}

// ── enthalpy: carbon burnt in one step or two ───────────────────────────────

/** Standard enthalpies of formation at 298.15 K, J/mol (CODATA, in the NIST WebBook). */
export const FORMATION_H = { carbonMonoxide: -110_530, carbonDioxide: -393_510 } as const;
export const STANDARD_K = 298.15;
/** Molar mass of carbon, g/mol. */
export const CARBON_G_PER_MOL = 12.011;

export type BurnStep = "direct" | "first" | "second";

/** Change of the moles of gas for one mole of carbon: C + ½O₂ → CO makes half a mole. */
const GAS_CHANGE: Readonly<Record<BurnStep, number>> = { direct: 0, first: 0.5, second: -0.5 };

export interface Burn {
  /** Enthalpy change = heat taken in at constant pressure, J. */
  dH: number;
  /** Work done in making room, P·ΔV, J. */
  work: number;
  dU: number;
}

/** One reaction at 298.15 K and constant pressure, for `grams` of carbon. */
export function burnCarbon(step: BurnStep, grams: number): Burn {
  const n = grams / CARBON_G_PER_MOL;
  const molar =
    step === "direct"
      ? FORMATION_H.carbonDioxide
      : step === "first"
        ? FORMATION_H.carbonMonoxide
        : FORMATION_H.carbonDioxide - FORMATION_H.carbonMonoxide;
  const dH = n * molar;
  const work = n * GAS_CHANGE[step] * R_GAS * STANDARD_K;
  return { dH, work, dU: dH - work };
}

