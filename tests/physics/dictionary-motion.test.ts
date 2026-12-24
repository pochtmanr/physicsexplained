import { describe, expect, it } from "vitest";
import {
  CURVES,
  LAP_M,
  TRACK_RADIUS_M,
  dropOn,
  lapAverageVelocity,
  lapDisplacement,
  meetingTime,
  observerVelocity,
  speedAfterDistance,
  stopping,
  trackPoint,
  velocityFrom,
  type CurveId,
} from "@/lib/physics/dictionary-motion";
import { fallTime } from "@/lib/physics/free-fall-drag";

describe("a lap of the track", () => {
  it("ends where it began, so the average velocity is zero", () => {
    expect(lapDisplacement(LAP_M)).toBeCloseTo(0, 9);
    expect(lapAverageVelocity(5, 80)).toBeCloseTo(0, 9);
  });
  it("is a diameter away at half a lap: 127.3 m, 3.18 m/s at 5 m/s", () => {
    expect(lapDisplacement(200)).toBeCloseTo(2 * TRACK_RADIUS_M, 9);
    expect(lapDisplacement(200)).toBeCloseTo(127.3, 1);
    expect(lapAverageVelocity(5, 40)).toBeCloseTo(3.18, 2);
  });
  it("starts at the running speed and matches the points on the track", () => {
    expect(lapAverageVelocity(5, 0)).toBe(5);
    expect(lapAverageVelocity(5, 1e-3)).toBeCloseTo(5, 6);
    const p = trackPoint(130);
    const q = trackPoint(0);
    expect(Math.hypot(p.x - q.x, p.y - q.y)).toBeCloseTo(lapDisplacement(130), 9);
  });
});

describe("two cars", () => {
  it("differ by the same velocity for every observer", () => {
    for (const frame of ["road", "a", "b"] as const) {
      const u = observerVelocity(frame, 30, 20);
      expect(velocityFrom(30, u) - velocityFrom(20, u)).toBe(10);
    }
  });
  it("meet when the gap is closed, or never", () => {
    expect(meetingTime(30, 20, 100)).toBe(10);
    expect(meetingTime(30, -20, 100)).toBe(2);
    expect(meetingTime(20, 20, 100)).toBeNull();
  });
});

describe("derivatives", () => {
  it("match the difference quotient", () => {
    const h = 1e-6;
    for (const id of Object.keys(CURVES) as CurveId[]) {
      const { f, slope } = CURVES[id];
      for (const x of [-2.3, -0.7, 0.4, 1.9]) {
        expect((f(x + h) - f(x - h)) / (2 * h)).toBeCloseTo(slope(x)!, 5);
      }
    }
  });
  it("do not exist at the corner", () => {
    expect(CURVES.corner.slope(0)).toBeNull();
  });
});

describe("drops", () => {
  it("take 2.02 s from 20 m on the Earth and 4.97 s on the Moon", () => {
    expect(dropOn("earth", 20).time).toBeCloseTo(2.02, 2);
    expect(dropOn("earth", 20).time).toBeCloseTo(fallTime(20, Infinity), 9);
    expect(dropOn("moon", 20).time).toBeCloseTo(4.97, 2);
    expect(dropOn("earth", 20).speed).toBeCloseTo(19.8, 1);
  });
});

describe("braking", () => {
  it("stops from 30 m/s at 6 m/s² in 5 s and 75 m", () => {
    expect(stopping(30, 6)).toEqual({ time: 5, distance: 75 });
  });
  it("still has half the speed after three quarters of the distance", () => {
    expect(speedAfterDistance(30, 6, 0.75 * 75)).toBeCloseTo(15, 9);
    expect(speedAfterDistance(30, 6, 80)).toBe(0);
  });
});
