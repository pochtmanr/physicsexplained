import { z } from "zod";
import { PARTICLE_IDS, SCALE, SCALE_IDS, WORLD, type ParticleId, type ScaleId } from "./physics";

export const MODE_IDS = ["charges", "path"] as const;
export type ModeId = (typeof MODE_IDS)[number];

/** Voltage between neighbouring equipotentials: see `SCALE[…].steps`. */
export const STEP_IDS = ["fine", "medium", "coarse"] as const;
export type StepId = (typeof STEP_IDS)[number];

export const LAYER_IDS = ["lines", "levels", "arrows", "map", "probes", "cut", "loop"] as const;
export type LayerId = (typeof LAYER_IDS)[number];

export const CHARGES_MAX = 8;
/** Two charges are kept at least this far apart, in length units. */
export const APART = 0.5;
/** Room kept between a charge and the conducting plane. */
const CLEAR = 0.5;

export const LIMITS = {
  radius: [0.5, 7],
  heading: [-180, 180],
} as const;

const x = z.number().min(-WORLD.x).max(WORLD.x);
const y = z.number().min(-WORLD.y).max(WORLD.y);
const point = (px: number, py: number) => z.object({ x, y }).default({ x: px, y: py });
const flag = (on: boolean) => z.boolean().default(on);

const charge = z.object({
  x,
  y,
  /** In the charge unit of the scale: nC on the bench, e at a nucleus. */
  q: z.number().min(-100).max(100),
});
export type LabCharge = z.infer<typeof charge>;

/**
 * Both modes in one object, so a shared link opens the lab as it was left.
 * Lengths are in the length unit of the scale: 1 cm, or 10 fm at a nucleus.
 * The defaults are the dipole of presets.ts.
 */
export const electricFieldLabSchema = z.object({
  mode: z.enum(MODE_IDS).default("charges"),
  scale: z.enum(SCALE_IDS).default("bench"),
  charges: z
    .array(charge)
    .max(CHARGES_MAX)
    .default([
      { x: -3, y: 0, q: 3 },
      { x: 3, y: 0, q: -3 },
    ]),
  /** A grounded conducting plane under the charges. */
  plane: flag(false),
  lines: flag(true),
  levels: flag(true),
  arrows: flag(false),
  map: flag(false),
  probes: flag(true),
  cut: flag(false),
  loop: flag(false),
  step: z.enum(STEP_IDS).default("medium"),
  a: point(0, 4),
  b: point(6, 3),
  /** Test charge at the probes, in the charge unit. */
  test: z.number().min(-2).max(2).default(0.1),
  ring: z
    .object({ x, y, r: z.number().min(LIMITS.radius[0]).max(LIMITS.radius[1]) })
    .default({ x: -3, y: 0, r: 2 }),
  particle: z.enum(PARTICLE_IDS).default("proton"),
  start: point(0, 4),
  /** Start speed, given as the voltage that would bring the particle to it from rest, V. */
  launch: z.number().min(0).max(1e7).default(0),
  heading: z.number().min(LIMITS.heading[0]).max(LIMITS.heading[1]).default(0),
});

export type ElectricFieldLabState = z.infer<typeof electricFieldLabSchema>;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** The particles that make sense at a scale: an electron at a nucleus is not a classical one. */
export const PARTICLES_AT: Record<ScaleId, readonly ParticleId[]> = {
  bench: PARTICLE_IDS,
  nucleus: ["proton", "alpha"],
};

/**
 * A state the lab can be in: charges within the range of the scale and above the
 * plane, no Gaussian sphere cut by the plane, no cut without its two ends.
 * Returns the same object when nothing has to change.
 */
export function normaliseState(state: ElectricFieldLabState): ElectricFieldLabState {
  const scale = SCALE[state.scale];
  const plane = state.plane && state.scale === "bench";
  const floor = plane ? WORLD.plane + CLEAR : -WORLD.y;
  const next: ElectricFieldLabState = {
    ...state,
    plane,
    charges: state.charges.map((c) => ({ x: c.x, y: Math.max(c.y, floor), q: clamp(c.q, scale.charge[0], scale.charge[1]) })),
    loop: state.loop && !plane,
    probes: state.probes || state.cut,
    // At a nucleus the test charge is a whole number of e.
    test: state.scale === "nucleus" && !Number.isInteger(state.test) ? 1 : clamp(state.test, -scale.testMax, scale.testMax),
    particle: PARTICLES_AT[state.scale].includes(state.particle) ? state.particle : "alpha",
    start: { x: state.start.x, y: Math.max(state.start.y, floor) },
    launch: Math.min(state.launch, scale.launch[1]),
  };
  return JSON.stringify(next) === JSON.stringify(state) ? state : next;
}

/** Turning a layer on or off, with what goes with it: the cut needs the probes, the sphere needs the plane gone. */
export function withLayer(state: ElectricFieldLabState, layer: LayerId, on: boolean): ElectricFieldLabState {
  const next = { ...state, [layer]: on };
  if (layer === "probes" && !on) next.cut = false;
  if (layer === "loop" && on) next.plane = false;
  return normaliseState(next);
}

/** Everything that decides where the test particle goes. */
export function runKey(s: ElectricFieldLabState): string {
  return JSON.stringify([s.scale, s.charges, s.plane, s.particle, s.start, s.launch, s.heading]);
}

/**
 * Where a charge may be put: in the picture, above the plane, and `APART` from
 * the others. Null when the place asked for is too close to another charge.
 */
export function placeCharge(state: ElectricFieldLabState, index: number, px: number, py: number): { x: number; y: number } | null {
  const spot = {
    x: Number(clamp(px, -WORLD.x, WORLD.x).toFixed(2)),
    y: Number(clamp(py, state.plane ? WORLD.plane + CLEAR : -WORLD.y, WORLD.y).toFixed(2)),
  };
  const free = state.charges.every((c, i) => i === index || Math.hypot(c.x - spot.x, c.y - spot.y) >= APART);
  return free ? spot : null;
}

/** The place in the middle of the picture that is farthest from every charge. */
export function freeSpot(state: ElectricFieldLabState): { x: number; y: number } {
  let best = { x: 0, y: 0 };
  let room = -1;
  for (let py = -3; py <= 5; py++) {
    for (let px = -6; px <= 6; px++) {
      // The centre is preferred: distance from it counts a little against a place.
      const d = Math.min(20, ...state.charges.map((c) => Math.hypot(c.x - px, c.y - py))) - 0.3 * Math.hypot(px, py);
      if (d > room + 1e-9) {
        room = d;
        best = { x: px, y: py };
      }
    }
  }
  return best;
}

/** What can be chosen and moved: a charge by its number, a probe, the sphere or the start of the path. */
export type Thing = `c${number}` | "a" | "b" | "ring" | "start";

/** The things on the plane in this mode, in the order they are listed. */
export function thingsIn(state: ElectricFieldLabState): Thing[] {
  const things: Thing[] = state.charges.map((_, i): Thing => `c${i}`);
  if (state.mode === "path") things.push("start");
  else {
    if (state.probes) things.push("a", "b");
    if (state.loop) things.push("ring");
  }
  return things;
}

/** The number of a chosen charge, or null when the thing is not a charge. */
export function chargeIndex(thing: Thing | null): number | null {
  return thing?.startsWith("c") ? Number(thing.slice(1)) : null;
}

/** Moves a thing to a place on the plane, if it may stand there. */
export function moveThing(state: ElectricFieldLabState, thing: Thing, px: number, py: number): Partial<ElectricFieldLabState> {
  const index = chargeIndex(thing);
  if (index !== null) {
    const spot = placeCharge(state, index, px, py);
    return spot ? { charges: state.charges.map((c, i) => (i === index ? { ...c, ...spot } : c)) } : {};
  }
  const spot = {
    x: Number(clamp(px, -WORLD.x, WORLD.x).toFixed(2)),
    y: Number(clamp(py, -WORLD.y, WORLD.y).toFixed(2)),
  };
  if (thing === "ring") return { ring: { ...state.ring, ...spot } };
  return { [thing]: spot };
}
