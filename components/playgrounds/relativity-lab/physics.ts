/**
 * The physics of the two benches. SI units; no React, no pixels.
 *
 * Frames bench: S is the platform, S′ the train, moving at +β along x; the
 * platform observer stands at x = 0, the passenger sits at x′ = 0, and they
 * pass at t = t′ = 0. The strikes lie at (∓D/2, ∓T/2), so in every frame each
 * observer is midway between the two places where the strikes happened.
 *
 * Clock bench: every length is in metres and every time is that of the frame
 * the picture is drawn in.
 */
import { SPEED_OF_LIGHT } from "@/lib/physics/constants";
import { galileanBoost, galileanBoostInverse } from "@/lib/physics/relativity/galilean";
import { contractedLength } from "@/lib/physics/relativity/length-contraction";
import { interval, inverseLorentz, lorentzTransform } from "@/lib/physics/relativity/lorentz";
import { gammaExcess, movingClockLoss } from "@/lib/physics/relativity/lorentz-factor";
import { contractedArm, roundTripAcross } from "@/lib/physics/relativity/michelson-morley";
import { gamma } from "@/lib/physics/relativity/types";

export const C = SPEED_OF_LIGHT;

export const THEORY_IDS = ["einstein", "galileo"] as const;
export type TheoryId = (typeof THEORY_IDS)[number];

export interface Event {
  t: number;
  x: number;
}

export type FrameId = "platform" | "train";
export type StrikeId = "a" | "b";
export const STRIKE_IDS = ["a", "b"] as const;

/** One event with its coordinates in both frames. */
export type InBoth = Record<FrameId, Event>;

export interface FramesSetup {
  beta: number;
  /** Distance between the strikes on the platform, m. */
  separation: number;
  /** Time from strike A to strike B on the platform, as metres of light travel (cΔt). */
  delay: number;
  theory: TheoryId;
}

/* --------------------------------------------------------- transformation */

export function toTrain(e: Event, beta: number, theory: TheoryId): Event {
  return theory === "galileo" ? galileanBoost(e.t, e.x, beta * C) : lorentzTransform(e.t, e.x, beta);
}

export function toPlatform(e: Event, beta: number, theory: TheoryId): Event {
  return theory === "galileo" ? galileanBoostInverse(e.t, e.x, beta * C) : inverseLorentz(e.t, e.x, beta);
}

/** p = γβ without losing digits near β = 1: the variable of lorentz-factor.ts. */
export function gammaBetaOf(beta: number): number {
  return beta / Math.sqrt((1 - beta) * (1 + beta));
}

/** γ − 1, exact at both ends of the range. */
export function excessOf(beta: number): number {
  return gammaExcess(gammaBetaOf(beta));
}

/** By how much a clock moving at β falls behind in `dt`. */
export function lossOf(dt: number, beta: number): number {
  return movingClockLoss(dt, gammaBetaOf(beta));
}

/** Factor by which moving lengths shrink under the theory. */
export function shrink(beta: number, theory: TheoryId): number {
  return theory === "galileo" ? 1 : contractedLength(1, beta);
}

/**
 * Light leaves event `e` at c both ways, in a frame where the observer moves
 * as x = vt. Returns the event where it reaches the observer.
 */
export function meeting(e: Event, v: number): Event {
  const gap = e.x - v * e.t;
  const t = gap >= 0 ? (e.x + C * e.t) / (C + v) : (C * e.t - e.x) / (C - v);
  return { t, x: v * t };
}

/* --------------------------------------------------------------- interval */

export type IntervalKind = "same" | "timelike" | "lightlike" | "spacelike";

/** s² = (cΔt)² − Δx² between two events, m². */
export function intervalOf(a: Event, b: Event): number {
  return interval(b.t - a.t, b.x - a.x, 0, 0);
}

export function kindOf(a: Event, b: Event): IntervalKind {
  const size = (C * (b.t - a.t)) ** 2 + (b.x - a.x) ** 2;
  if (size < 1e-12) return "same";
  const s2 = intervalOf(a, b);
  if (Math.abs(s2) <= 1e-9 * size) return "lightlike";
  return s2 > 0 ? "timelike" : "spacelike";
}

export type OrderId = "together" | "aFirst" | "bFirst";

/** Which event comes first. Differences at the level of rounding count as none. */
export function orderOf(a: Event, b: Event): OrderId {
  const ahead = C * (b.t - a.t);
  if (Math.abs(ahead) <= 1e-9 * Math.max(1, Math.abs(b.x - a.x))) return "together";
  return ahead > 0 ? "aFirst" : "bFirst";
}

/* ------------------------------------------------------------- frames run */

export interface FramesRun {
  setup: FramesSetup;
  strikes: Record<StrikeId, InBoth>;
  /** Light of each strike reaches the platform observer and the passenger. */
  seen: Record<FrameId, Record<StrikeId, InBoth>>;
  /** The run, in seconds: both pictures are shown at this reading of their own clocks. */
  start: number;
  end: number;
}

/** Quiet time before the first strike and after the last arrival, as a share of the run. */
const LEAD = 0.08;

export function framesRun(setup: FramesSetup): FramesRun {
  const { beta, separation, delay, theory } = setup;
  const both = (platform: Event): InBoth => ({ platform, train: toTrain(platform, beta, theory) });
  const a = both({ t: -delay / 2 / C, x: -separation / 2 });
  const b = both({ t: delay / 2 / C, x: separation / 2 });
  // Worked out on the platform, where light moves at c in either theory, then carried over.
  const seenAt = (v: number) => ({ a: both(meeting(a.platform, v)), b: both(meeting(b.platform, v)) });
  const seen = { platform: seenAt(0), train: seenAt(beta * C) };
  const times = [a, b, seen.platform.a, seen.platform.b, seen.train.a, seen.train.b].flatMap((e) => [e.platform.t, e.train.t]);
  const first = Math.min(...times);
  const last = Math.max(...times);
  const lead = Math.max((last - first) * LEAD, 30 / C);
  return { setup, strikes: { a, b }, seen, start: first - lead, end: last + lead };
}

/** Where a mark fixed to `home` at rest coordinate `x0` is, at time t in the picture of `frame`. */
export function markX(setup: FramesSetup, x0: number, home: FrameId, frame: FrameId, t: number): number {
  if (home === frame) return x0;
  const v = (home === "train" ? 1 : -1) * setup.beta * C;
  return x0 * shrink(setup.beta, setup.theory) + v * t;
}

export interface Flash {
  /** Middle of the light sphere and its radius, in the frame of the picture. */
  x: number;
  r: number;
}

/**
 * The light of a strike at time t in the picture of `frame`, or null before it.
 * In both of Einstein's pictures the sphere stays centred where the strike
 * happened. In Galileo's train picture its centre is carried back at v, so its
 * edges move at c − v and c + v.
 */
export function flashAt(run: FramesRun, strike: StrikeId, frame: FrameId, t: number): Flash | null {
  const e = run.strikes[strike][frame];
  if (t < e.t) return null;
  const drift = run.setup.theory === "galileo" && frame === "train" ? -run.setup.beta * C : 0;
  return { x: e.x + drift * (t - e.t), r: C * (t - e.t) };
}

/* ------------------------------------------------------------ light clock */

/** Distance between the mirrors of each clock, m. */
export const ARM = 1.5;
/** One tick of a clock at rest: light goes to the far mirror and back, s. */
export const TICK = (2 * ARM) / C;
/** Length of the run in ticks of the clock at rest. */
export const RUN_TICKS = 5;

export interface LyingClock {
  /** Length of the arm in the picture, m. */
  arm: number;
  /** Time of the leg along +x and of the leg back, s. */
  out: number;
  back: number;
  period: number;
}

/** The arm along the motion. `v` is the velocity of the clock with its sign. */
export function lyingClock(v: number, contracted: boolean): LyingClock {
  const arm = contracted ? contractedArm(ARM, v / C) : ARM;
  const out = arm / (C - v);
  const back = arm / (C + v);
  return { arm, out, back, period: out + back };
}

/** Tick of the arm across the motion: the light climbs at √(c² − v²). */
export function uprightPeriod(v: number): number {
  return roundTripAcross(ARM, v / C);
}

export interface UprightState {
  /** Position of the clock and height of the light above the lower mirror, m. */
  x: number;
  y: number;
  /** Ticks so far, whole and part. */
  ticks: number;
}

export function uprightAt(t: number, v: number): UprightState {
  const ticks = t / uprightPeriod(v);
  const part = ticks - Math.floor(ticks);
  return { x: v * t, y: ARM * (1 - Math.abs(1 - 2 * part)), ticks };
}

export interface LyingState {
  /** Position of the light, m. */
  x: number;
  leg: "out" | "back";
  ticks: number;
}

export function lyingAt(t: number, v: number, clock: LyingClock): LyingState {
  const whole = Math.floor(t / clock.period);
  const since = t - whole * clock.period;
  const from = v * whole * clock.period;
  if (since <= clock.out) return { x: from + C * since, leg: "out", ticks: whole + since / clock.period };
  return { x: from + C * clock.out - C * (since - clock.out), leg: "back", ticks: whole + since / clock.period };
}

/** Whole ticks done; a tick completed at this very moment counts in spite of rounding. */
export function wholeTicks(ticks: number): number {
  return Math.floor(ticks + 1e-9);
}

export const CLOCK_IDS = ["a", "b"] as const;
export type ClockId = (typeof CLOCK_IDS)[number];

export interface ClockSetup {
  clockBeta: number;
  /** The clock whose frame the picture is drawn in. */
  rest: ClockId;
  /** Show the arm that lies along the motion. */
  lying: boolean;
  contracted: boolean;
}

/** Velocity of a clock in the picture: B passes A at +β; seen from B, A passes at −β. */
export function clockVelocity(setup: ClockSetup, id: ClockId): number {
  if (id === setup.rest) return 0;
  return (id === "b" ? 1 : -1) * setup.clockBeta * C;
}

export interface ClockReadings {
  gamma: number;
  /** Tick of the moving clock, by its upright arm and by its lying one, s. */
  upright: number;
  lying: LyingClock;
  /** Legs of the lying arm in the order: first away from, then towards the start of the motion. */
  withMotion: number;
  againstMotion: number;
  /** How far the moving clock falls behind in a day of the clock at rest, s. */
  lossPerDay: number;
}

export function clockReadings(setup: ClockSetup): ClockReadings {
  const v = setup.clockBeta * C;
  const lying = lyingClock(v, setup.contracted);
  return {
    gamma: gamma(setup.clockBeta),
    upright: uprightPeriod(v),
    lying,
    withMotion: lying.out,
    againstMotion: lying.back,
    lossPerDay: lossOf(86400, setup.clockBeta),
  };
}
