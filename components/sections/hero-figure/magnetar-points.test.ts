import { describe, expect, it } from "vitest";
import {
  FIT_BOX,
  GROUP_FIELD,
  GROUP_STAR,
  STILL_TIME,
  VIEW,
  createDot,
  createFrame,
  createPosedPoint,
  dotOf,
  frameAt,
  magnetarPoints,
  posePoint,
  stillPoints,
} from "./magnetar-points";

describe("magnetar figure", () => {
  it("builds the same points every time, within the dot budget", () => {
    const points = magnetarPoints();
    expect(magnetarPoints()).toBe(points);
    expect(points.length).toBeGreaterThanOrEqual(2500);
    expect(points.length).toBeLessThanOrEqual(5000);
    for (const p of points) {
      for (const value of [p.x, p.y, p.z, p.a, p.b, p.c, p.d, p.e]) {
        expect(Number.isFinite(value)).toBe(true);
      }
    }
  });

  it("keeps the still small enough for the server's HTML", () => {
    const still = stillPoints();
    expect(still.length).toBeGreaterThan(400);
    expect(still.length).toBeLessThanOrEqual(900);
    expect(still.some((p) => p.g === GROUP_STAR)).toBe(true);
    expect(still.some((p) => p.g === GROUP_FIELD)).toBe(true);
  });

  it("poses the same frame for the same time", () => {
    const a = createPosedPoint();
    const b = createPosedPoint();
    const frameA = frameAt(37.25, createFrame());
    const frameB = frameAt(37.25, createFrame());
    for (const p of magnetarPoints()) {
      posePoint(p, frameA, a);
      posePoint(p, frameB, b);
      expect(a).toEqual(b);
    }
  });

  it("never leaves the square both renderers fit, at any moment", () => {
    const points = magnetarPoints();
    const frame = createFrame();
    const posed = createPosedPoint();
    const dot = createDot();
    const half = FIT_BOX / 2;
    let reach = 0;
    let finite = true;
    let inRange = true;
    for (let t = 0; t < 130; t += 0.23) {
      frameAt(t, frame);
      for (const p of points) {
        posePoint(p, frame, posed);
        dotOf(posed, dot);
        if (!(Number.isFinite(dot.cx) && Number.isFinite(dot.cy) && Number.isFinite(dot.r))) finite = false;
        if (!(dot.r > 0 && dot.opacity >= 0 && dot.opacity <= 1)) inRange = false;
        if (posed.light <= 0) continue;
        reach = Math.max(reach, Math.abs(dot.cx - VIEW / 2) + dot.r, Math.abs(dot.cy - VIEW / 2) + dot.r);
      }
    }
    expect(finite).toBe(true);
    expect(inRange).toBe(true);
    expect(reach).toBeLessThanOrEqual(half);
    // The figure should use its box, not sit small in the middle of it.
    expect(reach).toBeGreaterThan(half * 0.85);
  });

  it("hides the far side of the star and what is behind it", () => {
    const frame = frameAt(STILL_TIME, createFrame());
    const posed = createPosedPoint();
    let shown = 0;
    let hidden = 0;
    for (const p of magnetarPoints()) {
      if (p.g !== GROUP_STAR) continue;
      posePoint(p, frame, posed);
      if (posed.light > 0) shown++;
      else hidden++;
    }
    expect(shown).toBeGreaterThan(300);
    expect(hidden).toBeGreaterThan(300);
  });
});
