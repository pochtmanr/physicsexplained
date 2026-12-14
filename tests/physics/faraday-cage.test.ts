import { describe, expect, it } from "vitest";
import {
  chargeInsideTube,
  holeSpacing,
  inducedCharge,
  insideLinePoint,
  outsideLineHeight,
  settledShare,
  sheetLoss,
  shieldedAxisField,
  shieldedStream,
  shieldedSurfaceCharge,
  wallAngle,
} from "@/lib/physics/faraday-cage";

describe("tube in a uniform field", () => {
  it("starts with the outside field everywhere and ends with none inside", () => {
    expect(settledShare(0, 6, 1.2)).toBe(0);
    expect(settledShare(6, 6, 1.2)).toBe(1);
    expect(shieldedAxisField(0.3, 0)).toBe(1);
    expect(shieldedAxisField(2, 0)).toBe(1);
    expect(shieldedAxisField(0.3, 1)).toBe(0);
  });

  it("doubles the field at the wall and fades as 1/x²", () => {
    expect(shieldedAxisField(1, 1)).toBe(2);
    expect(shieldedAxisField(-2, 1)).toBeCloseTo(1.25, 12);
  });

  it("obeys Gauss's law: the jump in the field at the wall is the surface charge", () => {
    for (const f of [0.2, 0.7, 1]) {
      const jump = shieldedAxisField(1, f) - shieldedAxisField(0.999999, f);
      expect(jump).toBeCloseTo(shieldedSurfaceCharge(0, f), 12);
    }
    expect(shieldedSurfaceCharge(Math.PI, 1)).toBeCloseTo(-2, 12);
  });

  it("traces lines of constant stream function that end on the wall", () => {
    for (const [x, s, f] of [[-2, 0.5, 0.6], [1.4, 1.1, 1], [0, 2.4, 1]] as const) {
      const y = outsideLineHeight(x, s, f)!;
      expect(shieldedStream(x, y, f)).toBeCloseTo(s, 9);
    }
    expect(outsideLineHeight(0, 1.5, 1)).toBeNull();
    const a = wallAngle(1.2, 1)!;
    expect(outsideLineHeight(-Math.cos(a) - 1e-9, 1.2, 1)).toBeCloseTo(Math.sin(a), 6);
    expect(wallAngle(2.1, 1)).toBeNull();
  });
});

describe("charge inside a tube", () => {
  it("sends every line from the charge to the wall, meeting it head-on", () => {
    for (let i = 0; i < 14; i++) {
      const p = insideLinePoint(0.6, i, 14, 1);
      expect(Math.hypot(p.x, p.y)).toBeCloseTo(1, 12);
      const q = insideLinePoint(0.6, i, 14, 0.9999);
      const along = ((p.x - q.x) * p.x + (p.y - q.y) * p.y) / Math.hypot(p.x - q.x, p.y - q.y);
      expect(along).toBeCloseTo(1, 4);
    }
    expect(insideLinePoint(0.6, 3, 14, 0)).toEqual({ x: 0.6, y: 0 });
  });

  it("crowds the lines on the nearer wall", () => {
    const right = Array.from({ length: 100 }, (_, i) => insideLinePoint(0.6, i, 100, 1)).filter((p) => p.x > 0);
    expect(right.length).toBeGreaterThan(70);
  });

  it("shows the charge outside unless the tube is earthed", () => {
    expect(chargeInsideTube(false)).toEqual({ inner: -1, outer: 1, outsideField: 1 });
    expect(chargeInsideTube(true)).toEqual({ inner: -1, outer: 0, outsideField: 0 });
  });
});

describe("inducedCharge", () => {
  const n = 120;
  const circle = Array.from({ length: n }, (_, i) => {
    const a = (2 * Math.PI * i) / n;
    return { x: Math.cos(a), y: Math.sin(a) };
  });

  it("matches the image solution for a round bar", () => {
    const d = 2;
    const { density, middle } = inducedCharge(circle, { x: d, y: 0 });
    for (const i of [0, 20, 59, 90]) {
      const angle = Math.atan2(middle[i].y, middle[i].x);
      const exact = (1 - (d * d - 1) / (d * d + 1 - 2 * d * Math.cos(angle))) / (2 * Math.PI);
      expect(density[i]).toBeCloseTo(exact, 2);
    }
  });

  it("keeps the bar neutral, negative near the charge and positive far from it", () => {
    const { density, length } = inducedCharge(circle, { x: 1.8, y: 0 });
    expect(density.reduce((s, d, i) => s + d * length[i], 0)).toBeCloseTo(0, 10);
    expect(density[0]).toBeLessThan(0);
    expect(density[n / 2]).toBeGreaterThan(0);
  });
});

describe("sheetLoss", () => {
  it("gives the values in Otoshi's table for waves at normal incidence", () => {
    // [hole / wavelength, open share, thickness / hole, loss in dB]
    for (const [d, open, t, loss] of [
      [0.04, 0.1, 0.345, 50.3],
      [0.07, 0.226, 0.197, 33.8],
      [0.1, 0.1, 0.138, 35.8],
    ]) {
      expect(Math.abs(sheetLoss(1, { hole: d, thickness: t * d, open })! - loss)).toBeLessThan(0.4);
    }
  });

  it("lets about 1 part in 44,000 out of an oven door, and half the light", () => {
    const door = { hole: 1.5, thickness: 0.5, open: 0.5 };
    expect(sheetLoss(122.4, door)).toBeCloseTo(46.4, 1);
    expect(sheetLoss(0.00055, door)).toBeCloseTo(3.01, 2);
  });

  it("gives no answer when the wave and the hole are alike in size", () => {
    expect(sheetLoss(10, { hole: 10, thickness: 0.5, open: 0.5 })).toBeNull();
  });

  it("loses 20 dB less for a wave ten times shorter", () => {
    const s = { hole: 1, thickness: 0.5, open: 0.5 };
    expect(sheetLoss(1000, s)! - sheetLoss(100, s)!).toBeCloseTo(20, 2);
  });
});

describe("holeSpacing", () => {
  it("leaves the stated share open in a triangular pattern", () => {
    const a = holeSpacing(2, 0.5);
    expect((Math.PI * 4) / 4 / (a * a * (Math.sqrt(3) / 2))).toBeCloseTo(0.5, 12);
  });
});
