/**
 * Maths behind the dictionary figures for the two postulates, the light clock,
 * time dilation, relative simultaneity and the Lorentz transformation.
 * Speeds are shares of c unless a name says otherwise.
 */
import { SPEED_OF_LIGHT } from "@/lib/physics/constants";
import { gamma } from "./types";

// ---- Light from a moving source ----

/** Arrival times over `distance` of two things sent at the same moment, one from a source at rest and one from a source that moves at `source` (a share of `speed`). */
export function sourceRace(distance: number, speed: number, source: number, addsSourceSpeed: boolean) {
  const moving = addsSourceSpeed ? speed * (1 + source) : speed;
  return { fromRest: distance / speed, movingSpeed: moving, fromMoving: distance / moving };
}

/**
 * De Sitter's argument. A star circles with speed u and period P at distance D.
 * If its light travelled at c + ku, light sent at orbital phase φ would arrive at
 * φ − F cos 2πφ (in periods), with the fold F = k(u/c)(D/c)/P, to first order in u/c.
 */
export function starFold(k: number, orbitBeta: number, lightYears: number, periodDays: number): number {
  return (k * orbitBeta * lightYears * 365.25) / periodDays;
}

/** Arrival, in periods, of light sent at phase `phase`. */
export const starArrival = (phase: number, fold: number): number => phase - fold * Math.cos(2 * Math.PI * phase);

/** Speed of the star towards us at phase `phase`, as a share of its orbital speed. */
export const starRadialSpeed = (phase: number): number => Math.cos(2 * Math.PI * phase);

/** The largest number of places on the orbit from which light arrives together. */
export function starImages(fold: number): number {
  if (2 * Math.PI * Math.abs(fold) <= 1) return 1;
  const n = 720;
  const reach = Math.ceil(Math.abs(fold)) + 1;
  let most = 1;
  for (let i = 0; i < 48; i++) {
    const at = (i + 0.37) / 48;
    let hits = 0;
    let before = starArrival(-reach, fold) - at;
    for (let j = 1; j <= 2 * reach * n; j++) {
      const now = starArrival(-reach + j / n, fold) - at;
      if (now * before < 0) hits++;
      before = now;
    }
    most = Math.max(most, hits);
  }
  return most;
}

// ---- A light clock lying along its motion ----

/**
 * One tick in the frame where the clock moves, in units of (mirror distance at rest)/c.
 * With `contracted` false the mirrors keep their full distance, which is not what happens.
 */
export function lyingClock(beta: number, contracted: boolean) {
  const length = contracted ? 1 / gamma(beta) : 1;
  const out = length / (1 - beta);
  const back = length / (1 + beta);
  return { length, out, back, total: out + back };
}

/** One tick of the same clock standing across its motion: 2γ in the same units. */
export const standingClockTick = (beta: number): number => 2 * gamma(beta);

// ---- Slow clocks ----

/** γ − 1, exact at every speed: subtracting 1 from γ would lose all digits at everyday speeds. */
export function gammaExcess(beta: number): number {
  const root = Math.sqrt(1 - beta * beta);
  return (beta * beta) / (root * (1 + root));
}

/** The first correction of the expansion of γ at low speed. */
export const gammaExcessSlow = (beta: number): number => (beta * beta) / 2;

/** What a moving clock falls behind while `seconds` pass in our frame: t(1 − 1/γ). */
export function clockLag(beta: number, seconds: number): number {
  return (seconds * gammaExcess(beta)) / (1 + gammaExcess(beta));
}

/** Mean life of a muon at rest, s (Particle Data Group). */
export const MUON_MEAN_LIFE = 2.197e-6;

/** Frisch and Smith, one run: muons in an hour on Mount Washington and near sea level, the drop between the two stations in metres, and the mean speed for the effective γ of 8.4 they worked out. */
export const MOUNT_WASHINGTON = { height: 1907, top: 568, bottom: 412, gamma: 8.4 } as const;

/** Muons per hour left after a descent of `drop` metres, when their clocks are slowed by `slowing` (1: not slowed). */
export function muonsLeft(drop: number, slowing: number): number {
  const beta = Math.sqrt(1 - 1 / MOUNT_WASHINGTON.gamma ** 2);
  const flight = drop / (beta * SPEED_OF_LIGHT);
  return MOUNT_WASHINGTON.top * Math.exp(-flight / (slowing * MUON_MEAN_LIFE));
}

/** Time of the whole descent in the frame of the ground, s. */
export function muonDescentTime(): number {
  return MOUNT_WASHINGTON.height / (Math.sqrt(1 - 1 / MOUNT_WASHINGTON.gamma ** 2) * SPEED_OF_LIGHT);
}

// ---- Two frames, with x in light-seconds and t in seconds ----

export interface PlaneEvent {
  t: number;
  x: number;
}

/** The Lorentz rule for S′ moving at β along +x, in units where c = 1. */
export function boostEvent({ t, x }: PlaneEvent, beta: number): PlaneEvent {
  const g = gamma(beta);
  return { t: g * (t - beta * x), x: g * (x - beta * t) };
}

/** The Galilean rule in the same units. */
export const shiftEvent = ({ t, x }: PlaneEvent, beta: number): PlaneEvent => ({ t, x: x - beta * t });

/** t² − x²: positive for timelike pairs, negative for spacelike ones. */
export const eventInterval = ({ t, x }: PlaneEvent): number => t * t - x * x;

export type Separation = "timelike" | "lightlike" | "spacelike";
export function separation(event: PlaneEvent): Separation {
  const s = eventInterval(event);
  return Math.abs(s) < 1e-9 ? "lightlike" : s > 0 ? "timelike" : "spacelike";
}

/** Speed of S′, a share of c, for which an event is simultaneous with the origin; null when no frame does it. */
export const simultaneousSpeed = ({ t, x }: PlaneEvent): number | null =>
  Math.abs(t) < Math.abs(x) ? t / x : null;
