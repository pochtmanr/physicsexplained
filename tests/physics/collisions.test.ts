import { describe, expect, it } from "vitest";
import {
  MAX_BODIES,
  classifyImpact,
  disruptTidally,
  isPiece,
  mutualEscapeSpeed,
  resolveContact,
  stepWithEncounters,
  type ImpactEvent,
} from "@/lib/physics/collisions";
import { bodyRadius, totalEnergy, totalMomentum, type Body } from "@/lib/physics/n-body";
import { getPreset } from "@/components/playgrounds/orbital-mechanics/presets";

const DT = 0.005;
const body = (id: string, mass: number, x: number, y: number, vx = 0, vy = 0): Body => ({
  id, mass, x, y, vx, vy,
});
const totalMass = (bs: Body[]) => bs.reduce((sum, b) => sum + b.mass, 0);
const contact = (m1: number, m2: number) => bodyRadius(m1) + bodyRadius(m2);

function run(bodies: Body[], steps: number) {
  let bs = bodies;
  const events: ImpactEvent[] = [];
  for (let i = 0; i < steps; i++) {
    const r = stepWithEncounters(bs, DT);
    bs = r.bodies;
    events.push(...r.events);
  }
  return { bodies: bs, events };
}

/** Small seeded generator, so "random" cases repeat exactly. */
function seeded(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

describe("falling together", () => {
  it.each([1, 5, 50])("two mass-%d bodies at rest merge and stay put", (m) => {
    const { bodies, events } = run([body("a", m, -1.5, 0), body("b", m, 1.5, 0)], 6000);
    expect(events.map((e) => e.kind)).toEqual(["merge"]);
    expect(bodies).toHaveLength(1);
    expect(bodies[0]!.mass).toBeCloseTo(2 * m, 9);
    expect(Math.hypot(bodies[0]!.vx, bodies[0]!.vy)).toBeLessThan(1e-6);
  });

  it("merges bodies dropped on top of each other", () => {
    const { bodies } = run([body("a", 1, 0, 0), body("b", 1, 0, 0)], 1);
    expect(bodies).toHaveLength(1);
    expect(Number.isFinite(bodies[0]!.x)).toBe(true);
  });
});

describe("classifyImpact", () => {
  const at = (m1: number, m2: number, times: number, b: number) =>
    classifyImpact(m1, m2, times * mutualEscapeSpeed(m1, m2, contact(m1, m2)), b);

  it("merges slow hits, shatters violent ones, grazes glancing ones", () => {
    expect(at(1, 1, 1, 0).kind).toBe("merge");
    expect(at(1, 1, 1.2, 0).kind).toBe("merge");
    expect(at(1, 1, 3, 0).kind).toBe("fragment");
    expect(at(1, 1, 3, 0).largestFraction).toBeLessThan(0.6);
    expect(at(1, 1, 1.5, 0.7).kind).toBe("graze");
    expect(at(100, 1, 5, 0).kind).not.toBe("fragment");
  });

  it("does not care which body comes first", () => {
    for (const [m1, m2, v, b] of [[1, 3, 2, 0.2], [10, 1, 1.4, 0.8], [5, 5, 4, 0]] as const) {
      expect(at(m1, m2, v, b)).toEqual(at(m2, m1, v, b));
    }
  });
});

describe("conservation", () => {
  it("keeps mass and momentum, and never invents energy", () => {
    const rand = seeded(4242);
    const seen = new Set<string>();
    for (let n = 0; n < 600; n++) {
      const m1 = 0.1 + rand() * 20;
      const m2 = 0.1 + rand() * 20;
      const d = contact(m1, m2) * (0.97 + 0.03 * rand());
      const angle = rand() * 2 * Math.PI;
      const speed = rand() * 5 * mutualEscapeSpeed(m1, m2, d);
      const pair = [
        body("a", m1, 0, 0, rand(), rand()),
        body("b", m2, d, 0, speed * Math.cos(angle), speed * Math.sin(angle)),
        body("far", 3, 8, 5, 0.2, -0.1),
      ];
      const { bodies, event } = resolveContact(pair, 0, 1);
      seen.add(event.kind);
      expect(totalMass(bodies)).toBeCloseTo(totalMass(pair), 9);
      const p0 = totalMomentum(pair);
      const p1 = totalMomentum(bodies);
      expect(Math.hypot(p1.px - p0.px, p1.py - p0.py)).toBeLessThan(1e-9);
      const gained = totalEnergy(bodies) - totalEnergy(pair);
      const allowed = event.kind === "merge" ? event.binding * 1.02 : 0;
      expect(gained, event.kind).toBeLessThanOrEqual(allowed + 1e-9);
    }
    expect([...seen].sort()).toEqual(["fragment", "graze", "merge"]);
  });

  it("stays finite, capped and uniquely named in crowded chaos", () => {
    const rand = seeded(99);
    for (let n = 0; n < 12; n++) {
      const start = Array.from({ length: MAX_BODIES }, (_, i) =>
        body(`c${i}`, 0.5 + rand() * 12, (rand() - 0.5) * 6, (rand() - 0.5) * 6,
          (rand() - 0.5) * 20, (rand() - 0.5) * 20),
      );
      let bs = start;
      for (let s = 0; s < 800; s++) {
        bs = stepWithEncounters(bs, DT).bodies;
        expect(bs.length).toBeLessThanOrEqual(MAX_BODIES);
        expect(new Set(bs.map((b) => b.id)).size).toBe(bs.length);
      }
      expect(totalMass(bs)).toBeCloseTo(totalMass(start), 6);
      for (const b of bs) expect(Number.isFinite(b.x + b.y + b.vx + b.vy)).toBe(true);
    }
  });
});

describe("fast bodies", () => {
  it("cannot pass through each other between steps", () => {
    const { events } = run([body("a", 0.5, 0, 0), body("b", 0.5, -2, 0, 150, 0)], 10);
    expect(events.length).toBeGreaterThan(0);
  });
});

describe("tides", () => {
  it("leaves the Moon alone in its preset, and tears it up closer in", () => {
    const bodies = getPreset("sun-earth-moon");
    expect(disruptTidally(bodies).events).toHaveLength(0);
    const earth = bodies.find((b) => b.id === "earth")!;
    const close = bodies.map((b) =>
      b.id === "moon" ? { ...b, x: earth.x + 0.14, y: earth.y } : b,
    );
    const split = disruptTidally(close);
    expect(split.events.map((e) => [e.kind, e.otherId, e.survivorId])).toEqual([
      ["tidal", "moon", "earth"],
    ]);
    expect(totalMass(split.bodies)).toBeCloseTo(totalMass(close), 9);
    expect(totalEnergy(split.bodies)).toBeLessThanOrEqual(totalEnergy(close));
    expect(split.bodies.some((b) => isPiece(b.id))).toBe(true);
    // Pieces are never split again.
    expect(disruptTidally(split.bodies).events).toHaveLength(0);
  });
});
