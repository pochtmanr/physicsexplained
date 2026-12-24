/**
 * The Motion Lab's physics: a throw in a vertical plane with quadratic air
 * drag, and a puck sliding freely on a turning disc. Pure maths in SI units.
 *
 * Launch axes: x along the ground from below the launch point, y up from the
 * ground. Turntable: seen from above, y up the page, angles anticlockwise.
 */
import { g_SI } from "@/lib/physics/constants";
import { AIR_DENSITY } from "@/lib/physics/projectile-drag";
import { centrifugalAccel2D, coriolisAccel2D, type Vec2 } from "@/lib/physics/rotating-frame";
import { turnedAxes, turningVelocity } from "@/lib/physics/spinning-platform";
import { airDensityAt } from "@/lib/physics/terminal-fall";

/* ---------------------------------------------------------------- places */

export const GRAVITY_IDS = ["earth", "moon", "mars", "none"] as const;
export type GravityId = (typeof GRAVITY_IDS)[number];
/** m/s². Moon and Mars: NASA fact sheets, as in the mechanics charter. */
export const GRAVITY: Readonly<Record<GravityId, number>> = { earth: g_SI, moon: 1.62, mars: 3.71, none: 0 };

export const AIR_IDS = ["none", "thin", "sea"] as const;
export type AirId = (typeof AIR_IDS)[number];
/** kg/m³. "Thin" is the standard atmosphere 10 km up; "sea" is 20 °C at sea level. */
export const AIR: Readonly<Record<AirId, number>> = { none: 0, thin: airDensityAt(10_000), sea: AIR_DENSITY };

/* ---------------------------------------------------------------- launch */

export interface LaunchSetup {
  /** m/s */
  speed: number;
  /** Degrees above the horizontal; negative is downwards. */
  angle: number;
  /** m above the ground */
  height: number;
  /** kg */
  mass: number;
  /** m; the body faces the air with a disc of this diameter. */
  diameter: number;
  dragCoefficient: number;
  gravity: GravityId;
  air: AirId;
}

export interface FlightSample {
  t: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  ax: number;
  ay: number;
  /** Energy the drag has taken from the body since launch, J. */
  lost: number;
}

export interface Flight {
  /** One sample every `SAMPLE_DT` and the end of the run last. */
  samples: FlightSample[];
  /** Length of the run, s. */
  duration: number;
  /** False when the run was stopped with the body still off the ground. */
  landed: boolean;
}

export const SAMPLE_DT = 0.01;
/** A run is stopped after this long, s. */
export const FLIGHT_MAX = 120;
/** Without gravity most throws never come down; the run is stopped sooner, s. */
export const WEIGHTLESS_MAX = 10;

/** Drag per unit mass and speed squared, 1/m: ½·ρ·C_d·A / m. */
export function dragPerMass(s: LaunchSetup): number {
  const area = (Math.PI * s.diameter ** 2) / 4;
  return (AIR[s.air] * s.dragCoefficient * area) / (2 * s.mass);
}

/** Speed at which drag equals weight, m/s. Infinite without air, 0 without weight. */
export function terminalSpeed(s: LaunchSetup): number {
  const k = dragPerMass(s);
  if (k === 0) return Infinity;
  return Math.sqrt(GRAVITY[s.gravity] / k);
}

type State = readonly [x: number, y: number, vx: number, vy: number, lostPerMass: number];

/** One fourth-order Runge–Kutta step of `h` seconds. Plain numbers: a light body needs over a hundred thousand steps. */
export function rk4([x, y, vx, vy, lost]: State, h: number, g: number, k: number): State {
  const c1 = k * Math.hypot(vx, vy);
  const ax1 = -c1 * vx;
  const ay1 = -g - c1 * vy;
  const vx2 = vx + (ax1 * h) / 2;
  const vy2 = vy + (ay1 * h) / 2;
  const c2 = k * Math.hypot(vx2, vy2);
  const ax2 = -c2 * vx2;
  const ay2 = -g - c2 * vy2;
  const vx3 = vx + (ax2 * h) / 2;
  const vy3 = vy + (ay2 * h) / 2;
  const c3 = k * Math.hypot(vx3, vy3);
  const ax3 = -c3 * vx3;
  const ay3 = -g - c3 * vy3;
  const vx4 = vx + ax3 * h;
  const vy4 = vy + ay3 * h;
  const c4 = k * Math.hypot(vx4, vy4);
  const sixth = h / 6;
  return [
    x + sixth * (vx + 2 * vx2 + 2 * vx3 + vx4),
    y + sixth * (vy + 2 * vy2 + 2 * vy3 + vy4),
    vx + sixth * (ax1 + 2 * ax2 + 2 * ax3 - c4 * vx4),
    vy + sixth * (ay1 + 2 * ay2 + 2 * ay3 - g - c4 * vy4),
    // The power of the drag is k·v³ for each kilogram.
    lost +
      sixth *
        (c1 * (vx * vx + vy * vy) +
          2 * c2 * (vx2 * vx2 + vy2 * vy2) +
          2 * c3 * (vx3 * vx3 + vy3 * vy3) +
          c4 * (vx4 * vx4 + vy4 * vy4)),
  ];
}

function sampleOf(t: number, s: State, g: number, k: number, mass: number): FlightSample {
  const [x, y, vx, vy, lost] = s;
  const c = k * Math.hypot(vx, vy);
  return { t, x, y, vx, vy, ax: -c * vx, ay: -g - c * vy, lost: lost * mass };
}

/** The whole run, from launch to the ground or to the time limit. */
export function simulateLaunch(setup: LaunchSetup): Flight {
  const g = GRAVITY[setup.gravity];
  const k = dragPerMass(setup);
  const angle = (setup.angle * Math.PI) / 180;
  let s: State = [0, setup.height, setup.speed * Math.cos(angle), setup.speed * Math.sin(angle), 0];
  const samples = [sampleOf(0, s, g, k, setup.mass)];
  // On the ground and not leaving it: there is no flight.
  if (setup.height === 0 && (s[3] < 0 || (s[3] <= 1e-12 && g > 0))) return { samples, duration: 0, landed: true };

  const steps = Math.round((g > 0 ? FLIGHT_MAX : WEIGHTLESS_MAX) / SAMPLE_DT);
  for (let n = 0; n < steps; n++) {
    let done = 0;
    while (done < SAMPLE_DT * (1 - 1e-9)) {
      // Strong drag on a light body changes the speed in far less than a sample.
      // The speed may grow by g·h inside the step, so a body at the top of its path counts too.
      const rate = 2 * k * (Math.hypot(s[2], s[3]) + g * SAMPLE_DT);
      const h = Math.min(SAMPLE_DT - done, rate > 0 ? 0.1 / rate : SAMPLE_DT);
      const next = rk4(s, h, g, k);
      if (next[1] < 0) {
        // The ground is crossed inside this step: find the part of it that ends there.
        let lo = 0;
        let hi = h;
        for (let i = 0; i < 45; i++) {
          const mid = (lo + hi) / 2;
          if (rk4(s, mid, g, k)[1] > 0) lo = mid;
          else hi = mid;
        }
        const t = n * SAMPLE_DT + done + hi;
        samples.push({ ...sampleOf(t, rk4(s, hi, g, k), g, k, setup.mass), y: 0 });
        return { samples, duration: t, landed: true };
      }
      s = next;
      done += h;
    }
    samples.push(sampleOf((n + 1) * SAMPLE_DT, s, g, k, setup.mass));
  }
  return { samples, duration: samples[samples.length - 1].t, landed: false };
}

/**
 * The body at time `t`: cubic between samples, with the slopes the samples
 * carry. Where drag brakes a body within a small part of a sample those slopes
 * would throw the cubic far off, so there it is a straight line.
 */
export function flightAt(flight: Flight, t: number): FlightSample {
  const { samples } = flight;
  const last = samples[samples.length - 1];
  if (samples.length === 1 || t >= last.t) return last;
  if (t <= 0) return samples[0];
  const i = Math.min(samples.length - 2, Math.floor(t / SAMPLE_DT + 1e-9));
  const a = samples[i];
  const b = samples[i + 1];
  const h = b.t - a.t;
  const f = Math.min(1, Math.max(0, (t - a.t) / h));
  const mix = (p: number, q: number) => p + f * (q - p);
  const smooth = Math.max(Math.hypot(a.ax, a.ay), Math.hypot(b.ax, b.ay)) * h <= 2 * Math.hypot(b.vx - a.vx, b.vy - a.vy) + 1e-9;
  const cubic = (p: number, dp: number, q: number, dq: number) =>
    !smooth ? mix(p, q) : (1 + 2 * f) * (1 - f) ** 2 * p + f * (1 - f) ** 2 * h * dp + f * f * (3 - 2 * f) * q + f * f * (f - 1) * h * dq;
  return {
    t,
    x: cubic(a.x, a.vx, b.x, b.vx),
    y: Math.max(0, cubic(a.y, a.vy, b.y, b.vy)),
    vx: cubic(a.vx, a.ax, b.vx, b.ax),
    vy: cubic(a.vy, a.ay, b.vy, b.ay),
    ax: mix(a.ax, b.ax),
    ay: mix(a.ay, b.ay),
    lost: mix(a.lost, b.lost),
  };
}

/** About `n` samples spread evenly over the run, for drawing. */
export function thinned(flight: Flight, n = 360): FlightSample[] {
  const { samples } = flight;
  if (samples.length <= n) return samples;
  const last = samples.length - 1;
  return Array.from({ length: n }, (_, i) => samples[Math.round((i * last) / (n - 1))]);
}

/** The forces on the body in one state, N, as vectors. The net force is the sum of the other two. */
export function forcesAt(setup: LaunchSetup, s: Pick<FlightSample, "vx" | "vy">) {
  const c = setup.mass * dragPerMass(setup) * Math.hypot(s.vx, s.vy);
  const weight: Vec2 = { x: 0, y: -setup.mass * GRAVITY[setup.gravity] };
  const drag: Vec2 = { x: -c * s.vx || 0, y: -c * s.vy || 0 };
  return { weight, drag, net: { x: weight.x + drag.x, y: weight.y + drag.y } };
}

/** Kinetic energy plus m·g·(height above the ground), J. */
export function mechanicalEnergy(setup: LaunchSetup, s: Pick<FlightSample, "y" | "vx" | "vy">): number {
  return setup.mass * ((s.vx ** 2 + s.vy ** 2) / 2 + GRAVITY[setup.gravity] * s.y);
}

export interface LaunchReadings {
  time: number;
  range: number;
  /** Greatest height above the ground, and when. */
  peak: number;
  peakTime: number;
  impactSpeed: number;
  terminal: number;
  /** Energy lost to the air, J, and as a share of the energy at launch. */
  lost: number;
  lostShare: number;
  landed: boolean;
}

export function launchReadings(setup: LaunchSetup, flight: Flight): LaunchReadings {
  const { samples } = flight;
  const first = samples[0];
  const last = samples[samples.length - 1];
  let peak = { t: 0, y: first.y };
  if (first.vy > 0) {
    const i = samples.findIndex((s) => s.vy <= 0);
    if (i < 0) peak = last;
    else {
      const a = samples[i - 1];
      const b = samples[i];
      peak = flightAt(flight, a.t + ((b.t - a.t) * a.vy) / (a.vy - b.vy));
    }
  }
  const energy = mechanicalEnergy(setup, first);
  return {
    time: flight.duration,
    range: last.x,
    peak: peak.y,
    peakTime: peak.t,
    impactSpeed: Math.hypot(last.vx, last.vy),
    terminal: terminalSpeed(setup),
    lost: last.lost,
    lostShare: energy > 0 ? last.lost / energy : 0,
    landed: flight.landed,
  };
}

/* ------------------------------------------------------------- turntable */

export const SENSE_IDS = ["ccw", "cw"] as const;
export type SenseId = (typeof SENSE_IDS)[number];

export interface TurntableSetup {
  /** Radius of the disc, m. */
  disc: number;
  /** Distance from the axis at which the puck is let go, m. */
  start: number;
  /** Speed given to the puck as measured on the disc, m/s. 0 is letting go. */
  push: number;
  /** Direction of the push on the disc: 0° straight out, 90° anticlockwise, 180° to the axis. */
  heading: number;
  /** Spin rate, rad/s, never negative. */
  spin: number;
  sense: SenseId;
}

/** The run stops after this many turns, or this many seconds, if the puck is still on the disc. */
export const TURNS_MAX = 3;
export const SLIDE_MAX = 30;

/** Spin as a signed angular velocity, rad/s, positive anticlockwise. */
export function signedSpin(s: Pick<TurntableSetup, "spin" | "sense">): number {
  return s.sense === "cw" ? -s.spin || 0 : s.spin;
}

export interface Slide {
  /** Where the puck starts, the same from outside and on the disc. */
  from: Vec2;
  /** Its velocity seen from outside: the push plus the velocity of the disc under it. */
  velocity: Vec2;
  omega: number;
  duration: number;
  /** True when the run ends at the rim. */
  leaves: boolean;
}

export function slideOf(s: TurntableSetup): Slide {
  const omega = signedSpin(s);
  const angle = (s.heading * Math.PI) / 180;
  const from = { x: s.start, y: 0 };
  const clean = (v: number) => (Math.abs(v) < 1e-12 ? 0 : v);
  const velocity = {
    x: clean(s.push * Math.cos(angle)),
    y: clean(s.push * Math.sin(angle) + omega * s.start),
  };
  const limit = Math.min(SLIDE_MAX, s.spin > 0 ? (TURNS_MAX * 2 * Math.PI) / s.spin : SLIDE_MAX);
  const v2 = velocity.x ** 2 + velocity.y ** 2;
  // |from + v t| = disc
  const b = from.x * velocity.x;
  const rim = v2 > 0 ? (-b + Math.sqrt(b * b + v2 * (s.disc ** 2 - s.start ** 2))) / v2 : Infinity;
  return { from, velocity, omega, duration: Math.min(rim, limit), leaves: rim <= limit };
}

export interface SlideState {
  /** Seen from outside. */
  outside: Vec2;
  /** Seen from the disc, whose axes have turned with it. */
  onDisc: Vec2;
  discVelocity: Vec2;
  /** Fictitious forces for each kilogram, on the disc's axes, m/s². */
  centrifugal: Vec2;
  coriolis: Vec2;
  /** Angle the disc has turned, rad. */
  turned: number;
}

export function slideAt(slide: Slide, t: number): SlideState {
  const { from, velocity, omega } = slide;
  const outside = { x: from.x + velocity.x * t, y: from.y + velocity.y * t };
  const onDisc = turnedAxes(outside, omega * t);
  const discVelocity = turningVelocity(omega, outside, velocity, t);
  return {
    outside,
    onDisc,
    discVelocity,
    centrifugal: centrifugalAccel2D({ omegaZ: omega }, onDisc),
    coriolis: coriolisAccel2D({ omegaZ: omega }, discVelocity),
    turned: omega * t,
  };
}

export interface SlideReadings {
  time: number;
  leaves: boolean;
  /** Constant speed seen from outside, m/s. */
  outsideSpeed: number;
  /** Speed on the disc at the end of the run, m/s. */
  endSpeed: number;
  rimSpeed: number;
  turns: number;
  /** Centrifugal acceleration at the start, m/s². */
  startCentrifugal: number;
  startCoriolis: number;
}

export function slideReadings(s: TurntableSetup, slide: Slide): SlideReadings {
  const start = slideAt(slide, 0);
  const end = slideAt(slide, slide.duration);
  const size = (v: Vec2) => Math.hypot(v.x, v.y);
  return {
    time: slide.duration,
    leaves: slide.leaves,
    outsideSpeed: size(slide.velocity),
    endSpeed: size(end.discVelocity),
    rimSpeed: s.spin * s.disc,
    turns: (s.spin * slide.duration) / (2 * Math.PI),
    startCentrifugal: size(start.centrifugal),
    startCoriolis: size(start.coriolis),
  };
}
