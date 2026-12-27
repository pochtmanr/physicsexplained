/**
 * The Cycle bench: one ideal gas taken round a closed loop of four legs.
 * Every leg is reversible, so its heat, work and entropy follow from its two ends.
 * Signs: Q is heat into the gas, W is work done by the gas, ΔU = Q − W.
 *
 * SI units throughout. No React.
 */
import { carnotEfficiency } from "@/lib/physics/thermodynamics/carnot";
import { dsIsobaric, dsIsochoric, dsIsothermal } from "@/lib/physics/thermodynamics/entropy";
import { DIATOMIC, MONATOMIC, R_GAS, adiabaticWork, isothermalWork } from "@/lib/physics/thermodynamics/processes";
import { fridgeCOPCarnot } from "@/lib/physics/thermodynamics/refrigeration";

export const CYCLE_IDS = ["carnot", "otto", "stirling", "brayton", "rectangle"] as const;
export type CycleId = (typeof CYCLE_IDS)[number];

export const DIRECTION_IDS = ["engine", "fridge"] as const;
export type DirectionId = (typeof DIRECTION_IDS)[number];

export const WORKING_IDS = ["monatomic", "diatomic"] as const;
export type WorkingId = (typeof WORKING_IDS)[number];

export type LegKind = "isothermal" | "adiabatic" | "isochoric" | "isobaric";

/** Lowest pressure of every loop, Pa. It sets the size of the volumes; heat and work do not depend on it. */
export const LOWEST_PRESSURE = 1e5;

export interface CycleSetup {
  cycle: CycleId;
  direction: DirectionId;
  working: WorkingId;
  /** Highest and lowest temperature the gas reaches, K. */
  tHot: number;
  tCold: number;
  /** Volume ratio: of an isotherm (Carnot, Stirling), of the compression (Otto, Brayton), of an isobar (rectangle). */
  ratio: number;
  /** Amount of gas, mol. */
  amount: number;
}

export interface GasState {
  /** Pressure, Pa. */
  P: number;
  /** Volume, m³. */
  V: number;
  /** Temperature, K. */
  T: number;
  /** Entropy above the lowest of the loop, J/K. */
  S: number;
}

export interface Exchange {
  Q: number;
  W: number;
  dU: number;
  dS: number;
}

export interface Leg extends Exchange {
  kind: LegKind;
  from: GasState;
  to: GasState;
}

export interface Cycle {
  gamma: number;
  /** Molar heat capacity at constant volume, J/(mol·K). */
  cv: number;
  amount: number;
  legs: readonly [Leg, Leg, Leg, Leg];
  sum: Exchange;
  /** Heat taken in and heat given out, summed over the legs; both positive, J. */
  heatIn: number;
  heatOut: number;
}

export function workingGas(id: WorkingId): { gamma: number; cv: number } {
  const { gamma, cv } = id === "monatomic" ? MONATOMIC : DIATOMIC;
  return { gamma, cv };
}

/** What a reversible leg exchanges between two states of the same gas. */
export function exchange(kind: LegKind, from: GasState, to: GasState, amount: number, gas: { gamma: number; cv: number }): Exchange {
  const { gamma, cv } = gas;
  const dU = kind === "isothermal" ? 0 : amount * cv * (to.T - from.T);
  switch (kind) {
    case "isothermal": {
      const W = isothermalWork(amount, from.T, from.V, to.V);
      return { Q: W, W, dU, dS: dsIsothermal(amount, from.V, to.V) };
    }
    case "adiabatic":
      return { Q: 0, W: adiabaticWork(from.P, from.V, to.V, gamma), dU, dS: 0 };
    case "isochoric":
      return { Q: dU, W: 0, dU, dS: dsIsochoric(amount, cv, from.T, to.T) };
    case "isobaric": {
      const W = from.P * (to.V - from.V);
      return { Q: dU + W, W, dU, dS: dsIsobaric(amount, cv + R_GAS, from.T, to.T) };
    }
  }
}

/** Largest ratio for which the loop still runs clockwise between these temperatures. */
export function ratioLimit(setup: Pick<CycleSetup, "cycle" | "working" | "tHot" | "tCold">): number {
  const x = setup.tHot / setup.tCold;
  const { gamma } = workingGas(setup.working);
  if (setup.cycle === "otto" || setup.cycle === "brayton") return x ** (1 / (gamma - 1));
  if (setup.cycle === "rectangle") return x;
  return Infinity;
}

/** The corners as an engine passes them, volumes in units of the smallest, and the leg that leaves each. */
function corners(setup: CycleSetup): { T: number; V: number; leg: LegKind }[] {
  const { cycle, tHot, tCold, ratio: r } = setup;
  const { gamma } = workingGas(setup.working);
  const x = tHot / tCold;
  switch (cycle) {
    case "carnot": {
      const stretch = x ** (1 / (gamma - 1));
      return [
        { T: tHot, V: 1, leg: "isothermal" },
        { T: tHot, V: r, leg: "adiabatic" },
        { T: tCold, V: r * stretch, leg: "isothermal" },
        { T: tCold, V: stretch, leg: "adiabatic" },
      ];
    }
    case "otto": {
      const rise = r ** (gamma - 1);
      return [
        { T: tCold, V: r, leg: "adiabatic" },
        { T: tCold * rise, V: 1, leg: "isochoric" },
        { T: tHot, V: 1, leg: "adiabatic" },
        { T: tHot / rise, V: r, leg: "isochoric" },
      ];
    }
    case "stirling":
      return [
        { T: tHot, V: 1, leg: "isothermal" },
        { T: tHot, V: r, leg: "isochoric" },
        { T: tCold, V: r, leg: "isothermal" },
        { T: tCold, V: 1, leg: "isochoric" },
      ];
    case "brayton": {
      const rise = r ** (gamma - 1);
      return [
        { T: tCold, V: r, leg: "adiabatic" },
        { T: tCold * rise, V: 1, leg: "isobaric" },
        { T: tHot, V: x / rise, leg: "adiabatic" },
        { T: tHot / rise, V: (r * x) / rise, leg: "isobaric" },
      ];
    }
    case "rectangle":
      return [
        { T: tCold, V: 1, leg: "isochoric" },
        { T: tHot / r, V: 1, leg: "isobaric" },
        { T: tHot, V: r, leg: "isochoric" },
        { T: tCold * r, V: r, leg: "isobaric" },
      ];
  }
}

export function buildCycle(setup: CycleSetup): Cycle {
  const gas = workingGas(setup.working);
  const { amount } = setup;
  const shape = corners(setup);
  const lowest = Math.min(...shape.map((c) => c.T / c.V));
  const unit = (amount * R_GAS * lowest) / LOWEST_PRESSURE;
  let S = 0;
  const states: GasState[] = shape.map((c, i) => {
    const V = c.V * unit;
    if (i > 0) {
      const before = shape[i - 1];
      S += amount * (gas.cv * Math.log(c.T / before.T) + R_GAS * Math.log(c.V / before.V));
    }
    return { T: c.T, V, P: (amount * R_GAS * c.T) / V, S };
  });
  const floor = Math.min(...states.map((s) => s.S));
  for (const s of states) s.S -= floor;

  const path = shape.map((c, i) => ({ kind: c.leg, from: states[i], to: states[(i + 1) % 4] }));
  // A fridge runs the same loop the other way, from the same first corner.
  const run = setup.direction === "engine" ? path : path.map((_, i) => path[3 - i]).map(({ kind, from, to }) => ({ kind, from: to, to: from }));
  const legs = run.map((leg) => ({ ...leg, ...exchange(leg.kind, leg.from, leg.to, amount, gas) })) as unknown as Cycle["legs"];
  return { ...gas, amount, legs, sum: total(legs), ...heats(legs) };
}

export function total(parts: readonly Exchange[]): Exchange {
  return parts.reduce<Exchange>((a, b) => ({ Q: a.Q + b.Q, W: a.W + b.W, dU: a.dU + b.dU, dS: a.dS + b.dS }), { Q: 0, W: 0, dU: 0, dS: 0 });
}

function heats(legs: readonly Exchange[]) {
  return {
    heatIn: legs.reduce((a, l) => a + Math.max(0, l.Q), 0),
    heatOut: legs.reduce((a, l) => a + Math.max(0, -l.Q), 0),
  };
}

/** The state a share `s` of the way along a leg. Entropy grows evenly with `s`. */
export function alongLeg(leg: Leg, s: number, amount: number): GasState {
  const { kind, from, to } = leg;
  const between = (a: number, b: number) => a * (b / a) ** s;
  const S = from.S + (to.S - from.S) * s;
  if (kind === "isochoric") {
    const T = between(from.T, to.T);
    return { T, V: from.V, P: (amount * R_GAS * T) / from.V, S };
  }
  const V = between(from.V, to.V);
  // T is a power of V on each of these legs, so it moves by equal factors too.
  const T = between(from.T, to.T);
  return { T, V, P: (amount * R_GAS * T) / V, S };
}

export interface CycleMoment {
  /** The leg under way, 0 to 3, and the share of it done. */
  index: number;
  done: number;
  state: GasState;
  /** Exchanged since the start of the round. */
  soFar: Exchange;
}

/** The gas at a share 0 to 1 of the round; each leg takes a quarter. */
export function cycleAt(cycle: Cycle, share: number): CycleMoment {
  const place = Math.min(1, Math.max(0, share)) * 4;
  const index = Math.min(3, Math.floor(place));
  const done = place - index;
  const leg = cycle.legs[index];
  const state = alongLeg(leg, done, cycle.amount);
  return {
    index,
    done,
    state,
    soFar: total([...cycle.legs.slice(0, index), exchange(leg.kind, leg.from, state, cycle.amount, cycle)]),
  };
}

export interface CycleReadings {
  /** Net work done by the gas in a round, J: positive for an engine. */
  work: number;
  heatIn: number;
  heatOut: number;
  /** W/Q_in of an engine; null for a fridge. */
  efficiency: number | null;
  /** 1 − T_c/T_h. */
  limit: number;
  /** Heat drawn from the cold body per joule of work. Only the reversed Carnot loop takes all its heat at T_c. */
  cop: number | null;
  copLimit: number;
  /**
   * Entropy made in a round when the heat comes from one body at T_h and goes
   * to one at T_c, J/K. Null for a reversed loop that such a pair cannot drive.
   */
  made: number | null;
}

export function cycleReadings(setup: CycleSetup, cycle: Cycle): CycleReadings {
  const { tHot, tCold, direction } = setup;
  const { heatIn, heatOut, sum } = cycle;
  const engine = direction === "engine";
  const carnot = setup.cycle === "carnot";
  return {
    work: sum.W,
    heatIn,
    heatOut,
    efficiency: engine ? sum.W / heatIn : null,
    limit: carnotEfficiency(tHot, tCold),
    cop: !engine && carnot ? heatIn / -sum.W : null,
    copLimit: fridgeCOPCarnot(tHot, tCold),
    made: engine ? heatOut / tCold - heatIn / tHot : carnot ? heatOut / tHot - heatIn / tCold : null,
  };
}
