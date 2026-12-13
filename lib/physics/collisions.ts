import {
  DEFAULT_SOFTENING,
  bodyRadius,
  mergeBodies,
  step,
  totalEnergy,
  type Body,
} from "./n-body";

/**
 * What happens when bodies meet, in the simulation's own units (G = 1).
 *
 * Gravity makes every falling pair hit at roughly its mutual escape speed, so
 * most contacts merge. Faster hits graze or shatter, and a light body that
 * passes too close to a heavy one is pulled apart by tides before it lands.
 *
 * Rules that hold for every event:
 *  - total mass and momentum are conserved;
 *  - grazes, break-ups and tidal splits never add energy;
 *  - a merge raises `totalEnergy` only by the pair's own binding energy, which
 *    stops being counted because the pair no longer exists.
 *
 * No randomness: the same start always gives the same result.
 */

export type ImpactKind = "merge" | "graze" | "fragment" | "tidal";

export interface ImpactEvent {
  kind: ImpactKind;
  /** Where it happened, and how that point moves. */
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** Combined mass involved. */
  mass: number;
  /** Energy of the encounter, for scaling visual effects. */
  energy: number;
  /** Binding energy of the pair just before contact. */
  binding: number;
  /** The body that carries on (the heavy one in a tidal event). */
  survivorId: string;
  /** The other body involved: absorbed, grazed or pulled apart. */
  otherId: string;
  /** Masses of those two just before they met. */
  survivorMass: number;
  otherMass: number;
  removedIds: string[];
  createdIds: string[];
}

/** Most bodies the playground holds at once; break-ups never exceed it. */
export const MAX_BODIES = 16;
/** Smallest piece worth simulating. */
export const MIN_PIECE_MASS = 0.01;
const MAX_PIECES = 4;

/** A break-up needs at least this share of the mass thrown off. */
const MIN_MASS_LOSS = 0.1;
/** Share of the available energy that goes into the pieces' motion. */
const PIECE_ENERGY_SHARE = 0.5;
/** Gap between fresh pieces, as a multiple of touching distance. */
const PIECE_CLEARANCE = 1.15;
/** Sideways speed kept in a glancing hit. */
const GRAZE_TANGENTIAL = 0.95;
/** Keeps a separated pair from counting as touching through rounding. */
const CONTACT_CLEARANCE = 1 + 1e-6;

/**
 * Roche limit for a rigid body, d = 1.26·R·(M/m)^⅓. The fluid limit (2.44)
 * would tear up the Moon where the Sun–Earth–Moon preset starts it.
 */
const ROCHE_RIGID = 1.26;
const TIDAL_MIN_MASS_RATIO = 10;
const TIDAL_SPACING = 2.3;

/** Largest fraction of a close pair's own timescale one substep may cover. */
const SUBSTEP_TOLERANCE = 0.1;
const MAX_SUBSTEPS = 8;
const MAX_HITS_PER_SUBSTEP = 8;

const EPS2 = DEFAULT_SOFTENING * DEFAULT_SOFTENING;

/** Pieces are named `parent~n`; the part before `~` is the parent. */
const PIECE_MARK = "~";
export const isPiece = (id: string) => id.includes(PIECE_MARK);
export const rootId = (id: string) => id.split(PIECE_MARK)[0]!;

function pieceIds(parent: string, taken: ReadonlySet<string>, count: number): string[] {
  const root = rootId(parent);
  const ids: string[] = [];
  for (let n = 1; ids.length < count; n++) {
    const id = `${root}${PIECE_MARK}${n}`;
    if (!taken.has(id)) ids.push(id);
  }
  return ids;
}

/** Speed two bodies at separation `d` need to escape each other. */
export function mutualEscapeSpeed(m1: number, m2: number, d: number): number {
  return Math.sqrt((2 * (m1 + m2)) / Math.sqrt(d * d + EPS2));
}

export interface Impact {
  kind: "merge" | "graze" | "fragment";
  /** Share of the combined mass left in the main body. */
  largestFraction: number;
}

/**
 * Outcome of a hit at relative speed `speed`. `b` is the sine of the impact
 * angle: 0 is head-on, 1 barely touches.
 *
 * Break-up follows the form of Leinhardt & Stewart (2012): specific impact
 * energy against a gravity-set threshold. The line between merging and a
 * hit-and-run is the fit of Genda et al. (2012).
 */
export function classifyImpact(m1: number, m2: number, speed: number, b: number): Impact {
  const M = m1 + m2;
  const light = Math.min(m1, m2);
  const heavy = Math.max(m1, m2);
  const rLight = bodyRadius(light);
  const contact = rLight + bodyRadius(heavy);
  const vEsc = mutualEscapeSpeed(m1, m2, contact);
  if (speed <= vEsc) return { kind: "merge", largestFraction: 1 };

  // Part of the light body that actually runs into the heavy one.
  const overlap = contact * (1 - b);
  const alpha =
    overlap >= 2 * rLight
      ? 1
      : Math.max(0, (3 * rLight * overlap ** 2 - overlap ** 3) / (4 * rLight ** 3));
  const impactEnergy = (alpha * 0.5 * ((m1 * m2) / M) * speed * speed) / M;
  const gamma = light / heavy;
  const threshold =
    ((1.9 * 0.6 * M) / bodyRadius(M)) * ((gamma + 1) ** 2 / (4 * gamma)) ** 0.85;
  const loss = Math.min(MAX_PIECES / (MAX_PIECES + 1), (0.5 * impactEnergy) / threshold);
  if (loss >= MIN_MASS_LOSS) return { kind: "fragment", largestFraction: 1 - loss };

  const g2 = ((heavy - light) / M) ** 2;
  const k = (1 - b) ** 2.5;
  const vMerge = vEsc * (2.43 * g2 * k - 0.0408 * g2 + 1.86 * k + 1.08);
  return { kind: speed <= vMerge ? "merge" : "graze", largestFraction: 1 };
}

export interface Resolved {
  bodies: Body[];
  event: ImpactEvent;
}

/** Resolves the touching pair `i`, `j`. Returns new arrays; inputs untouched. */
export function resolveContact(bodies: Body[], i: number, j: number): Resolved {
  const a = bodies[i]!;
  const b = bodies[j]!;
  const M = a.mass + b.mass;
  const mu = (a.mass * b.mass) / M;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const dist = Math.hypot(dx, dy);
  const rvx = b.vx - a.vx;
  const rvy = b.vy - a.vy;
  const speed = Math.hypot(rvx, rvy);
  // Coincident centres have no line between them; any fixed one will do.
  const nx = dist > 1e-9 ? dx / dist : 1;
  const ny = dist > 1e-9 ? dy / dist : 0;
  const sideways = rvy * nx - rvx * ny;
  const sinAngle = speed > 1e-9 ? Math.min(1, Math.abs(sideways) / speed) : 0;

  const merged = mergeBodies(a, b);
  const survivor = a.mass >= b.mass ? a : b;
  const other = survivor === a ? b : a;
  const rest = bodies.filter((_, k) => k !== i && k !== j);
  const base: Omit<ImpactEvent, "kind" | "removedIds" | "createdIds"> = {
    x: merged.x,
    y: merged.y,
    vx: merged.vx,
    vy: merged.vy,
    mass: M,
    energy: 0.5 * mu * speed * speed,
    binding: (a.mass * b.mass) / Math.sqrt(dist * dist + EPS2),
    survivorId: survivor.id,
    otherId: other.id,
    survivorMass: survivor.mass,
    otherMass: other.mass,
  };
  const mergeResult = (): Resolved => ({
    bodies: bodies.flatMap((body) =>
      body === survivor ? [merged] : body === other ? [] : [body],
    ),
    event: { ...base, kind: "merge", removedIds: [other.id], createdIds: [] },
  });

  const impact = classifyImpact(a.mass, b.mass, speed, sinAngle);
  if (impact.kind === "merge") return mergeResult();

  const before = totalEnergy(bodies);

  if (impact.kind === "graze") {
    // Lift the pair just clear of each other about their centre of mass.
    const gap = Math.max(dist, (bodyRadius(a.mass) + bodyRadius(b.mass)) * CONTACT_CLEARANCE);
    const place = (body: Body, side: number): Body => ({
      ...body,
      x: merged.x + nx * side,
      y: merged.y + ny * side,
      vx: merged.vx,
      vy: merged.vy,
    });
    const a2 = place(a, (-gap * b.mass) / M);
    const b2 = place(b, (gap * a.mass) / M);
    const budget = before - totalEnergy([...rest, a2, b2]);
    if (budget <= 0) return mergeResult();
    const kept = Math.min(GRAZE_TANGENTIAL * Math.abs(sideways), Math.sqrt((2 * budget) / mu));
    const t = Math.sign(sideways) * kept;
    a2.vx += (ny * t * b.mass) / M;
    a2.vy -= (nx * t * b.mass) / M;
    b2.vx -= (ny * t * a.mass) / M;
    b2.vy += (nx * t * a.mass) / M;
    return {
      bodies: bodies.map((body) => (body === a ? a2 : body === b ? b2 : body)),
      event: { ...base, kind: "graze", removedIds: [], createdIds: [] },
    };
  }

  // Break-up: one remnant, the rest as equal pieces thrown outwards in a ring.
  const slots = MAX_BODIES - rest.length - 1;
  const wanted = (1 - impact.largestFraction) * M;
  const count = Math.min(MAX_PIECES, slots, Math.floor(wanted / MIN_PIECE_MASS));
  if (count < 1) return mergeResult();
  // With few pieces, none may outweigh the remnant that keeps the name.
  const lost = Math.min(wanted, (M * count) / (count + 1));
  const pieceMass = lost / count;
  const rPiece = bodyRadius(pieceMass);
  let ring = PIECE_CLEARANCE * (bodyRadius(M - lost) + rPiece);
  if (count > 1) ring = Math.max(ring, (PIECE_CLEARANCE * rPiece) / Math.sin(Math.PI / count));

  const startAngle = Math.atan2(rvy, rvx) + Math.PI / count;
  const ids = pieceIds(survivor.id, new Set(bodies.map((body) => body.id)), count);
  const offsets = [
    { id: survivor.id, mass: M - lost, ux: 0, uy: 0 },
    ...ids.map((id, k) => {
      const angle = startAngle + (2 * Math.PI * k) / count;
      return { id, mass: pieceMass, ux: Math.cos(angle), uy: Math.sin(angle) };
    }),
  ];
  // Centre of mass of the pattern, removed so position and momentum both hold.
  const cx = offsets.reduce((sum, o) => sum + o.mass * o.ux, 0) / M;
  const cy = offsets.reduce((sum, o) => sum + o.mass * o.uy, 0) / M;
  const placed: Body[] = offsets.map((o) => ({
    id: o.id,
    mass: o.mass,
    x: merged.x + (o.ux - cx) * ring,
    y: merged.y + (o.uy - cy) * ring,
    vx: merged.vx,
    vy: merged.vy,
  }));
  const budget = before - totalEnergy([...rest, ...placed]);
  if (budget <= 0) return mergeResult();
  const unitKinetic = offsets.reduce(
    (sum, o) => sum + 0.5 * o.mass * ((o.ux - cx) ** 2 + (o.uy - cy) ** 2),
    0,
  );
  const outward = Math.sqrt((PIECE_ENERGY_SHARE * budget) / unitKinetic);
  placed.forEach((body, k) => {
    body.vx += (offsets[k]!.ux - cx) * outward;
    body.vy += (offsets[k]!.uy - cy) * outward;
  });

  return {
    bodies: [...rest, ...placed],
    event: { ...base, kind: "fragment", removedIds: [other.id], createdIds: ids },
  };
}

export interface Encounters {
  bodies: Body[];
  events: ImpactEvent[];
}

/** Pulls apart every light body inside a heavy one's Roche limit. */
export function disruptTidally(bodies: Body[]): Encounters {
  let current = bodies;
  const events: ImpactEvent[] = [];
  for (const light of bodies) {
    if (isPiece(light.id)) continue; // pieces stay whole, so no endless cascade
    const heavy = current.find((body) => {
      const ratio = body.mass / light.mass;
      if (ratio < TIDAL_MIN_MASS_RATIO) return false;
      const limit = ROCHE_RIGID * bodyRadius(light.mass) * Math.cbrt(ratio);
      return (body.x - light.x) ** 2 + (body.y - light.y) ** 2 < limit * limit;
    });
    if (!heavy || !current.includes(light)) continue;
    const count = Math.min(
      MAX_PIECES,
      MAX_BODIES - current.length + 1,
      Math.floor(light.mass / MIN_PIECE_MASS),
    );
    if (count < 2) continue;

    const dx = light.x - heavy.x;
    const dy = light.y - heavy.y;
    const dist = Math.hypot(dx, dy);
    const nx = dist > 1e-9 ? dx / dist : 1;
    const ny = dist > 1e-9 ? dy / dist : 0;
    const mass = light.mass / count;
    const spacing = TIDAL_SPACING * bodyRadius(mass);
    const ids = pieceIds(light.id, new Set(current.map((body) => body.id)), count);
    const pieces = ids.map((id, k): Body => {
      const along = (k - (count - 1) / 2) * spacing;
      return { ...light, id, mass, x: light.x + nx * along, y: light.y + ny * along };
    });
    const binding = (light.mass * heavy.mass) / Math.sqrt(dist * dist + EPS2);
    current = [...current.filter((body) => body !== light), ...pieces];
    events.push({
      kind: "tidal",
      x: light.x,
      y: light.y,
      vx: light.vx,
      vy: light.vy,
      mass: light.mass,
      energy: 0.1 * binding,
      binding,
      survivorId: heavy.id,
      otherId: light.id,
      survivorMass: heavy.mass,
      otherMass: light.mass,
      removedIds: [light.id],
      createdIds: ids,
    });
  }
  return { bodies: current, events };
}

/** How many substeps the closest, fastest pair needs (1, 2, 4 or 8). */
function substepsFor(bodies: Body[], dt: number): number {
  let rate = 0;
  for (let i = 0; i < bodies.length; i++) {
    const a = bodies[i]!;
    for (let j = i + 1; j < bodies.length; j++) {
      const b = bodies[j]!;
      const d2 = (b.x - a.x) ** 2 + (b.y - a.y) ** 2;
      const soft = d2 + EPS2;
      rate = Math.max(rate, Math.sqrt((a.mass + b.mass) / (soft * Math.sqrt(soft))));
      const near = 4 * (bodyRadius(a.mass) + bodyRadius(b.mass));
      if (d2 < near * near) {
        rate = Math.max(rate, Math.hypot(b.vx - a.vx, b.vy - a.vy) / Math.sqrt(soft));
      }
    }
  }
  let n = 1;
  while (n < MAX_SUBSTEPS && (dt * rate) / n > SUBSTEP_TOLERANCE) n *= 2;
  return n;
}

/**
 * Earliest pair to touch while moving from `from` to `to`, with the fraction
 * of the move at which it happens. Testing the path, not just its end, is what
 * stops a fast body passing straight through a small one.
 */
function firstContact(from: Body[], to: Body[]): { i: number; j: number; at: number } | null {
  let best: { i: number; j: number; at: number } | null = null;
  for (let i = 0; i < from.length; i++) {
    const a0 = from[i]!;
    const a1 = to[i]!;
    for (let j = i + 1; j < from.length; j++) {
      const b0 = from[j]!;
      const b1 = to[j]!;
      const reach = bodyRadius(a0.mass) + bodyRadius(b0.mass);
      const x = b0.x - a0.x;
      const y = b0.y - a0.y;
      const c = x * x + y * y - reach * reach;
      let at: number;
      if (c < 0) {
        // Already overlapping: let it go only if it is really flying apart.
        const vx = b0.vx - a0.vx;
        const vy = b0.vy - a0.vy;
        const leaving = x * vx + y * vy > 0;
        const escape = mutualEscapeSpeed(a0.mass, b0.mass, reach);
        if (leaving && vx * vx + vy * vy > escape * escape) continue;
        at = 0;
      } else {
        const mx = b1.x - a1.x - x;
        const my = b1.y - a1.y - y;
        const qa = mx * mx + my * my;
        const qb = x * mx + y * my;
        if (qb >= 0 || qa === 0) continue; // not closing in
        const disc = qb * qb - qa * c;
        if (disc < 0) continue;
        at = (-qb - Math.sqrt(disc)) / qa;
        if (at > 1) continue;
      }
      if (!best || at < best.at) best = { i, j, at };
    }
  }
  return best;
}

/**
 * One fixed step of gravity with every collision and tidal break-up in it.
 * Without a close encounter this is exactly `step(bodies, dt)`.
 */
export function stepWithEncounters(bodies: Body[], dt: number): Encounters {
  let current = bodies;
  const events: ImpactEvent[] = [];
  const n = substepsFor(bodies, dt);
  for (let s = 0; s < n; s++) {
    let left = dt / n;
    for (let hits = 0; ; hits++) {
      const next = step(current, left);
      const contact = hits < MAX_HITS_PER_SUBSTEP ? firstContact(current, next) : null;
      if (!contact) {
        current = next;
        break;
      }
      const until = left * contact.at;
      const resolved = resolveContact(
        until > 0 ? step(current, until) : current,
        contact.i,
        contact.j,
      );
      current = resolved.bodies;
      events.push(resolved.event);
      left -= until;
    }
  }
  const tidal = disruptTidally(current);
  if (tidal.events.length > 0) events.push(...tidal.events);
  return { bodies: tidal.bodies, events };
}
