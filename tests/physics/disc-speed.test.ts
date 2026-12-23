import { describe, expect, it } from "vitest";
import {
  CD_SPEED,
  DISCS,
  RECORD_OMEGA,
  discOmega,
  discSpeed,
  radPerSecondToRpm,
  rpmToRadPerSecond,
} from "@/lib/physics/disc-speed";

describe("turns per minute and radians per second", () => {
  it("convert both ways", () => {
    expect(rpmToRadPerSecond(60)).toBeCloseTo(2 * Math.PI, 12);
    expect(radPerSecondToRpm(rpmToRadPerSecond(342))).toBeCloseTo(342, 9);
  });
  it("give the values in the dictionary table", () => {
    expect(rpmToRadPerSecond(7.56)).toBeCloseTo(0.792, 3);
    expect(rpmToRadPerSecond(342)).toBeCloseTo(35.8, 1);
    expect(rpmToRadPerSecond(7200)).toBeCloseTo(754, 0);
    expect(rpmToRadPerSecond(150_000)).toBeCloseTo(15_708, 0);
    expect(rpmToRadPerSecond(400_000)).toBeCloseTo(41_888, 0);
    expect(2 * Math.PI * 716).toBeCloseTo(4499, 0);
  });
});

describe("record and CD", () => {
  it("the record keeps ω, so v grows with r", () => {
    const { inner, outer } = DISCS.record;
    expect(discOmega("record", inner)).toBe(discOmega("record", outer));
    expect(RECORD_OMEGA).toBeCloseTo(3.49, 2);
    expect(discSpeed("record", outer)).toBeCloseTo(0.51, 2);
    expect(discSpeed("record", inner)).toBeCloseTo(0.21, 2);
  });
  it("the CD keeps v, so ω falls with r, from about 500 to 210 rpm", () => {
    const { inner, outer } = DISCS.cd;
    expect(discSpeed("cd", inner)).toBe(CD_SPEED);
    expect(discSpeed("cd", outer)).toBe(CD_SPEED);
    expect(radPerSecondToRpm(discOmega("cd", inner))).toBeCloseTo(497, 0);
    expect(radPerSecondToRpm(discOmega("cd", outer))).toBeCloseTo(214, 0);
  });
  it("v = ω r on both", () => {
    for (const kind of ["record", "cd"] as const) {
      for (const r of [DISCS[kind].inner, DISCS[kind].outer]) {
        expect(discSpeed(kind, r)).toBeCloseTo(discOmega(kind, r) * r, 12);
      }
    }
  });
});
