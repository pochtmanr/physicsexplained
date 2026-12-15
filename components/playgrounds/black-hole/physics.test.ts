import { describe, expect, it } from "vitest";
import {
  ISCO,
  SHADOW_B,
  advanceParticle,
  barrierRadius,
  circularParticle,
  circularSpeed,
  classify,
  clockRate,
  effectivePotential,
  keplerOmega,
  launchParticle,
  localSpeed,
  photonDeflection,
  radialVelocity,
  radius,
  shadowAngle,
  traceToDisk,
  type Particle,
} from "./physics";
import { buildLensTable, lensImages, type LensImage } from "./lens-table";

const energyOf = (p: Particle) => {
  const r = radius(p);
  const rdot = radialVelocity(p);
  return rdot * rdot + effectivePotential(r, p.L);
};

describe("circular orbits", () => {
  it("keeps a circular orbit at 6 r_s circular, at Kepler's angular speed", () => {
    const p = circularParticle(1, [6, 0, 0]);
    const period = (2 * Math.PI) / keplerOmega(6);
    let minR = Infinity;
    let maxR = 0;
    for (let i = 0; i < 400; i++) {
      advanceParticle(p, period / 200);
      minR = Math.min(minR, radius(p));
      maxR = Math.max(maxR, radius(p));
    }
    expect(minR).toBeGreaterThan(5.995);
    expect(maxR).toBeLessThan(6.005);
    // Two periods of coordinate time bring it back to the start.
    expect(p.x[0]).toBeCloseTo(6, 1);
    expect(Math.abs(p.x[2])).toBeLessThan(0.1);
  });

  it("has the textbook energy and speed at the ISCO", () => {
    const p = circularParticle(1, [ISCO, 0, 0]);
    expect(p.E).toBeCloseTo(Math.sqrt(8 / 9), 6);
    expect(p.L).toBeCloseTo(Math.sqrt(3), 6);
    expect(circularSpeed(ISCO)).toBeCloseTo(0.5, 6);
    expect(localSpeed(p)).toBeCloseTo(0.5, 6);
  });

  it("conserves E² = ṙ² + V along an eccentric orbit", () => {
    const p = launchParticle(1, [10, 0, 0], [0, 0, 0.27]);
    const E2 = p.E * p.E;
    for (let i = 0; i < 300; i++) {
      advanceParticle(p, 5);
      expect(energyOf(p)).toBeCloseTo(E2, 6);
    }
    expect(classify(p)).toBe("bound");
  });

  it("turns the orbit's long axis forward: perihelion precession", () => {
    const p = launchParticle(1, [12, 0, 0], [0, 0, 0.2]);
    let last = radius(p);
    let falling = false;
    const apoapses: number[] = [];
    for (let i = 0; i < 40000 && apoapses.length < 2; i++) {
      advanceParticle(p, 0.5);
      const r = radius(p);
      if (r < last && !falling && i > 0) apoapses.push(Math.atan2(p.x[2], p.x[0]));
      falling = r < last;
      last = r;
    }
    const shift = (apoapses[1] - apoapses[0] + 4 * Math.PI) % (2 * Math.PI);
    // Newton would bring it back to the same angle; here it moves on noticeably.
    expect(shift).toBeGreaterThan(0.3);
  });
});

describe("plunges and escapes", () => {
  it("lets an orbit just inside the ISCO fall in once nudged", () => {
    const p = launchParticle(1, [2.8, 0, 0], [0, 0, circularSpeed(2.8) * 0.97]);
    expect(classify(p)).toBe("plunge");
    for (let i = 0; i < 2000 && p.alive; i++) advanceParticle(p, 1);
    expect(p.alive).toBe(false);
    expect(classify(p)).toBe("captured");
  });

  it("freezes a falling clock at the horizon, as seen from afar", () => {
    const p = launchParticle(1, [5, 0, 0], [0, 0, 0]);
    expect(clockRate(p)).toBeGreaterThan(0.85);
    let rate = 1;
    for (let i = 0; i < 4000 && p.alive; i++) {
      advanceParticle(p, 0.05);
      if (p.alive) rate = clockRate(p);
    }
    expect(rate).toBeLessThan(0.05);
  });

  it("sends a fast particle away", () => {
    const p = launchParticle(1, [8, 0, 0], [0.5, 0, 0.3]);
    expect(classify(p)).toBe("escape");
  });

  it("has no barrier below L = √3", () => {
    expect(barrierRadius(1.7)).toBeNull();
    expect(barrierRadius(2)).toBeCloseTo(2, 6);
  });
});

describe("light", () => {
  it("captures rays inside the critical impact parameter and lets the rest go", () => {
    expect(SHADOW_B).toBeCloseTo(2.598, 3);
    expect(photonDeflection(SHADOW_B - 0.02)).toBeNull();
    expect(photonDeflection(SHADOW_B + 0.02)).not.toBeNull();
  });

  it("bends a distant ray by 2r_s/b, Einstein's weak-field angle", () => {
    const b = 400;
    const bend = photonDeflection(b)!;
    expect(bend / (2 / b)).toBeCloseTo(1, 1);
  });

  it("sees the shadow at the angle a hovering camera should", () => {
    // Far away the shadow edge is at b_c / D.
    expect(shadowAngle(1e5) * 1e5).toBeCloseTo(SHADOW_B, 2);
    const D = 20;
    const a = shadowAngle(D);
    const cam: [number, number, number] = [0, 0, D];
    const inside = traceToDisk(cam, [0, Math.sin(a * 0.98), -Math.cos(a * 0.98)], true, 80, false);
    const outside = traceToDisk(cam, [0, Math.sin(a * 1.03), -Math.cos(a * 1.03)], true, 80, false);
    expect(inside.captured).toBe(true);
    expect(outside.captured).toBe(false);
  });

  it("finds the disk point under a straight-down ray", () => {
    const hit = traceToDisk([0, 30, 0.001], [0.2, -1, 0], false);
    expect(hit.disk![0]).toBeCloseTo(6, 1);
  });
});

describe("lens table", () => {
  const D = 25;
  const table = buildLensTable(D);
  const out: LensImage[] = [{ dir: [0, 0, 0], order: 0 }, { dir: [0, 0, 0], order: 0 }, { dir: [0, 0, 0], order: 0 }];

  it("shows a far-side point twice: above and below the shadow", () => {
    const cam: [number, number, number] = [0, 0, D];
    // Behind the hole and a little up: primary image above centre, secondary below.
    const n = lensImages(table, cam, [0, 1, -10], out);
    expect(n).toBe(2);
    const primary = out.find((i) => i.order === 0)!;
    const secondary = out.find((i) => i.order === 1)!;
    expect(primary.dir[1]).toBeGreaterThan(0);
    expect(secondary.dir[1]).toBeLessThan(0);
    // Both lie outside the shadow.
    const shadow = shadowAngle(D);
    expect(Math.asin(primary.dir[1])).toBeGreaterThan(shadow);
    expect(Math.asin(-secondary.dir[1])).toBeGreaterThan(shadow);
  });

  it("agrees with the ray tracer about where a disk point appears", () => {
    const cam: [number, number, number] = [0, 6, D];
    const camD = Math.hypot(...cam);
    const tableHere = buildLensTable(camD);
    const target: [number, number, number] = [7, 0, -4];
    const n = lensImages(tableHere, cam, target, out);
    expect(n).toBeGreaterThan(0);
    const primary = out.find((i) => i.order === 0)!;
    const hit = traceToDisk(cam, primary.dir, true);
    expect(hit.disk).not.toBeNull();
    expect(Math.hypot(hit.disk![0] - target[0], hit.disk![2] - target[2])).toBeLessThan(0.25);
  });

  it("puts a near-side point straight where it is, with lensing off", () => {
    const n = lensImages(null, [0, 0, 10], [0, 0, 5], out);
    expect(n).toBe(1);
    expect(out[0].dir[2]).toBeCloseTo(-1, 6);
  });
});
