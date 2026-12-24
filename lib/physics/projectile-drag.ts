/**
 * A thrown ball with quadratic air drag, followed in time, beside the same
 * throw without air. Pure maths: SI units, +x forward, +y up, angles in
 * radians, launch and landing at the same height.
 *
 * Drag ½·ρ·C_d·A·v² acts against the velocity. It equals the weight at the
 * terminal speed v_t, so its size per unit mass is g·(v/v_t)², and v_t is the
 * only property of the ball that matters.
 */
import { G_EARTH, position, timeOfFlight, velocity } from "./projectile";

export interface DragBall {
  /** Mass, kg. */
  mass: number;
  /** Diameter, m. */
  diameter: number;
  /** Typical drag coefficient of the ball at the speeds of a throw. */
  dragCoefficient: number;
  /** Terminal speed in air at sea level, m/s, rounded from the three above. */
  terminal: number;
  /** The launch speed used for this ball, m/s. */
  speed: number;
}

/** Air at sea level and 20 °C, kg/m³. */
export const AIR_DENSITY = 1.204;

/**
 * Typical values. The baseball and the table tennis ball have the terminal
 * speeds used in the dictionary figures (projectile-range-scene.tsx).
 */
export const DRAG_BALLS = {
  shot: { mass: 7.26, diameter: 0.12, dragCoefficient: 0.5, terminal: 145, speed: 14 },
  baseball: { mass: 0.145, diameter: 0.074, dragCoefficient: 0.35, terminal: 40, speed: 45 },
  tableTennis: { mass: 0.0027, diameter: 0.04, dragCoefficient: 0.45, terminal: 9, speed: 25 },
} as const satisfies Record<string, DragBall>;
export type DragBallKey = keyof typeof DRAG_BALLS;

/** v_t = √(2mg / (ρ·C_d·A)) for a sphere. */
export function terminalSpeedOf(ball: Pick<DragBall, "mass" | "diameter" | "dragCoefficient">): number {
  const area = (Math.PI * ball.diameter ** 2) / 4;
  return Math.sqrt((2 * ball.mass * G_EARTH) / (AIR_DENSITY * ball.dragCoefficient * area));
}

/** Drag as a multiple of the weight: (v/v_t)². */
export function dragToWeight(speed: number, terminal: number): number {
  return (speed / terminal) ** 2;
}

export interface FlightState {
  t: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

/** Time step of the numerical flight, s. */
const DT = 0.01;

/** One fourth-order Runge-Kutta step of `h` seconds; k = g/v_t². */
function step(s: FlightState, h: number, k: number): FlightState {
  const accel = (vx: number, vy: number) => {
    const drag = k * Math.hypot(vx, vy);
    return { ax: -drag * vx, ay: -G_EARTH - drag * vy };
  };
  const a = accel(s.vx, s.vy);
  const v2 = { x: s.vx + (a.ax * h) / 2, y: s.vy + (a.ay * h) / 2 };
  const b = accel(v2.x, v2.y);
  const v3 = { x: s.vx + (b.ax * h) / 2, y: s.vy + (b.ay * h) / 2 };
  const c = accel(v3.x, v3.y);
  const v4 = { x: s.vx + c.ax * h, y: s.vy + c.ay * h };
  const d = accel(v4.x, v4.y);
  return {
    t: s.t + h,
    x: s.x + (h / 6) * (s.vx + 2 * v2.x + 2 * v3.x + v4.x),
    y: s.y + (h / 6) * (s.vy + 2 * v2.y + 2 * v3.y + v4.y),
    vx: s.vx + (h / 6) * (a.ax + 2 * b.ax + 2 * c.ax + d.ax),
    vy: s.vy + (h / 6) * (a.ay + 2 * b.ay + 2 * c.ay + d.ay),
  };
}

/**
 * The flight through air from launch to landing, one state every 0.01 s and
 * the landing itself last. A level or downward launch lands at once.
 */
export function dragFlight(speed: number, angle: number, terminal: number): FlightState[] {
  const k = G_EARTH / terminal ** 2;
  let s: FlightState = { t: 0, x: 0, y: 0, vx: speed * Math.cos(angle), vy: speed * Math.sin(angle) };
  const states = [s];
  if (s.vy <= 0) return states;
  for (;;) {
    const next = step(s, DT, k);
    if (next.y > 0) {
      states.push(next);
      s = next;
      continue;
    }
    // The ground is crossed inside this step: shorten it until it ends there.
    let lo = 0;
    let hi = DT;
    for (let i = 0; i < 40; i++) {
      const mid = (lo + hi) / 2;
      if (step(s, mid, k).y > 0) lo = mid;
      else hi = mid;
    }
    states.push({ ...step(s, hi, k), y: 0 });
    return states;
  }
}

/** The state at time `t`, between the stored ones; the landing after the end. */
export function stateAtTime(states: readonly FlightState[], t: number): FlightState {
  const last = states[states.length - 1];
  if (t >= last.t) return last;
  const i = Math.min(states.length - 2, Math.max(0, Math.floor(t / DT + 1e-9)));
  const a = states[i];
  const b = states[i + 1];
  const f = Math.min(1, Math.max(0, (t - a.t) / (b.t - a.t)));
  const mix = (p: number, q: number) => p + f * (q - p);
  return { t, x: mix(a.x, b.x), y: mix(a.y, b.y), vx: mix(a.vx, b.vx), vy: mix(a.vy, b.vy) };
}

/** The same throw without air at time `t`, resting where it lands. */
export function vacuumState(speed: number, angle: number, t: number): FlightState {
  const end = Math.min(t, timeOfFlight(speed, angle));
  const p = position(end, speed, angle);
  const v = velocity(end, speed, angle);
  return { t: end, x: p.x, y: Math.max(0, p.y), vx: v.x, vy: v.y };
}

/** Horizontal distance from launch to landing in air, m. */
export function dragRange(speed: number, angle: number, terminal: number): number {
  const states = dragFlight(speed, angle, terminal);
  return states[states.length - 1].x;
}

/** How steeply the ball comes down, as an angle below the horizontal, rad. */
export function descentAngle(states: readonly FlightState[]): number {
  const { vx, vy } = states[states.length - 1];
  return Math.atan2(-vy, vx);
}

/** The launch angle that carries farthest in air, rad. The range has a single peak. */
export function bestDragAngle(speed: number, terminal: number): number {
  let lo = 0;
  let hi = Math.PI / 2;
  while (hi - lo > 1e-4) {
    const a = lo + (hi - lo) / 3;
    const b = hi - (hi - lo) / 3;
    if (dragRange(speed, a, terminal) < dragRange(speed, b, terminal)) lo = a;
    else hi = b;
  }
  return (lo + hi) / 2;
}
