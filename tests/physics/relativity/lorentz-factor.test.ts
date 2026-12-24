import { describe, expect, it } from "vitest";
import { SPEED_OF_LIGHT } from "@/lib/physics/constants";
import {
  DAY_S, GAMMA_CASES, betaFrom, betaGap, gammaBeta, gammaExcess, gammaExcessLowSpeed, gammaFrom, lightClockAt, movingClockLoss, movingClockReading,
} from "@/lib/physics/relativity/lorentz-factor";
import { gamma } from "@/lib/physics/relativity/types";

const p = Object.fromEntries(GAMMA_CASES.map((c) => [c.id, c.p]));
const near = (value: number, expected: number, rel = 0.01) => expect(Math.abs(value / expected - 1)).toBeLessThan(rel);

describe("the Lorentz factor from p = γβ", () => {
  it("agrees with 1/√(1 − β²) in the middle of the range", () => {
    for (const beta of [0.1, 0.6, 0.8, 0.99]) {
      const q = gammaBeta(beta * SPEED_OF_LIGHT);
      expect(gammaFrom(q)).toBeCloseTo(gamma(beta), 10);
      expect(betaFrom(q)).toBeCloseTo(beta, 12);
      expect(gammaExcess(q)).toBeCloseTo(gamma(beta) - 1, 10);
      expect(betaGap(q)).toBeCloseTo(1 - beta, 12);
    }
  });
  it("becomes β²/2 at low speed and keeps its digits", () => {
    near(gammaExcess(p.airliner), gammaExcessLowSpeed(betaFrom(p.airliner)), 1e-9);
    near(gammaExcess(p.airliner), 3.5e-13);
  });
});

describe("the real cases", () => {
  it("run from slow to fast", () => {
    for (let i = 1; i < GAMMA_CASES.length; i++) expect(GAMMA_CASES[i].p).toBeGreaterThan(GAMMA_CASES[i - 1].p);
  });
  it("give the published or hand-computed values", () => {
    near(movingClockLoss(DAY_S, p.airliner), 30.2e-9);
    near(movingClockLoss(DAY_S, p.gps), 7.214e-6, 1e-3);
    near(movingClockLoss(DAY_S, p.iss), 28.2e-6);
    near(movingClockLoss(DAY_S, p.earth), 427e-6);
    near(movingClockLoss(DAY_S, p.parker), 17.8e-3);
    near(betaFrom(p.electron), 0.3284, 1e-3);
    near(gammaFrom(p.muon), 29.3, 1e-9);
    near(gammaFrom(p.proton), 7247, 1e-3);
    near(betaGap(p.proton) * SPEED_OF_LIGHT, 2.85);
    near(movingClockReading(DAY_S, p.proton), 11.9);
  });
});

describe("the light clock", () => {
  it("ticks once per unit of time at rest and once per γ when it moves", () => {
    expect(lightClockAt(0.5, 0)).toEqual({ x: 0, y: 1, reading: 0.5 });
    expect(lightClockAt(gamma(0.8), 0.8).reading).toBeCloseTo(1, 12);
  });
  it("moves its light at c in the frame where the clock moves", () => {
    for (const beta of [0, 0.3, 0.6, 0.9]) {
      const a = lightClockAt(0.1, beta);
      const b = lightClockAt(0.1001, beta);
      // One unit of time is 2L/c, so light covers 2 L in it.
      expect(Math.hypot(b.x - a.x, b.y - a.y) / 0.0001).toBeCloseTo(2, 6);
    }
  });
});
