import { g_SI } from "./constants";
import { smallAngleOmega } from "./pendulum";

/**
 * Motion as a path in the plane of position (across) and velocity (up).
 *
 * Because the velocity is the rate of change of the position, a point above
 * the horizontal axis always moves right and a point below it always moves
 * left. Nothing here has to enforce that: it follows from x' = v.
 */
export interface PhasePoint {
  /** Position: rad for the pendulum, cm for the spring. */
  x: number;
  /** Velocity: rad/s for the pendulum, cm/s for the spring. */
  v: number;
}

/** A path sampled every `dt` seconds from t = 0. */
export interface PhasePath {
  dt: number;
  points: readonly PhasePoint[];
}

/** Time between samples, s. Short enough for every setting of the figures. */
export const PATH_DT = 1 / 240;

/** Acceleration as a function of the state. */
type Acceleration = (x: number, v: number) => number;

/** One fourth-order Runge–Kutta step of x' = v, v' = a(x, v). */
function rk4({ x, v }: PhasePoint, a: Acceleration, h: number): PhasePoint {
  const a1 = a(x, v);
  const v2 = v + (h / 2) * a1;
  const a2 = a(x + (h / 2) * v, v2);
  const v3 = v + (h / 2) * a2;
  const a3 = a(x + (h / 2) * v2, v3);
  const v4 = v + h * a3;
  const a4 = a(x + h * v3, v4);
  return {
    x: x + (h / 6) * (v + 2 * v2 + 2 * v3 + v4),
    v: v + (h / 6) * (a1 + 2 * a2 + 2 * a3 + a4),
  };
}

function follow(start: PhasePoint, a: Acceleration, duration: number): PhasePath {
  const points = [start];
  const steps = Math.ceil(duration / PATH_DT);
  for (let i = 0; i < steps; i++) points.push(rk4(points[i]!, a, PATH_DT));
  return { dt: PATH_DT, points };
}

/** The state at time `t`, between two samples. Held at the ends. */
export function stateOnPath({ dt, points }: PhasePath, t: number): PhasePoint {
  const at = Math.min(Math.max(t / dt, 0), points.length - 1);
  const i = Math.min(Math.floor(at), Math.max(0, points.length - 2));
  const from = points[i]!;
  const to = points[i + 1] ?? from;
  const f = at - i;
  return { x: from.x + f * (to.x - from.x), v: from.v + f * (to.v - from.v) };
}

// ---- Pendulum ----

/**
 * Path of a frictionless pendulum on a rigid rod: θ'' = −(g/L) sin θ. The
 * angle is positive to the right (anticlockwise) and is not wrapped, so it
 * counts whole turns.
 */
export function pendulumPath(
  start: PhasePoint,
  L: number,
  duration: number,
  g: number = g_SI,
): PhasePath {
  return follow(start, (x) => -(g / L) * Math.sin(x), duration);
}

/** An angle brought into the range −π to π. Straight up counts as +π. */
export function wrapAngle(angle: number): number {
  const turns = Math.ceil(angle / (2 * Math.PI) - 0.5);
  return angle - turns * 2 * Math.PI;
}

/**
 * Energy of the pendulum as a share of the energy it needs to stand upright,
 * 2mgL. Below 1 it swings, above 1 it goes over the top, and 1 is the
 * separatrix. Mass cancels.
 */
export function energyShare({ x, v }: PhasePoint, L: number, g: number = g_SI): number {
  return (v / (2 * smallAngleOmega(L, g))) ** 2 + Math.sin(x / 2) ** 2;
}

/**
 * Speed at angle `theta` on the curve of this energy share, rad/s, or null
 * where the pendulum does not have the energy to be.
 */
export function speedOnCurve(
  theta: number,
  share: number,
  L: number,
  g: number = g_SI,
): number | null {
  const left = share - Math.sin(theta / 2) ** 2;
  return left < 0 ? null : 2 * smallAngleOmega(L, g) * Math.sqrt(left);
}

/** The largest angle of a swing with this energy share (below 1), rad. */
export function turningAngle(share: number): number {
  return 2 * Math.asin(Math.sqrt(Math.min(1, share)));
}

export type PendulumMotion = "rest" | "swing" | "balance" | "over" | "overBack";

/** What a pendulum started in this state will do. */
export function pendulumMotion(start: PhasePoint, L: number, g: number = g_SI): PendulumMotion {
  const share = energyShare(start, L, g);
  if (share < 1e-12) return "rest";
  if (Math.abs(share - 1) < 1e-9) return "balance";
  if (share < 1) return "swing";
  return start.v > 0 ? "over" : "overBack";
}

// ---- Mass on a spring, with friction or with a drive of its own ----

/**
 * - `friction`: x'' = −ω₀²x − cω₀x'. Critical damping is at c = 2.
 * - `selfDriven`: the van der Pol oscillator, x'' = −ω₀²x + cω₀(1 − x²/a²)x'.
 *   It is pushed along while |x| < a and held back beyond that.
 */
export type OscillatorKind = "friction" | "selfDriven";

export interface Oscillator {
  kind: OscillatorKind;
  /** Strength of the friction or the drive, no unit. 0 is the plain spring. */
  strength: number;
  /** Natural angular frequency ω₀, rad/s */
  omega0: number;
  /** The distance a at which the drive turns into friction, cm. Default 1. */
  width?: number;
}

/** Acceleration of the mass, cm/s². */
export function oscillatorAcceleration(
  { x, v }: PhasePoint,
  { kind, strength, omega0, width = 1 }: Oscillator,
): number {
  const friction = kind === "friction" ? 1 : (x / width) ** 2 - 1;
  return -omega0 * omega0 * x - strength * omega0 * friction * v;
}

export function oscillatorPath(
  start: PhasePoint,
  oscillator: Oscillator,
  duration: number,
): PhasePath {
  return follow(start, (x, v) => oscillatorAcceleration({ x, v }, oscillator), duration);
}

/** Energy of `state` divided by the energy of `reference`, for the same mass and spring. */
export function springEnergyRatio(
  state: PhasePoint,
  reference: PhasePoint,
  omega0: number,
): number {
  const energy = ({ x, v }: PhasePoint) => v * v + (omega0 * x) ** 2;
  return energy(state) / energy(reference);
}

/**
 * The one closed curve every path of a self-driven oscillator ends on, as one
 * full turn of points. Empty when there is none.
 */
export function limitCycle(oscillator: Oscillator): PhasePoint[] {
  if (oscillator.kind !== "selfDriven" || oscillator.strength <= 0) return [];
  const a: Acceleration = (x, v) => oscillatorAcceleration({ x, v }, oscillator);
  // The cycle always reaches close to 2a, so a start there settles quickly.
  let p: PhasePoint = { x: 2 * (oscillator.width ?? 1), v: 0 };
  const period = (2 * Math.PI) / oscillator.omega0;
  for (let t = 0; t < 12 * period; t += PATH_DT) p = rk4(p, a, PATH_DT);
  // Record from one rightmost point to the next.
  const turn: PhasePoint[] = [];
  let recording = false;
  for (let t = 0; t < 8 * period; t += PATH_DT) {
    const next = rk4(p, a, PATH_DT);
    if (p.v > 0 && next.v <= 0) {
      if (recording) return turn;
      recording = true;
    }
    if (recording) turn.push(next);
    p = next;
  }
  return turn;
}

export type OscillatorPattern = "loops" | "spiral" | "direct" | "limitCycle";

/** The shape the paths of this oscillator make. */
export function oscillatorPattern({ kind, strength }: Oscillator): OscillatorPattern {
  if (strength <= 0) return "loops";
  if (kind === "selfDriven") return "limitCycle";
  return strength < 2 ? "spiral" : "direct";
}
