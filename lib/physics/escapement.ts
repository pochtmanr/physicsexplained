import { smallAnglePeriod } from "./pendulum";

/**
 * A deadbeat (Graham) escapement.
 *
 * Lengths are in units of the escape wheel's radius, measured from the
 * wheel's centre with y upwards; angles are in radians. The wheel turns
 * clockwise. The anchor turns with the pendulum about a pivot straight above
 * the wheel, and its angle is positive when the bob is on the right, which
 * pushes the left (entry) pallet down among the teeth and lifts the right
 * (exit) one.
 *
 * The pallets stand on the tangents from the pivot to the wheel, so a tooth
 * meets them head-on. Their locking faces are arcs about the pivot: the
 * anchor can swing on without moving the wheel. Their impulse faces are the
 * path of the tooth tip as seen from the anchor, so contact is exact.
 */
export interface Vec {
  x: number;
  y: number;
}

const DEG = Math.PI / 180;

export const TEETH = 15;
/** Angle from one tooth to the next. */
export const PITCH = (2 * Math.PI) / TEETH;
/** Half the angle the anchor spans at the wheel: 3½ teeth in all. */
const HALF_SPAN = (3.5 * PITCH) / 2;
/** Height of the anchor's pivot above the wheel's centre. */
export const PIVOT_Y = 1 / Math.cos(HALF_SPAN);

/** Angle the wheel turns while a tooth pushes a pallet. */
export const IMPULSE_TURN = 9.5 * DEG;
/** Angle it then turns freely, until the next tooth is caught. */
export const DROP_TURN = PITCH / 2 - IMPULSE_TURN;

/** Swing of the anchor and pendulum to either side. Larger than in a real clock. */
export const SWING = 7 * DEG;
/** Anchor angle before the middle at which a tooth is released. */
export const UNLOCK_AT = 2.5 * DEG;
/** Anchor angle past the middle at which that tooth leaves the pallet. */
export const LEAVE_AT = 3.5 * DEG;
/** Duration of the free drop, as a fraction of one beat. */
const DROP_BEATS = 0.04;

/** Beats (half-swings) from an extreme of the swing until the anchor is at `angle` on the way. */
function beatsTo(angle: number): number {
  return Math.acos(angle / SWING) / Math.PI;
}
/** When in a beat the wheel drops, and when the tick is heard. */
const DROP_START = beatsTo(-LEAVE_AT);
export const TICK_AT = DROP_START + DROP_BEATS;

export type EscapementPhase = "locked" | "impulse" | "drop";
export type Pallet = "entry" | "exit";

export interface EscapementState {
  /** Angle of the anchor and pendulum, positive with the bob on the right. */
  anchor: number;
  /** Total clockwise turn of the wheel since the start. */
  wheel: number;
  phase: EscapementPhase;
  /** The pallet a tooth is resting on or pushing; during a drop, the one just left. */
  pallet: Pallet;
  /** Ticks so far: how many teeth have been caught. */
  ticks: number;
}

/**
 * State after `beats` half-swings (one full period is two), starting with the
 * bob at its right-hand extreme and a tooth locked on the entry pallet.
 */
export function escapementState(beats: number): EscapementState {
  const b = Math.max(0, beats);
  const n = Math.floor(b);
  const f = b - n;
  const entryFirst = n % 2 === 0;
  /** Anchor angle in the direction of this beat: from +SWING to −SWING. */
  const u = SWING * Math.cos(Math.PI * f);
  const base = {
    anchor: entryFirst ? u : -u,
    pallet: (entryFirst ? "entry" : "exit") as Pallet,
    ticks: n,
  };
  const start = (n * PITCH) / 2;
  if (f >= TICK_AT) {
    return {
      ...base,
      wheel: start + PITCH / 2,
      phase: "locked",
      pallet: entryFirst ? "exit" : "entry",
      ticks: n + 1,
    };
  }
  if (f >= DROP_START) {
    const s = (f - DROP_START) / DROP_BEATS;
    return { ...base, wheel: start + IMPULSE_TURN + DROP_TURN * s * s, phase: "drop" };
  }
  if (u <= UNLOCK_AT) {
    const s = (UNLOCK_AT - u) / (UNLOCK_AT + LEAVE_AT);
    return { ...base, wheel: start + IMPULSE_TURN * s, phase: "impulse" };
  }
  return { ...base, wheel: start, phase: "locked" };
}

/** Point on the wheel's rim circle at `angle` clockwise from the top. */
function onRim(angle: number, r = 1): Vec {
  return { x: r * Math.sin(angle), y: r * Math.cos(angle) };
}

/** Clockwise angle from the top of the tip of tooth `i`. */
export function toothAngle(i: number, wheel: number): number {
  return -(HALF_SPAN + IMPULSE_TURN / 2) + wheel + i * PITCH;
}

export const TOOTH_HEIGHT = 0.27;
export const RIM_OUTER = 1 - TOOTH_HEIGHT;

/**
 * Outline of tooth `i`: foot of the front, tip, foot of the back. The front
 * is undercut, so only the tip touches a pallet.
 */
export function toothOutline(i: number, wheel: number): [Vec, Vec, Vec] {
  const a = toothAngle(i, wheel);
  return [onRim(a - 4 * DEG, RIM_OUTER), onRim(a), onRim(a - 13 * DEG, RIM_OUTER)];
}

/** Turn a point about the anchor's pivot, anticlockwise by `angle`. */
export function turnAboutPivot(p: Vec, angle: number): Vec {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const dy = p.y - PIVOT_Y;
  return { x: c * p.x - s * dy, y: PIVOT_Y + s * p.x + c * dy };
}

const FACE_STEPS = 12;
/** How far up the arm the pallet is drawn, as an angle about the pivot. */
const PALLET_BODY = 14 * DEG;

/**
 * A pallet with the anchor at rest (angle 0), as a closed outline. The two
 * are not mirror images: a tooth enters one from outside the anchor and the
 * other from inside it.
 */
function palletAtRest(pallet: Pallet): Vec[] {
  const side = pallet === "entry" ? 1 : -1;
  /** Where the tooth tip is when this pallet releases it, clockwise from the top. */
  const release = side === 1 ? -(HALF_SPAN + IMPULSE_TURN / 2) : HALF_SPAN - IMPULSE_TURN / 2;
  // Impulse face, from the corner that holds the tooth to the one it leaves by.
  const face: Vec[] = [];
  for (let k = 0; k <= FACE_STEPS; k++) {
    const s = k / FACE_STEPS;
    const anchor = side * (UNLOCK_AT - s * (UNLOCK_AT + LEAVE_AT));
    face.push(turnAboutPivot(onRim(release + IMPULSE_TURN * s), -anchor));
  }
  // Both sides are arcs about the pivot, going up and away from the wheel.
  const leaving: Vec[] = [];
  const locking: Vec[] = [];
  for (let k = 1; k <= FACE_STEPS; k++) {
    const up = (-side * PALLET_BODY * k) / FACE_STEPS;
    leaving.push(turnAboutPivot(face[FACE_STEPS]!, up));
    locking.push(turnAboutPivot(face[0]!, up));
  }
  return [...face, ...leaving, ...locking.reverse()];
}

const AT_REST: Record<Pallet, Vec[]> = {
  entry: palletAtRest("entry"),
  exit: palletAtRest("exit"),
};

/** Closed outline of a pallet with the anchor at `anchor`. The first 13 points are its impulse face. */
export function palletOutline(pallet: Pallet, anchor: number): Vec[] {
  return AT_REST[pallet].map((p) => turnAboutPivot(p, anchor));
}
export const IMPULSE_FACE_POINTS = FACE_STEPS + 1;

/** Length of the seconds pendulum the clock's dial is geared for, in metres. */
export const SECONDS_PENDULUM = 0.994;

/** Seconds a day that clock gains (+) or loses (−) with a pendulum of length `L`. */
export function dailyErrorForLength(L: number): number {
  return 86400 * (smallAnglePeriod(SECONDS_PENDULUM) / smallAnglePeriod(L) - 1);
}
