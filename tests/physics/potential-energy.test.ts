import { describe, expect, it } from "vitest";
import { g_SI } from "@/lib/physics/constants";
import {
  BEAD_MASS,
  EARTH_RADIUS,
  GM_EARTH,
  WIRE_LENGTH,
  beadAt,
  beadForce,
  beadPath,
  beadPotential,
  electronProtonPotential,
  potentialForce,
  potentialFrom,
  standardPotential,
  turningPoints,
  wireHeight,
  wireSlope,
} from "@/lib/physics/potential-energy";

describe("the wire", () => {
  it("has slopes a real wire can have, and heights that fit the drawing", () => {
    for (let s = 0; s <= WIRE_LENGTH; s += 0.01) {
      // dh/ds is a sine: distance is measured along the wire.
      expect(Math.abs(wireSlope(s))).toBeLessThan(0.85);
      expect(wireHeight(s)).toBeGreaterThan(0);
      expect(wireHeight(s)).toBeLessThanOrEqual(3 + 1e-9);
    }
  });

  it("gives a force that is minus the slope of the potential energy", () => {
    const h = 1e-5;
    for (let s = 0.5; s < 20; s += 0.37) {
      const slope = (beadPotential(s + h) - beadPotential(s - h)) / (2 * h);
      expect(beadForce(s)).toBeCloseTo(-slope, 5);
    }
    // Left of the hilltop the bead is pushed left, right of it to the right.
    expect(beadForce(8.5)).toBeLessThan(0);
    expect(beadForce(10.5)).toBeGreaterThan(0);
  });
});

describe("the bead", () => {
  it("keeps its total energy and stays between its turning points", () => {
    for (const s0 of [0.5, 2, 3, 7, 9.4, 11, 14, 19.5]) {
      const path = beadPath(s0, 10);
      const total = beadPotential(s0);
      const [a, b] = turningPoints(s0);
      for (let t = 0; t <= 10; t += 0.05) {
        const { s, v } = beadAt(path, t);
        expect(0.5 * BEAD_MASS * v * v + beadPotential(s)).toBeCloseTo(total, 2);
        expect(s).toBeGreaterThan(a - 0.01);
        expect(s).toBeLessThan(b + 0.01);
      }
    }
  });

  it("stands at the total energy at both turning points", () => {
    for (let s0 = 0.5; s0 <= 19.5; s0 += 0.1) {
      const ends = turningPoints(s0);
      expect(Math.min(Math.abs(ends[0] - s0), Math.abs(ends[1] - s0)), `${s0}`).toBeLessThan(1e-9);
      for (const end of ends) expect(beadPotential(end)).toBeCloseTo(beadPotential(s0), 6);
    }
  });

  it("gives the numbers quoted in the guide", () => {
    const ends = (s0: number) => turningPoints(s0).map((s) => s.toFixed(1));
    expect(beadPotential(3).toFixed(1)).toBe("16.0");
    expect(ends(3)).toEqual(["3.0", "7.9"]);
    expect(beadPotential(2).toFixed(1)).toBe("22.3");
    expect(ends(2)).toEqual(["2.0", "18.1"]);
    expect(beadPotential(9.4).toFixed(1)).toBe("19.2");
    expect(Math.abs(beadForce(9.4))).toBeLessThan(0.1);
    expect(beadPotential(5.2).toFixed(1)).toBe("8.2");
    expect(Math.abs(beadForce(5.2))).toBeLessThan(0.15);
  });
});

describe("a zero of your choice", () => {
  it("changes the values but not the difference or the force", () => {
    for (const [system, a, b] of [
      ["ground", 0, 6],
      ["space", 1, 2],
      ["spring", 0, 0.3],
    ] as const) {
      const diffs = [a, b, system === "space" ? Infinity : (a + b) / 2].map(
        (zero) => potentialFrom(system, b, zero) - potentialFrom(system, a, zero),
      );
      for (const d of diffs) expect(d).toBeCloseTo(diffs[0]!, 3);
      expect(potentialFrom(system, b, b)).toBe(0);
    }
  });

  it("has forces that are minus the slope", () => {
    for (const x of [1, 2, 5]) {
      const h = 1e-5;
      const metre = { ground: 1, space: EARTH_RADIUS, spring: 1 };
      for (const system of ["ground", "space", "spring"] as const) {
        const slope =
          (standardPotential(system, x + h) - standardPotential(system, x - h)) /
          (2 * h * metre[system]);
        expect(potentialForce(system, x)).toBeCloseTo(-slope, 3);
      }
    }
  });

  it("matches known values", () => {
    expect(potentialFrom("ground", 6, 0).toFixed(1)).toBe("58.8");
    expect(potentialFrom("ground", 0, 10).toFixed(1)).toBe("-98.1");
    expect(potentialFrom("ground", 6, 10).toFixed(1)).toBe("-39.2");
    expect(potentialFrom("spring", 0.3, 0)).toBeCloseTo(9, 9);
    expect(potentialForce("spring", 0.3)).toBeCloseTo(-60, 9);
    expect((standardPotential("space", 1) / 1e6).toFixed(1)).toBe("-62.6");
    expect((standardPotential("space", 2) / 1e6).toFixed(1)).toBe("-31.3");
    expect((potentialFrom("space", 2, 1) / 1e6).toFixed(1)).toBe("31.3");
    expect(potentialForce("space", 1).toFixed(2)).toBe("-9.82");
    expect(potentialForce("space", 2).toFixed(2)).toBe("-2.46");
    // Falling from far away to the ground gives escape speed, 11.186 km/s.
    expect(Math.sqrt((2 * GM_EARTH) / EARTH_RADIUS) / 1000).toBeCloseTo(11.186, 2);
    // At the Bohr radius: minus the Hartree energy.
    expect(electronProtonPotential(5.29177210544e-11) * 1e18).toBeCloseTo(-4.35974, 4);
  });

  it("backs the numbers in the article", () => {
    // mgh against the exact difference, for a climb of 1% and 10% of the radius
    const error = (f: number) => {
      const exact = potentialFrom("space", 1 + f, 1);
      const flat = (GM_EARTH / EARTH_RADIUS ** 2) * f * EARTH_RADIUS;
      return flat / exact - 1;
    };
    expect(error(0.01)).toBeCloseTo(0.01, 6);
    expect(error(400 / 6371)).toBeCloseTo(0.063, 3);
    // Upper reservoir at Bath County: 23 300 acre-feet, 1203 ft between the levels
    const joules = 23300 * 1233.48 * 1000 * g_SI * 1203 * 0.3048;
    expect(joules / 1e14).toBeCloseTo(1.03, 2);
    // A 70 kg person climbing 3 m, against one food calorie
    expect((70 * g_SI * 3) / 1000).toBeCloseTo(2.06, 2);
  });
});
