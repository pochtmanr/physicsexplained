/**
 * Dictionary: quasi-static process — a gas squeezed by a piston that moves at
 * a constant speed into a closed, insulated cylinder.
 *
 * The first push sends a pressure step (a weak shock) down the cylinder. It
 * bounces off the far wall, comes back to the piston, and so on. Between the
 * steps the gas is uniform, so the whole run is a chain of exact shock jumps
 * for an ideal gas of constant γ. Every jump, at the piston or at the wall,
 * changes the velocity of the gas by the piston speed u, so one formula serves
 * for all of them:
 *
 *   S = (γ+1)/4·u + √([(γ+1)/4·u]² + a²)   speed of the step into the gas ahead
 *   P′/P = 1 + γ·u·S/a²,  ρ′/ρ = S/(S − u)
 *
 * With L the distance from piston to wall when a step sets out, it needs the
 * time L/S to cross. For u ≪ a both pressures close on the adiabat P·V^γ.
 * SI units. React-free.
 */
import { adiabaticWork } from "@/lib/physics/thermodynamics/processes";

export interface PistonRun {
  /** Piston speed, m/s. */
  speed: number;
  /** Length of the gas column at the start and at the end, m. */
  length: number;
  endLength: number;
  /** Pressure (Pa) and speed of sound (m/s) at the start. */
  P0: number;
  a0: number;
  gamma: number;
}

/** One crossing of the cylinder by a pressure step. */
export interface Crossing {
  /** Times at which the step sets out and arrives (or the piston stops), s. */
  t0: number;
  t1: number;
  /** True when it runs from the piston to the wall. */
  outward: boolean;
  /** Pressure and density (relative to the start) ahead of and behind it. */
  ahead: { P: number; rho: number };
  behind: { P: number; rho: number };
  /** Speed relative to the gas ahead, m/s. */
  S: number;
}

/** Jump across a step that changes the velocity of the gas by u. */
export function pressureStep(P: number, rho: number, a: number, u: number, gamma: number) {
  const b = ((gamma + 1) / 4) * u;
  const S = b + Math.sqrt(b * b + a * a);
  const P2 = P * (1 + (gamma * u * S) / (a * a));
  const rho2 = (rho * S) / (S - u);
  return { S, P: P2, rho: rho2, a: a * Math.sqrt((P2 / P) * (rho / rho2)) };
}

/** All crossings from the start until the piston stops. */
export function pistonCrossings(run: PistonRun): Crossing[] {
  const { speed: u, length, endLength, P0, a0, gamma } = run;
  if (u <= 0 || endLength <= 0 || endLength >= length) throw new RangeError("the piston must move inwards");
  const tEnd = (length - endLength) / u;
  const out: Crossing[] = [];
  let t = 0;
  let state = { P: P0, rho: 1, a: a0 };
  let outward = true;
  while (t < tEnd * (1 - 1e-12)) {
    const next = pressureStep(state.P, state.rho, state.a, u, gamma);
    const t1 = t + (length - u * t) / next.S;
    out.push({
      t0: t,
      t1: Math.min(t1, tEnd),
      outward,
      ahead: { P: state.P, rho: state.rho },
      behind: { P: next.P, rho: next.rho },
      S: next.S,
    });
    state = next;
    t = t1;
    outward = !outward;
  }
  return out;
}

/** What the gas looks like at time t: two uniform regions with the step between. */
export function pistonState(run: PistonRun, crossings: readonly Crossing[], t: number) {
  const L = run.length - run.speed * t;
  const c = crossings.find((x) => t <= x.t1) ?? crossings[crossings.length - 1];
  const start = run.length - run.speed * c.t0;
  // Distance of the step from the wall. Outward it runs through gas at rest;
  // on the way back through gas that comes towards the wall at u.
  const s = c.outward ? start - c.S * (t - c.t0) : (c.S - run.speed) * (t - c.t0);
  const step = Math.min(L, Math.max(0, s));
  return {
    length: L,
    /** Distance of the step from the far wall, m. */
    step,
    atPiston: c.outward ? c.behind : c.ahead,
    atWall: c.outward ? c.ahead : c.behind,
  };
}

/** Work done on the gas per unit area of piston, J/m²: exact, and for an infinitely slow piston. */
export function pistonWork(run: PistonRun, crossings: readonly Crossing[]): { actual: number; slow: number } {
  const actual = crossings.reduce((sum, c) => {
    const P = c.outward ? c.behind.P : c.ahead.P;
    return sum + P * run.speed * (c.t1 - c.t0);
  }, 0);
  return { actual, slow: -adiabaticWork(run.P0, run.length, run.endLength, run.gamma) };
}
