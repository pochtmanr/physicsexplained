import { describe, expect, it } from "vitest";
import {
  CHANDLER_PERIOD,
  CHANDLER_RADIUS,
  RIGID_PERIOD,
  RUN_DAYS,
  YEARLY_RADIUS,
  YEAR_DAYS,
  latitudeChange,
  poleAt,
  poleOffset,
} from "@/lib/physics/polar-motion";

describe("polar motion", () => {
  it("brings the pole back after one period, 305 or 433 days", () => {
    for (const [mode, period] of [["rigid", RIGID_PERIOD], ["real", CHANDLER_PERIOD]] as const) {
      expect(poleAt(mode, period).toward).toBeCloseTo(poleAt(mode, 0).toward, 9);
      expect(poleAt(mode, period).east).toBeCloseTo(0, 9);
      expect(poleAt(mode, period / 2).toward).toBeCloseTo(-CHANDLER_RADIUS, 9);
    }
  });

  it("goes eastward, the way the Earth turns", () => {
    expect(poleAt("real", CHANDLER_PERIOD / 4).east).toBeCloseTo(CHANDLER_RADIUS, 9);
  });

  it("changes a latitude by a tenth of a second of arc", () => {
    expect(latitudeChange("real", 0)).toBeCloseTo(0.1, 2);
    expect(latitudeChange("real", CHANDLER_PERIOD / 2)).toBeCloseTo(-0.1, 2);
  });

  it("beats with the yearly wobble once in 6.4 years, the length of the run", () => {
    const beat = 1 / (1 / YEAR_DAYS - 1 / CHANDLER_PERIOD);
    expect(beat / YEAR_DAYS).toBeCloseTo(6.4, 1);
    expect(Math.abs(RUN_DAYS - beat)).toBeLessThan(10);
    expect(poleOffset("yearly", 0)).toBeCloseTo(CHANDLER_RADIUS + YEARLY_RADIUS, 9);
    expect(poleOffset("yearly", beat / 2)).toBeCloseTo(CHANDLER_RADIUS - YEARLY_RADIUS, 6);
  });
});
