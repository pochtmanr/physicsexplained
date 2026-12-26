/**
 * Physics of the Electric Field Lab. No React, no drawing.
 *
 * Everything is worked out in units of the scale: lengths in `length`, charges
 * in `charge`, potentials in `volts` (the potential of one unit of charge at
 * one unit of length). In these units a charge q gives V = q/r and E = q r̂/r².
 */
import { ATOMIC_MASS_UNIT, ELECTRON_MASS, ELEMENTARY_CHARGE, EPSILON_0, PROTON_MASS, SPEED_OF_LIGHT } from "@/lib/physics/constants";
import type { Vec2 } from "@/lib/physics/coulomb";
import { pointChargePotential } from "@/lib/physics/electric-potential";
import { imageChargeForPlane } from "@/lib/physics/method-of-images";

/* ---------------------------------------------------------------- scales */

export const SCALE_IDS = ["bench", "nucleus"] as const;
export type ScaleId = (typeof SCALE_IDS)[number];

/** Half the width and height of the part of the plane where things can be put, and the height of the conductor. */
export const WORLD = { x: 10, y: 7.5, plane: -5 } as const;

/**
 * Radius of the ball that stands for a charge. The field inside it is not drawn
 * or read, and a path that reaches it stops. 1.5 mm on the bench. At a nucleus
 * it is 7 fm, about the radius of a gold nucleus.
 */
const BALL = { bench: 0.15, nucleus: 0.7 } as const;

export interface Scale {
  id: ScaleId;
  /** Metres in a length unit. */
  length: number;
  /** Coulombs in a charge unit. */
  unit: number;
  /** Volts: k · unit / length. */
  volts: number;
  ball: number;
  /** Least and greatest source charge, and the step of its slider, in charge units. */
  charge: readonly [number, number];
  chargeStep: number;
  /** Field lines drawn for one unit of charge. */
  linesPerUnit: number;
  /** Voltage between equipotentials, V. */
  steps: { fine: number; medium: number; coarse: number };
  /** Largest test charge at the probes and the step of its slider, in charge units. */
  testMax: number;
  testStep: number;
  /** Least and greatest start speed, as an accelerating voltage, V. */
  launch: readonly [number, number];
}

function scale(id: ScaleId, length: number, unit: number, rest: Omit<Scale, "id" | "length" | "unit" | "volts" | "ball">): Scale {
  return { id, length, unit, volts: pointChargePotential(unit, length), ball: BALL[id], ...rest };
}

export const SCALE: Readonly<Record<ScaleId, Scale>> = {
  bench: scale("bench", 0.01, 1e-9, {
    charge: [-5, 5],
    chargeStep: 0.5,
    linesPerUnit: 4,
    steps: { fine: 100, medium: 200, coarse: 500 },
    testMax: 1,
    testStep: 0.1,
    launch: [1, 1e4],
  }),
  nucleus: scale("nucleus", 1e-14, ELEMENTARY_CHARGE, {
    charge: [1, 100],
    chargeStep: 1,
    linesPerUnit: 0.2,
    steps: { fine: 5e5, medium: 1e6, coarse: 2e6 },
    testMax: 2,
    testStep: 1,
    launch: [1e4, 1e7],
  }),
};

/* ----------------------------------------------------------------- field */

/** The charges that make the field, image charges included, as x, y, q in turn. */
export interface Sources {
  data: Float64Array;
  /** How many of them are real; the images follow. */
  real: number;
  /** Height of the grounded plane; the conductor fills everything under it. */
  plane: number | null;
  /** Radius of the ball around each real charge. */
  ball: number;
}

export function sourcesOf(charges: readonly { x: number; y: number; q: number }[], plane: boolean, ball: number): Sources {
  const present = charges.filter((c) => c.q !== 0);
  const all = present.map((c) => [c.x, c.y, c.q]);
  if (plane) {
    for (const c of present) {
      const image = imageChargeForPlane(c.q, c.y - WORLD.plane);
      all.push([c.x, WORLD.plane + image.y, image.q]);
    }
  }
  return { data: Float64Array.from(all.flat()), real: present.length, plane: plane ? WORLD.plane : null, ball };
}

const inConductor = (s: Sources, y: number) => s.plane !== null && y <= s.plane;

/** Potential in units of `Scale.volts`, zero far away and on the plane. */
export function potential(s: Sources, x: number, y: number): number {
  if (inConductor(s, y)) return 0;
  const { data } = s;
  let v = 0;
  for (let i = 0; i < data.length; i += 3) {
    const dx = x - data[i];
    const dy = y - data[i + 1];
    v += data[i + 2] / Math.sqrt(dx * dx + dy * dy);
  }
  return v;
}

/** Field in units of volts/length, written into `out` so that long traces allocate nothing. */
export function fieldInto(s: Sources, x: number, y: number, out: Vec2): Vec2 {
  out.x = 0;
  out.y = 0;
  if (inConductor(s, y)) return out;
  const { data } = s;
  for (let i = 0; i < data.length; i += 3) {
    const dx = x - data[i];
    const dy = y - data[i + 1];
    const r2 = dx * dx + dy * dy;
    if (r2 === 0) continue;
    const k = data[i + 2] / (r2 * Math.sqrt(r2));
    out.x += k * dx;
    out.y += k * dy;
  }
  return out;
}

export const field = (s: Sources, x: number, y: number): Vec2 => fieldInto(s, x, y, { x: 0, y: 0 });

/** Distance to the nearest real charge and its index in `Sources.data`. */
export function nearest(s: Sources, x: number, y: number): { index: number; distance: number } {
  let index = -1;
  let distance = Infinity;
  for (let i = 0; i < s.real; i++) {
    const d = Math.hypot(x - s.data[3 * i], y - s.data[3 * i + 1]);
    if (d < distance) {
      distance = d;
      index = i;
    }
  }
  return { index, distance };
}

/* -------------------------------------------------------------- readings */

export interface ProbeReading {
  /** V/m, with its part along x and y. */
  E: number;
  Ex: number;
  Ey: number;
  /** Direction of the field, degrees anticlockwise from the x axis. Null where there is no field. */
  angle: number | null;
  /** V */
  V: number;
  /** Force on the test charge, N, and its direction. */
  F: number;
  forceAngle: number | null;
}

const degrees = (v: Vec2, size: number) => (size > 0 ? (Math.atan2(v.y + 0, v.x) * 180) / Math.PI : null);

/** Field, potential and force at a point; null on a charge, where the formula for a point charge has no value. */
export function readProbe(s: Sources, sc: Scale, at: Vec2, test: number): ProbeReading | null {
  if (nearest(s, at.x, at.y).distance < s.ball) return null;
  const e = field(s, at.x, at.y);
  const perUnit = sc.volts / sc.length;
  const E = Math.hypot(e.x, e.y) * perUnit;
  const q = test * sc.unit;
  const f = { x: e.x * Math.sign(q), y: e.y * Math.sign(q) };
  const size = Math.hypot(f.x, f.y);
  return {
    E,
    Ex: e.x * perUnit,
    Ey: e.y * perUnit,
    angle: degrees(e, E),
    V: potential(s, at.x, at.y) * sc.volts,
    F: Math.abs(q) * E,
    forceAngle: degrees(f, size),
  };
}

/** Voltage V_A − V_B, and the work done by an outside agent to carry the test charge slowly from A to B, J. */
export function carry(a: ProbeReading, b: ProbeReading, sc: Scale, test: number): { voltage: number; work: number } {
  return { voltage: a.V - b.V, work: test * sc.unit * (b.V - a.V) };
}

export interface RingReading {
  /** Charge inside, C. */
  inside: number;
  /** Flux out of the sphere, V·m. */
  flux: number;
  /** Least and greatest field on the circle, V/m; null when the circle crosses a charge. */
  range: [number, number] | null;
}

/** The Gaussian sphere whose cut by the picture is this circle. Its flux is the charge inside over ε₀. */
export function readRing(s: Sources, sc: Scale, ring: { x: number; y: number; r: number }): RingReading {
  let units = 0;
  for (let i = 0; i < s.real; i++) {
    if (Math.hypot(s.data[3 * i] - ring.x, s.data[3 * i + 1] - ring.y) < ring.r) units += s.data[3 * i + 2];
  }
  let lo = Infinity;
  let hi = 0;
  let crossed = false;
  const e = { x: 0, y: 0 };
  for (let k = 0; k < 180; k++) {
    const angle = (k * Math.PI) / 90;
    const x = ring.x + ring.r * Math.cos(angle);
    const y = ring.y + ring.r * Math.sin(angle);
    crossed ||= nearest(s, x, y).distance < s.ball;
    fieldInto(s, x, y, e);
    const size = Math.hypot(e.x, e.y);
    lo = Math.min(lo, size);
    hi = Math.max(hi, size);
  }
  const inside = units * sc.unit;
  const perUnit = sc.volts / sc.length;
  return { inside, flux: inside / EPSILON_0, range: crossed ? null : [lo * perUnit, hi * perUnit] };
}

/** Charge that has come up from the ground onto the plane, C: minus the sum of the charges above it. */
export function inducedCharge(s: Sources, sc: Scale): number {
  let q = 0;
  for (let i = s.real; 3 * i < s.data.length; i++) q += s.data[3 * i + 2];
  return q * sc.unit;
}

export interface CutPoint {
  /** Distance from A, in length units. */
  s: number;
  /** Potential, V, and the part of the field along the cut, V/m. NaN on a charge. */
  V: number;
  E: number;
}

/** Potential and the field component along the straight cut from A to B. */
export function cutBetween(s: Sources, sc: Scale, a: Vec2, b: Vec2, count = 240): CutPoint[] {
  const length = Math.hypot(b.x - a.x, b.y - a.y);
  if (length < 1e-9) return [];
  const n = { x: (b.x - a.x) / length, y: (b.y - a.y) / length };
  return Array.from({ length: count + 1 }, (_, i) => {
    const d = (length * i) / count;
    const x = a.x + n.x * d;
    const y = a.y + n.y * d;
    if (nearest(s, x, y).distance < s.ball) return { s: d, V: NaN, E: NaN };
    const e = field(s, x, y);
    return { s: d, V: potential(s, x, y) * sc.volts, E: ((e.x * n.x + e.y * n.y) * sc.volts) / sc.length };
  });
}

/* --------------------------------------------------------- test particle */

export const PARTICLE_IDS = ["electron", "proton", "alpha", "dust"] as const;
export type ParticleId = (typeof PARTICLE_IDS)[number];

/** Mass of the alpha particle, kg: 4.001506179 u (CODATA 2022). */
const ALPHA_MASS = 4.001506179 * ATOMIC_MASS_UNIT;
/** A dust grain chosen for the lab: a ball 10 µm across of density 2500 kg/m³ that lost 10 000 electrons. */
const DUST = { radius: 5e-6, density: 2500, electrons: 1e4 };

export const PARTICLE: Readonly<Record<ParticleId, { mass: number; charge: number }>> = {
  electron: { mass: ELECTRON_MASS, charge: -ELEMENTARY_CHARGE },
  proton: { mass: PROTON_MASS, charge: ELEMENTARY_CHARGE },
  alpha: { mass: ALPHA_MASS, charge: 2 * ELEMENTARY_CHARGE },
  dust: { mass: DUST.density * (4 / 3) * Math.PI * DUST.radius ** 3, charge: DUST.electrons * ELEMENTARY_CHARGE },
};

/** Speed, m/s, of a particle brought from rest through this voltage. */
export function speedFrom(particle: ParticleId, volts: number): number {
  const { mass, charge } = PARTICLE[particle];
  return Math.sqrt((2 * Math.abs(charge) * volts) / mass);
}

/** Share of the speed of light above which the lab warns that Newton's mechanics is running out. */
export const FAST = 0.1;

export interface RunSetup {
  particle: ParticleId;
  start: Vec2;
  launch: number;
  heading: number;
}

/** A step of the integration, in units of the run. */
interface Node {
  t: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  ax: number;
  ay: number;
}

export type RunEnd = "charge" | "plane" | "edge" | "long" | "still" | "blocked";

export interface Run {
  nodes: Node[];
  end: RunEnd;
  /** Seconds, metres per second and joules in a unit of the run. */
  second: number;
  speed: number;
  joule: number;
  /** Sign of the particle's charge. */
  sign: number;
  /** Whole run, s. */
  duration: number;
  /** Greatest speed reached, as a share of c. */
  topShare: number;
  /** Nearest the particle came to the middle of a charge, m, and when, s. Null without charges. */
  closest: { distance: number; time: number } | null;
}

/** The run is given up beyond this distance from the middle, in length units. */
const EDGE = { x: 14, y: 11 } as const;
const PATH_MAX = 80;
const TIME_MAX = 400;
const NODES_MAX = 12_000;
/** Error allowed in a step, in units of the run. */
const TOLERANCE = 1e-9;

/** Dormand–Prince 5(4): stage weights, the fifth-order step (last row) and its difference from the fourth-order one. */
const DP = [
  [1 / 5],
  [3 / 40, 9 / 40],
  [44 / 45, -56 / 15, 32 / 9],
  [19372 / 6561, -25360 / 2187, 64448 / 6561, -212 / 729],
  [9017 / 3168, -355 / 33, 46732 / 5247, 49 / 176, -5103 / 18656],
  [35 / 384, 0, 500 / 1113, 125 / 192, -2187 / 6784, 11 / 84],
] as const;
const DP_ERROR = [71 / 57600, 0, -71 / 16695, 71 / 1920, -17253 / 339200, 22 / 525, -1 / 40] as const;

/** Position and velocity between two nodes: the cubic that matches both at either end. */
function between(a: Node, b: Node, t: number): { x: number; y: number; vx: number; vy: number } {
  const h = b.t - a.t;
  if (!(h > 0)) return a;
  const u = Math.min(1, Math.max(0, (t - a.t) / h));
  const cubic = (p0: number, d0: number, p1: number, d1: number) =>
    (1 + 2 * u) * (1 - u) ** 2 * p0 + u * (1 - u) ** 2 * h * d0 + u * u * (3 - 2 * u) * p1 + u * u * (u - 1) * h * d1;
  return {
    x: cubic(a.x, a.vx, b.x, b.vx),
    y: cubic(a.y, a.vy, b.y, b.vy),
    vx: cubic(a.vx, a.ax, b.vx, b.ax),
    vy: cubic(a.vy, a.ay, b.vy, b.ay),
  };
}

/**
 * The path of a test particle, by Newton's second law, with the source charges
 * held still. In units of the run (length unit, `volts` · |charge| for energy)
 * the motion depends on the sign of the charge and the launch voltage only.
 */
export function simulate(s: Sources, sc: Scale, setup: RunSetup): Run {
  const { mass, charge } = PARTICLE[setup.particle];
  const sign = Math.sign(charge);
  const joule = Math.abs(charge) * sc.volts;
  const speed = Math.sqrt(joule / mass);
  const second = sc.length / speed;
  const angle = (setup.heading * Math.PI) / 180;
  const v0 = Math.sqrt((2 * setup.launch) / sc.volts);

  const e = { x: 0, y: 0 };
  // The state is x, y, vx, vy; `slope` gives its rate of change.
  const slope = (p: readonly number[]): number[] => {
    fieldInto(s, p[0], p[1], e);
    return [p[2], p[3], sign * e.x, sign * e.y];
  };
  const toNode = (t: number, p: readonly number[], k: readonly number[]): Node => ({
    t, x: p[0], y: p[1], vx: p[2], vy: p[3], ax: k[2], ay: k[3],
  });

  let state = [setup.start.x, setup.start.y, v0 * Math.cos(angle), v0 * Math.sin(angle)];
  let k0 = slope(state);
  const nodes = [toNode(0, state, k0)];
  const finish = (end: RunEnd): Run => {
    let top = 0;
    let near = { distance: Infinity, t: 0 };
    nodes.forEach((node, i) => {
      top = Math.max(top, Math.hypot(node.vx, node.vy));
      // The least distance is looked for between the nodes as well.
      const before = nodes[Math.max(0, i - 1)];
      for (let j = 1; j <= 4; j++) {
        const t = before.t + ((node.t - before.t) * j) / 4;
        const p = between(before, node, t);
        const { distance } = nearest(s, p.x, p.y);
        if (distance < near.distance) near = { distance, t };
      }
    });
    return {
      nodes,
      end,
      second,
      speed,
      joule,
      sign,
      duration: nodes[nodes.length - 1].t * second,
      topShare: (top * speed) / SPEED_OF_LIGHT,
      closest: s.real > 0 ? { distance: near.distance * sc.length, time: near.t * second } : null,
    };
  };

  if (nearest(s, state[0], state[1]).distance < s.ball || inConductor(s, state[1])) return finish("blocked");
  if (v0 === 0 && Math.hypot(k0[2], k0[3]) < 1e-9) return finish("still");

  let t = 0;
  let path = 0;
  let h = 0.01;
  while (nodes.length < NODES_MAX && t < TIME_MAX && path < PATH_MAX) {
    // A step never carries the particle past a charge unseen: it is short beside the way to the nearest ball.
    const gap = Math.max(0, nearest(s, state[0], state[1]).distance - s.ball);
    const room = Math.min(0.4, 0.4 * gap + 0.05);
    const v = Math.hypot(state[2], state[3]);
    const a = Math.hypot(k0[2], k0[3]);
    h = Math.min(h, (2 * room) / (v + Math.sqrt(v * v + 2 * a * room) || 1e-9), TIME_MAX / 100);

    const k: number[][] = [k0];
    let next = state;
    for (const row of DP) {
      next = state.map((value, j) => value + h * row.reduce((sum, weight, i) => sum + weight * k[i][j], 0));
      k.push(slope(next));
    }
    let error = 0;
    for (let j = 0; j < 4; j++) {
      error = Math.max(error, Math.abs(h * DP_ERROR.reduce((sum, weight, i) => sum + weight * k[i][j], 0)));
    }
    if (error > TOLERANCE && h > 1e-9) {
      h *= Math.max(0.2, 0.9 * (TOLERANCE / error) ** 0.2);
      continue;
    }
    const from = nodes[nodes.length - 1];
    const node = toNode(t + h, next, k[6]);

    // The moment of arrival at a ball, the plane or the edge is found inside the step.
    const stops = (p: { x: number; y: number }): RunEnd | null =>
      nearest(s, p.x, p.y).distance <= s.ball ? "charge"
      : s.plane !== null && p.y <= s.plane ? "plane"
      : Math.abs(p.x) > EDGE.x || Math.abs(p.y) > EDGE.y ? "edge"
      : null;
    const end = stops(node);
    if (end) {
      let lo = 0;
      let hi = 1;
      for (let i = 0; i < 40; i++) {
        const mid = (lo + hi) / 2;
        if (stops(between(from, node, t + h * mid))) hi = mid;
        else lo = mid;
      }
      // The last point is just outside, where the field is still that of the charges.
      const p = between(from, node, t + h * lo);
      const last = [p.x, p.y, p.vx, p.vy];
      nodes.push(toNode(t + h * lo, last, slope(last)));
      return finish(end);
    }

    nodes.push(node);
    path += Math.hypot(node.x - from.x, node.y - from.y);
    t += h;
    state = next;
    k0 = k[6];
    h *= Math.min(4, 0.9 * (TOLERANCE / Math.max(error, 1e-16)) ** 0.2);
  }
  return finish("long");
}

export interface RunMoment {
  x: number;
  y: number;
  /** Velocity, m/s. */
  vx: number;
  vy: number;
  /** m/s */
  speed: number;
  /** J, with zero potential energy far away (or on the plane). */
  kinetic: number;
  potential: number;
  total: number;
  /** Force, N. */
  Fx: number;
  Fy: number;
}

/** The particle at a time of the run, s. */
export function runAt(run: Run, s: Sources, sc: Scale, time: number): RunMoment {
  const { nodes } = run;
  const t = time / run.second;
  let lo = 0;
  let hi = nodes.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (nodes[mid].t <= t) lo = mid;
    else hi = mid;
  }
  const p = between(nodes[lo], nodes[hi], t);
  const e = field(s, p.x, p.y);
  const kinetic = 0.5 * (p.vx * p.vx + p.vy * p.vy) * run.joule;
  const stored = run.sign * potential(s, p.x, p.y) * run.joule;
  const newton = (run.sign * run.joule) / sc.length;
  return {
    x: p.x,
    y: p.y,
    vx: p.vx * run.speed,
    vy: p.vy * run.speed,
    speed: Math.hypot(p.vx, p.vy) * run.speed,
    kinetic,
    potential: stored,
    total: kinetic + stored,
    Fx: e.x * newton,
    Fy: e.y * newton,
  };
}

/** The run at evenly spaced moments, for the graph. */
export function runTrace(run: Run, s: Sources, sc: Scale, count = 300): { time: number; moment: RunMoment }[] {
  return Array.from({ length: count + 1 }, (_, i) => {
    const time = (run.duration * i) / count;
    return { time, moment: runAt(run, s, sc, time) };
  });
}

/** How far kinetic energy by Newton's formula falls short at this share of c, as a share of the true value. */
export function newtonError(beta: number): number {
  if (!(beta > 0)) return 0;
  if (beta >= 1) return 1;
  // γ − 1 written so that small β does not lose its digits.
  const root = Math.sqrt(1 - beta * beta);
  const excess = (beta * beta) / (root * (1 + root));
  return 1 - (0.5 * beta * beta) / excess;
}
