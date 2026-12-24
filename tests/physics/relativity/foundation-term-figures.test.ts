import { describe, expect, it } from "vitest";
import { SPEED_OF_LIGHT } from "@/lib/physics/constants";
import { lorentzTransform } from "@/lib/physics/relativity/lorentz";
import { gamma } from "@/lib/physics/relativity/types";
import * as f from "@/lib/physics/relativity/foundation-term-figures";

describe("light from a moving source", () => {
  it("lets pucks arrive early and light arrive together", () => {
    const pucks = f.sourceRace(300, 30, 0.5, true);
    expect(pucks.fromRest).toBe(10);
    expect(pucks.fromMoving).toBeCloseTo(6.667, 3);
    const light = f.sourceRace(300, SPEED_OF_LIGHT, 0.5, false);
    expect(light.fromMoving).toBe(light.fromRest);
    expect(light.fromRest * 1e6).toBeCloseTo(1.0007, 4);
  });
  it("folds the orbit of a star once the fold passes 1/2π", () => {
    // 100 km/s, 10 days, 100 light-years, light at c + u
    const fold = f.starFold(1, 1e5 / SPEED_OF_LIGHT, 100, 10);
    expect(fold).toBeCloseTo(1.218, 3);
    expect(f.starFold(0, 3e-4, 100, 10)).toBe(0);
    expect(f.starArrival(0, fold)).toBeCloseTo(-1.218, 3);
    expect(f.starImages(0)).toBe(1);
    expect(f.starImages(0.15)).toBe(1);
    expect(f.starImages(0.2)).toBe(3);
    expect(f.starImages(fold)).toBe(5);
  });
});

describe("a light clock lying down", () => {
  it("ticks with the standing one only when it is shortened", () => {
    for (const beta of [0, 0.3, 0.6, 0.8]) {
      expect(f.lyingClock(beta, true).total).toBeCloseTo(f.standingClockTick(beta), 12);
      expect(f.lyingClock(beta, false).total).toBeCloseTo(2 * gamma(beta) ** 2, 12);
    }
    const at = f.lyingClock(0.6, true);
    expect(at.length).toBeCloseTo(0.8, 12);
    expect(at.out).toBeCloseTo(2, 12);
    expect(at.back).toBeCloseTo(0.5, 12);
  });
});

describe("slow clocks", () => {
  it("keeps its digits at everyday speeds", () => {
    expect(f.gammaExcess(0.6)).toBeCloseTo(0.25, 12);
    expect(f.gammaExcess(1e-7) / 5e-15).toBeCloseTo(1, 9);
    expect(f.gammaExcess(0.338)).toBeCloseTo(0.0625, 3);
    expect(f.clockLag(0.6, 3600)).toBeCloseTo(720, 9);
    // GPS satellite, 3.87 km/s, one day: about 7 µs
    expect(f.clockLag(3874 / SPEED_OF_LIGHT, 86400) * 1e6).toBeCloseTo(7.21, 2);
  });
  it("matches the muons of Mount Washington", () => {
    expect(f.muonDescentTime() * 1e6).toBeCloseTo(6.41, 2);
    expect(f.muonsLeft(0, 1)).toBe(568);
    expect(Math.round(f.muonsLeft(1907, 1))).toBe(31);
    expect(Math.round(f.muonsLeft(1907, 8.4))).toBe(401);
    expect(Math.round(f.muonsLeft(1907, 9.1))).toBe(412);
    // The factor measured was 8.8 ± 0.8
    expect(f.muonsLeft(1907, 9.6)).toBeGreaterThan(412);
    expect(f.muonsLeft(1907, 8)).toBeLessThan(412);
  });
});

describe("two frames", () => {
  it("agrees with the shared Lorentz rule and keeps the interval", () => {
    const e = { t: 1, x: 3 };
    const b = f.boostEvent(e, 0.6);
    expect(b.t).toBeCloseTo(-1, 12);
    expect(b.x).toBeCloseTo(3, 12);
    const si = lorentzTransform(1, 3 * SPEED_OF_LIGHT, 0.6);
    expect(si.t).toBeCloseTo(b.t, 9);
    expect(f.eventInterval(b)).toBeCloseTo(f.eventInterval(e), 12);
    expect(f.eventInterval(f.shiftEvent(e, 0.6))).not.toBeCloseTo(-8, 1);
  });
  it("reverses order only for spacelike pairs", () => {
    expect(f.simultaneousSpeed({ t: 1, x: 3 })).toBeCloseTo(1 / 3, 12);
    expect(f.simultaneousSpeed({ t: 3, x: 1 })).toBeNull();
    expect(f.simultaneousSpeed({ t: 2, x: 2 })).toBeNull();
    for (const beta of [-0.95, 0, 0.95]) expect(f.boostEvent({ t: 3, x: 1 }, beta).t).toBeGreaterThan(0);
    expect(f.separation({ t: 2, x: 2 })).toBe("lightlike");
    expect(f.separation({ t: 1, x: 3 })).toBe("spacelike");
    expect(f.separation({ t: 3, x: 1 })).toBe("timelike");
  });
});
