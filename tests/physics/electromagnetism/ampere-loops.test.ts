import { describe, expect, it } from "vitest";
import { MU_0 } from "@/lib/physics/constants";
import { solenoidField, toroidField, wireFieldByAmpere } from "@/lib/physics/electromagnetism/ampere";
import {
  LOOP_SHAPES,
  ROUND_CONDUCTORS,
  enclosedByWalk,
  enclosedCurrent,
  loopPoints,
  peakField,
  roundConductorField,
  walkLoop,
  walkerAt,
  wireFieldAt,
} from "@/lib/physics/electromagnetism/ampere-loops";

const last = (a: number[]) => a[a.length - 1]!;

describe("wireFieldAt", () => {
  it("has the size of the wire formula and turns counter-clockwise around current out of the page", () => {
    const right = wireFieldAt(5, { x: 0.02, y: 0 });
    expect(right.x).toBeCloseTo(0, 15);
    expect(right.y).toBeCloseTo(wireFieldByAmpere(5, 0.02), 15);
    // Above the wire a counter-clockwise field points to the negative x side
    expect(wireFieldAt(5, { x: 0, y: 0.02 }).x).toBeLessThan(0);
    expect(wireFieldAt(-5, { x: 0.02, y: 0 }).y).toBeLessThan(0);
  });
});

describe("walkLoop", () => {
  it.each(LOOP_SHAPES)("gives μ₀I around the wire for a %s, wherever the loop sits", (shape) => {
    for (const cx of [0, 0.01]) {
      const walk = walkLoop(loopPoints(shape, 0.0205, cx), 5);
      expect(last(walk.sum) / (MU_0 * 5)).toBeCloseTo(1, 10);
      expect(enclosedByWalk(walk, 5)).toBe(5);
    }
  });

  it.each(LOOP_SHAPES)("gives zero for a %s beside the wire, though the sum on the way is not zero", (shape) => {
    const walk = walkLoop(loopPoints(shape, 0.0205, 0.035), 5);
    expect(last(walk.sum) / (MU_0 * 5)).toBeCloseTo(0, 10);
    expect(Math.max(...walk.sum) / (MU_0 * 5)).toBeGreaterThan(0.09);
    expect(enclosedByWalk(walk, 5)).toBe(0);
  });

  it("changes sign with the current", () => {
    const walk = walkLoop(loopPoints("blob", 0.0205, 0), -3);
    expect(last(walk.sum) / (MU_0 * -3)).toBeCloseTo(1, 10);
    expect(enclosedByWalk(walk, -3)).toBe(-3);
    expect(enclosedByWalk(walkLoop(loopPoints("circle", 0.0205, 0), 0), 0)).toBe(0);
  });

  it("agrees with adding up B · dℓ directly", () => {
    const points = loopPoints("square", 0.0205, 0.005, 7200);
    let sum = 0;
    points.forEach((p, i) => {
      const q = points[(i + 1) % points.length]!;
      const b = wireFieldAt(5, { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 });
      sum += b.x * (q.x - p.x) + b.y * (q.y - p.y);
    });
    expect(sum / (MU_0 * 5)).toBeCloseTo(1, 6);
  });
});

describe("walkerAt", () => {
  const points = loopPoints("circle", 0.0205, 0);
  const walk = walkLoop(points, 5);
  it("starts on the far side, goes up first, and collects a quarter in a quarter turn", () => {
    const start = walkerAt(points, walk, 0);
    expect(start.point).toEqual(points[0]);
    expect(start.direction.y).toBeGreaterThan(0.99);
    const quarter = walkerAt(points, walk, 0.25);
    expect(quarter.point.y).toBeCloseTo(0.0205, 5);
    expect(quarter.sum / last(walk.sum)).toBeCloseTo(0.25, 6);
  });
  it("comes back to where it started", () => {
    const end = walkerAt(points, walk, 1);
    expect(end.point.x).toBeCloseTo(points[0]!.x, 12);
    expect(end.point.y).toBeCloseTo(points[0]!.y, 12);
    expect(end.sum).toBeCloseTo(last(walk.sum), 15);
  });
});

describe("round conductors", () => {
  const { wire, tube, coax } = ROUND_CONDUCTORS;
  it("encloses a quarter of the current at half the radius of a solid wire", () => {
    expect(enclosedCurrent(wire, 10, 0.002)).toBeCloseTo(2.5, 12);
    expect(roundConductorField(wire, 10, 0.002)).toBeCloseTo(roundConductorField(wire, 10, 0.004) / 2, 15);
  });
  it("looks like a thin wire from outside", () => {
    for (const c of [wire, tube]) {
      expect(roundConductorField(c, 10, 0.008)).toBeCloseTo(wireFieldByAmpere(10, 0.008), 15);
    }
    expect(peakField(wire, 10)).toBeCloseTo(0.0005, 8);
    expect(peakField(coax, 10)).toBeCloseTo(0.002, 8);
  });
  it("has no field in a hollow tube or outside a coaxial cable", () => {
    expect(roundConductorField(tube, 10, 0.0029)).toBe(0);
    expect(roundConductorField(coax, 10, 0.006)).toBe(0);
    expect(enclosedCurrent(coax, 10, 0.0025)).toBe(10);
  });
  it("has its peak at the surface of the inner conductor", () => {
    for (const c of [wire, tube, coax]) {
      for (let r = 0; r <= 0.01; r += 0.00005) {
        expect(roundConductorField(c, 10, r)).toBeLessThanOrEqual(peakField(c, 10) * (1 + 1e-12));
      }
    }
  });
});

describe("numbers quoted in the dictionary article", () => {
  it("matches the table", () => {
    expect(wireFieldByAmpere(10, 0.01)).toBeCloseTo(2e-4, 8);
    expect(solenoidField(1000, 1)).toBeCloseTo(1.2566e-3, 6);
    expect(toroidField(500, 2, 0.05)).toBeCloseTo(4e-3, 7);
    // ITER: 5.3 T at 6.2 m needs about 164 million ampere-turns
    expect((5.3 * 2 * Math.PI * 6.2) / MU_0 / 1e6).toBeCloseTo(164.3, 0);
  });
});
