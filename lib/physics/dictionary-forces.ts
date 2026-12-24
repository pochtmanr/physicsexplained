/**
 * Maths of the dictionary figures for force, mass, inertia, Newton's laws and
 * the normal force. No rendering; SI units, angles in radians.
 */
import { EARTH_RADIUS_M, GM_EARTH_SI, g_SI } from "./constants";
import { quadraticDrag } from "./friction";
import { personInLift } from "./newtons-laws";
import { AIR_DENSITY, DRAG_BALLS } from "./projectile-drag";
import { FRICTION_PAIRS, frictionAgainstPush, levelNormal } from "./static-kinetic";
import { rampAcceleration } from "./straight-line";

// ── Force: four laws of force ──────────────────────────────────────────────

export type ForceLawId = "gravity" | "spring" | "drag" | "friction";

/** Stiffness of the spring in the figure, N/m. */
export const SPRING_STIFFNESS = 40;
/** Mass of the wooden block that is pushed, kg. */
export const PUSHED_MASS = 2;

export interface ForceLaw {
  /** Size of the force, N, at a value of the quantity it depends on. */
  force: (x: number) => number;
  min: number;
  max: number;
  start: number;
  step: number;
  /** Top of the force axis, N. */
  forceMax: number;
  /** Decimals and unit of the quantity. */
  digits: number;
  unit: string;
}

const baseball = DRAG_BALLS.baseball;
const wood = FRICTION_PAIRS.wood;

export const FORCE_LAWS: Readonly<Record<ForceLawId, ForceLaw>> = {
  // The Earth's pull on 1 kg, against the distance from its centre in Earth radii.
  gravity: {
    force: (r) => GM_EARTH_SI / (r * EARTH_RADIUS_M) ** 2,
    min: 1, max: 6, start: 2, step: 0.05, forceMax: 11, digits: 2, unit: "R",
  },
  // A spring's pull against its stretch in metres.
  spring: {
    force: (x) => SPRING_STIFFNESS * x,
    min: 0, max: 0.5, start: 0.2, step: 0.01, forceMax: 22, digits: 2, unit: "m",
  },
  // The air's drag on a baseball against its speed.
  drag: {
    force: (v) => quadraticDrag(v, AIR_DENSITY, baseball.dragCoefficient, (Math.PI * baseball.diameter ** 2) / 4),
    min: 0, max: 50, start: 20, step: 1, forceMax: 2.5, digits: 0, unit: "m/s",
  },
  // Friction on a 2 kg wooden block on wood against the push on it.
  friction: {
    force: (push) => frictionAgainstPush(push, levelNormal(PUSHED_MASS), wood.muStatic, wood.muKinetic),
    min: 0, max: 20, start: 6, step: 0.1, forceMax: 11, digits: 1, unit: "N",
  },
};

/** The push at which the wooden block starts to slide, N. */
export const SLIP_PUSH = wood.muStatic * levelNormal(PUSHED_MASS);

// ── Mass: the inertial balance ─────────────────────────────────────────────

/** Stiffness of the springs that hold the seat, N/m. */
export const SEAT_STIFFNESS = 1000;
/** Mass of the empty seat, kg. */
export const SEAT_MASS = 20;

/** Period of the seat with a person of mass `mass` in it, s: T = 2π√((m + m₀)/k). */
export function seatPeriod(mass: number, k = SEAT_STIFFNESS, seat = SEAT_MASS): number {
  return 2 * Math.PI * Math.sqrt((mass + seat) / k);
}

/** The mass that a measured period stands for, kg. */
export function massFromPeriod(period: number, k = SEAT_STIFFNESS, seat = SEAT_MASS): number {
  return k * (period / (2 * Math.PI)) ** 2 - seat;
}

/** Exact step of the oscillation x″ = −ω²x over `dt`; a new ω bends the motion from where it is. */
export function stepOscillator(state: { x: number; v: number }, omega: number, dt: number): { x: number; v: number } {
  const c = Math.cos(omega * dt);
  const s = Math.sin(omega * dt);
  return { x: state.x * c + (state.v / omega) * s, v: state.v * c - state.x * omega * s };
}

// ── Inertia: Galileo's two slopes ──────────────────────────────────────────

/** Height from which the ball is let go, m. */
export const TRACK_HEIGHT = 1;
/** Angle of the first slope. */
export const FIRST_SLOPE = Math.PI / 6;

export interface TrackState {
  /** Speed, m/s. */
  speed: number;
  /** Height above the lowest point, m. */
  height: number;
  /** Horizontal position; 0 is the foot of the first slope, m. */
  x: number;
  /** Distance covered on the second slope, m. */
  along: number;
}

/** Speed at the foot of the first slope, m/s: √(10gh/7) for a rolling solid ball. */
export function footSpeed(height = TRACK_HEIGHT, angle = FIRST_SLOPE): number {
  return Math.sqrt((2 * rampAcceleration("ball", angle) * height) / Math.sin(angle));
}

/** Time from the release to the foot of the first slope, s. */
export function footTime(height = TRACK_HEIGHT, angle = FIRST_SLOPE): number {
  return footSpeed(height, angle) / rampAcceleration("ball", angle);
}

/** Time from the foot to the highest point on a second slope of angle `rise`; endless when it is level. */
export function climbTime(rise: number): number {
  return rise > 0 ? footSpeed() / rampAcceleration("ball", rise) : Infinity;
}

/** Distance covered on the second slope before the ball stops, m. */
export function climbDistance(rise: number): number {
  return rise > 0 ? TRACK_HEIGHT / Math.sin(rise) : Infinity;
}

/**
 * A solid ball that rolls without slipping down the first slope and up the
 * second, nothing lost at the bend. After its highest point it is held there.
 */
export function ballOnTrack(t: number, rise: number): TrackState {
  const t1 = footTime();
  const a1 = rampAcceleration("ball", FIRST_SLOPE);
  const length = TRACK_HEIGHT / Math.sin(FIRST_SLOPE);
  if (t < t1) {
    const left = length - 0.5 * a1 * t * t;
    return { speed: a1 * t, height: left * Math.sin(FIRST_SLOPE), x: -left * Math.cos(FIRST_SLOPE), along: 0 };
  }
  const v0 = footSpeed();
  const a2 = rise > 0 ? rampAcceleration("ball", rise) : 0;
  const s = Math.min(t - t1, climbTime(rise));
  const along = v0 * s - 0.5 * a2 * s * s;
  return { speed: Math.max(0, v0 - a2 * s), height: along * Math.sin(rise), x: along * Math.cos(rise), along };
}

// ── Newton's laws: a collision through a spring buffer ─────────────────────

/** Mass of the cart that arrives, kg, its speed, m/s, and the moment of contact, s. */
export const CART_A_MASS = 1;
export const CART_A_SPEED = 1;
export const CONTACT_START = 0.6;

export interface CollisionState {
  /** Displacement of each cart from where it is at first contact, m. */
  xA: number;
  xB: number;
  vA: number;
  vB: number;
  /** Force on each cart, N: equal and opposite. */
  forceOnA: number;
  forceOnB: number;
  /** How far the buffer is squeezed, m. */
  squeeze: number;
}

/** How long the buffer pushes, s: half a period of the two carts on the spring. */
export function contactTime(massB: number, stiffness: number, massA = CART_A_MASS): number {
  const reduced = (massA * massB) / (massA + massB);
  return Math.PI * Math.sqrt(reduced / stiffness);
}

/** Largest force during the contact, N. */
export function peakForce(massB: number, stiffness: number, massA = CART_A_MASS, v0 = CART_A_SPEED): number {
  return v0 * Math.sqrt((stiffness * massA * massB) / (massA + massB));
}

/** Two carts at time t: A arrives at v0, B stands still, and an ideal spring buffer acts between them. */
export function buffered(t: number, massB: number, stiffness: number): CollisionState {
  const mA = CART_A_MASS;
  const v0 = CART_A_SPEED;
  const total = mA + massB;
  const vCentre = (mA * v0) / total;
  const s = t - CONTACT_START;
  const tau = contactTime(massB, stiffness);
  if (s <= 0) return { xA: v0 * s, xB: 0, vA: v0, vB: 0, forceOnA: 0, forceOnB: 0, squeeze: 0 };
  if (s >= tau) {
    const vA = ((mA - massB) / total) * v0;
    const vB = ((2 * mA) / total) * v0;
    const centre = vCentre * tau;
    return { xA: centre + vA * (s - tau), xB: centre + vB * (s - tau), vA, vB, forceOnA: 0, forceOnB: 0, squeeze: 0 };
  }
  const omega = Math.PI / tau;
  const squeeze = (v0 / omega) * Math.sin(omega * s);
  const closing = v0 * Math.cos(omega * s);
  const force = stiffness * squeeze;
  return {
    xA: vCentre * s + (massB / total) * squeeze,
    xB: vCentre * s - (mA / total) * squeeze,
    vA: vCentre + (massB / total) * closing,
    vB: vCentre - (mA / total) * closing,
    forceOnA: -force || 0,
    forceOnB: force,
    squeeze,
  };
}

// ── Normal force: three ways to change it ──────────────────────────────────

export type NormalCaseId = "slope" | "lift" | "hand";

export interface NormalCase {
  /** Mass on the surface, kg. */
  mass: number;
  /** Normal force, N, at a value of the quantity that is changed. */
  normal: (x: number) => number;
  min: number;
  max: number;
  start: number;
  step: number;
  /** Top of the force axis, N. */
  forceMax: number;
  digits: number;
  unit: string;
}

/** The surface pushes only as hard as it must, and never pulls. */
const atLeastZero = (n: number) => Math.max(0, n);

export const NORMAL_CASES: Readonly<Record<NormalCaseId, NormalCase>> = {
  // Slope in degrees: N = mg cos θ.
  slope: {
    mass: 10, normal: (deg) => 10 * g_SI * Math.cos((deg * Math.PI) / 180),
    min: 0, max: 90, start: 30, step: 1, forceMax: 120, digits: 0, unit: "°",
  },
  // Acceleration of a lift, up positive: N = m(g + a).
  lift: {
    mass: 70, normal: (a) => personInLift(70, a).forces.find((f) => f.key === "normal")!.y,
    min: -12, max: 4, start: 2.5, step: 0.1, forceMax: 1100, digits: 1, unit: "m/s²",
  },
  // A hand pressing down (positive) or lifting (negative): N = mg + P.
  hand: {
    mass: 10, normal: (push) => atLeastZero(10 * g_SI + push),
    min: -120, max: 100, start: 40, step: 1, forceMax: 220, digits: 0, unit: "N",
  },
};
