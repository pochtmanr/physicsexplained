import { describe, expect, it } from "vitest";
import {
  DROP_TURN,
  IMPULSE_FACE_POINTS,
  IMPULSE_TURN,
  PITCH,
  SWING,
  TEETH,
  TICK_AT,
  type Pallet,
  type Vec,
  dailyErrorForLength,
  escapementState,
  palletOutline,
  toothOutline,
} from "@/lib/physics/escapement";
import { smallAnglePeriod } from "@/lib/physics/pendulum";

function inside(p: Vec, poly: Vec[]): boolean {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i]!;
    const b = poly[j]!;
    if (a.y > p.y !== b.y > p.y && p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x) hit = !hit;
  }
  return hit;
}

function distance(p: Vec, a: Vec, b: Vec): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const s = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(p.x - a.x - s * dx, p.y - a.y - s * dy);
}

/** Distance from a point to the outline of a polygon. */
function toOutline(p: Vec, poly: Vec[]): number {
  return Math.min(...poly.map((a, i) => distance(p, a, poly[(i + 1) % poly.length]!)));
}

const along = (a: Vec, b: Vec, n: number): Vec[] =>
  Array.from({ length: n + 1 }, (_, k) => ({
    x: a.x + ((b.x - a.x) * k) / n,
    y: a.y + ((b.y - a.y) * k) / n,
  }));

describe("escapement timing", () => {
  it("turns the wheel by one tooth per full period and half a tooth per beat", () => {
    for (let n = 0; n < 40; n++) {
      expect(escapementState(n).wheel).toBeCloseTo((n * PITCH) / 2, 12);
      expect(escapementState(n).ticks).toBe(n);
    }
    expect(escapementState(2 * TEETH).wheel).toBeCloseTo(2 * Math.PI, 12);
    expect(IMPULSE_TURN + DROP_TURN).toBeCloseTo(PITCH / 2, 12);
  });

  it("never turns back (no recoil) and stays still while locked", () => {
    let last = escapementState(0);
    for (let b = 0.001; b < 4; b += 0.001) {
      const now = escapementState(b);
      expect(now.wheel).toBeGreaterThanOrEqual(last.wheel - 1e-12);
      if (now.phase === "locked" && last.phase === "locked") expect(now.wheel).toBeCloseTo(last.wheel, 12);
      expect(Math.abs(now.anchor)).toBeLessThanOrEqual(SWING + 1e-12);
      last = now;
    }
  });

  it("ticks once in every beat", () => {
    expect(escapementState(TICK_AT - 0.001).ticks).toBe(0);
    expect(escapementState(TICK_AT + 0.001).ticks).toBe(1);
  });
});

describe("escapement geometry", () => {
  const beats = Array.from({ length: 1600 }, (_, k) => k / 400);

  it("keeps every tooth out of both pallets at all times", () => {
    for (const b of beats) {
      const s = escapementState(b);
      for (const pallet of ["entry", "exit"] as Pallet[]) {
        const poly = palletOutline(pallet, s.anchor);
        for (let i = 0; i < TEETH; i++) {
          const [front, tip, back] = toothOutline(i, s.wheel);
          for (const p of [...along(tip, front, 12), ...along(tip, back, 12)]) {
            if (inside(p, poly)) expect(toOutline(p, poly), `${pallet} at beat ${b}`).toBeLessThan(1e-3);
          }
          // Nor may a corner of the pallet enter a tooth.
          for (const p of poly) {
            const tooth = [front, tip, back];
            if (inside(p, tooth)) expect(toOutline(p, tooth), `${pallet} at beat ${b}`).toBeLessThan(1e-3);
          }
        }
      }
    }
  });

  it("has a tooth touching the named pallet whenever it is locked or pushing", () => {
    for (const b of beats) {
      const s = escapementState(b);
      if (s.phase === "drop") continue;
      const poly = palletOutline(s.pallet, s.anchor);
      const gap = Math.min(
        ...Array.from({ length: TEETH }, (_, i) => toOutline(toothOutline(i, s.wheel)[1], poly)),
      );
      expect(gap, `beat ${b}`).toBeLessThan(1e-3);
    }
  });

  it("pushes on the impulse face and nowhere else", () => {
    const s = escapementState(0.5);
    expect(s.phase).toBe("impulse");
    const face = palletOutline("entry", s.anchor).slice(0, IMPULSE_FACE_POINTS);
    const tip = toothOutline(0, s.wheel)[1];
    const gap = Math.min(...face.slice(1).map((p, i) => distance(tip, face[i]!, p)));
    expect(gap).toBeLessThan(1e-3);
  });
});

describe("pendulum length and the dial", () => {
  it("has a two-second period at 0.994 m", () => {
    expect(smallAnglePeriod(0.994)).toBeCloseTo(2, 3);
    expect(dailyErrorForLength(0.994)).toBe(0);
  });
  it("loses about 1.4 minutes a day when 2 mm longer", () => {
    expect(dailyErrorForLength(0.996) / 60).toBeCloseTo(-1.45, 1);
  });
  it("halves the period at about a quarter of the length", () => {
    expect(smallAnglePeriod(0.25)).toBeCloseTo(1.0, 2);
  });
});
