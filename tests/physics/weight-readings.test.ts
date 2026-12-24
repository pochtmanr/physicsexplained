import { describe, expect, it } from "vitest";
import {
  gravityAtHeight,
  orbitSpeed,
  rideDuration,
  rideState,
  scaleForce,
  scaleKilograms,
  weightAtHeight,
} from "@/lib/physics/weight-readings";

describe("scale in a lift", () => {
  it("shows 861.5 N for 70 kg at 2.5 m/s² and nothing in free fall", () => {
    expect(scaleForce(70, 0)).toBeCloseTo(686.5, 1);
    expect(scaleForce(70, 2.5)).toBeCloseTo(861.5, 1);
    expect(scaleForce(70, -9.80665)).toBe(0);
    expect(scaleKilograms(scaleForce(70, 2.5))).toBeCloseTo(87.8, 1);
  });
  it("starts and ends every ride at rest", () => {
    for (const kind of ["up", "down", "drop"] as const) {
      const end = rideState(kind, 1.5, rideDuration(kind));
      expect(end.v).toBeCloseTo(0, 6);
      expect(end.a).toBe(0);
    }
  });
  it("climbs 10.8 times the acceleration, and drops 47 m", () => {
    expect(rideState("up", 1, 12).y).toBeCloseTo(10.8, 3);
    expect(rideState("up", 1, 5).v).toBeCloseTo(2, 6);
    expect(rideState("down", 2, 12).y).toBeCloseTo(-21.6, 3);
    expect(rideState("drop", 1, 12).y).toBeCloseTo(-47.07, 1);
  });
});

describe("weight above the Earth", () => {
  it("is 89% at 400 km and a quarter at one radius up", () => {
    expect(weightAtHeight(70, 0)).toBeCloseTo(686.5, 1);
    expect(gravityAtHeight(400e3) / gravityAtHeight(0)).toBeCloseTo(0.885, 3);
    expect(weightAtHeight(70, 6.3710088e6)).toBeCloseTo(686.4655 / 4, 6);
  });
  it("goes with an orbital speed of 7.67 km/s at 400 km", () => {
    expect(orbitSpeed(400e3)).toBeCloseTo(7672.6, 1);
  });
});
