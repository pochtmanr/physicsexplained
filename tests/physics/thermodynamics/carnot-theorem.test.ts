import { describe, expect, it } from "vitest";
import { ENGINE_COMPARISONS, carnotHeats, carnotLimitOf } from "@/lib/physics/thermodynamics/carnot";
import { amountForHeat, carnotLegs, carnotStateAt, coupledEngines } from "@/lib/physics/thermodynamics/carnot-theorem";

const params = {
  nMoles: amountForHeat(1000, 600, 2),
  gamma: 5 / 3,
  tHot: 600,
  tCold: 300,
  vStart: 0.005,
  expansionRatio: 2,
};

describe("the standard cycle", () => {
  it("uses 0.289 mol to take in 1000 J at 600 K while doubling its volume", () => {
    expect(params.nMoles).toBeCloseTo(0.2892, 4);
    expect(carnotHeats(params).work).toBeCloseTo(500, 9);
  });

  it("has legs that add up to the cycle, and adiabats that cancel", () => {
    const legs = carnotLegs(params);
    expect(legs.map((l) => Math.round(l.Q))).toEqual([1000, 0, -500, 0]);
    expect(legs.map((l) => Math.round(l.W))).toEqual([1000, 1082, -500, -1082]);
    expect(legs.reduce((s, l) => s + l.W, 0)).toBeCloseTo(500, 9);
  });

  it("agrees with the numerical area under each leg", () => {
    carnotLegs(params).forEach((leg, i) => {
      let W = 0;
      const N = 2000;
      for (let k = 0; k < N; k++) {
        const a = carnotStateAt(params, i, k / N);
        const b = carnotStateAt(params, i, (k + 1) / N);
        W += ((a.p + b.p) / 2) * (b.v - a.v);
      }
      expect(W).toBeCloseTo(leg.W, 1);
    });
  });

  it("closes: each leg ends where the next begins", () => {
    for (let i = 0; i < 4; i++) {
      const end = carnotStateAt(params, i, 1);
      const next = carnotStateAt(params, (i + 1) % 4, 0);
      expect(end.p / next.p).toBeCloseTo(1, 9);
      expect(end.t).toBeCloseTo(next.t, 9);
    }
  });
});

describe("the coupled engines of the proof", () => {
  it("carries 200 J uphill for a claimed 60 % at 600/300 K", () => {
    const c = coupledEngines(0.6, 1000, 600, 300);
    expect(c.work).toBeCloseTo(600, 9);
    expect(c.claimedCold).toBeCloseTo(400, 9);
    expect(c.reversedHot).toBeCloseTo(1200, 9);
    expect(c.reversedCold).toBeCloseTo(600, 9);
    expect(c.uphill).toBeCloseTo(200, 9);
  });

  it("undoes everything at the Carnot limit, and lets heat run down below it", () => {
    expect(coupledEngines(0.5, 1000, 600, 300).uphill).toBeCloseTo(0, 9);
    expect(coupledEngines(0.4, 1000, 600, 300).uphill).toBeCloseTo(-200, 9);
  });

  it("balances both reservoirs whatever is claimed", () => {
    for (const eta of [0.05, 0.37, 0.5, 0.8, 1]) {
      const c = coupledEngines(eta, 1000, 810, 300);
      expect(c.reversedCold - c.claimedCold).toBeCloseTo(c.uphill, 9);
    }
  });
});

describe("real engines", () => {
  it("have the limits quoted in the essay", () => {
    const limit = Object.fromEntries(ENGINE_COMPARISONS.map((c) => [c.id, (carnotLimitOf(c) * 100).toFixed(1)]));
    expect(limit).toEqual({ ocean: "6.7", petrol: "87.0", coal: "63.0", combined: "82.4", muscle: "4.8" });
  });
});
