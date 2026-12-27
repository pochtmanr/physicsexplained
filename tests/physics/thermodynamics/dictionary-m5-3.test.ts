import { describe, expect, it } from "vitest";
import { ATOMIC_MASS_UNIT } from "@/lib/physics/constants";
import { vMean, vMostProbable, vRms } from "@/lib/physics/thermodynamics/maxwell-boltzmann";
import {
  CENSUS, CO_B0, CO_THETA, MASS, SYSTEMS, average, bondLength, censusCounts, censusSpeeds, columnPlaces, eightSpeeds, heightFactor,
  onePercentFaster, rmsRecipe, rotorLevels, scaleHeight, speedShare, spreadSpeeds, stateShares,
} from "@/lib/physics/thermodynamics/dictionary-m5-3";

const N2 = MASS["N₂"];

describe("shares of a gas", () => {
  it("has 43 % below the peak, 53 % below the mean, 61 % below the rms speed", () => {
    expect(speedShare(0, vMostProbable(300, N2), 300, N2)).toBeCloseTo(0.4276, 3);
    expect(speedShare(0, vMean(300, N2), 300, N2)).toBeCloseTo(0.5331, 3);
    expect(speedShare(0, vRms(300, N2), 300, N2)).toBeCloseTo(0.6084, 3);
    expect(speedShare(0, 3000, 300, N2)).toBeCloseTo(1, 6);
  });
});

describe("square, average, root", () => {
  it("puts the rms above the mean, by more when the speeds are spread more", () => {
    const eight = eightSpeeds();
    const gaps = [0, 0.5, 1, 1.5].map((s) => {
      const r = rmsRecipe(spreadSpeeds(eight, s));
      expect(r.mean).toBeCloseTo(average(eight), 6);
      return r.rms - r.mean;
    });
    expect(gaps[0]).toBeCloseTo(0, 9);
    expect(gaps[1]).toBeLessThan(gaps[2]);
    expect(gaps[2]).toBeLessThan(gaps[3]);
    expect(Math.min(...spreadSpeeds(eight, 1.5))).toBeGreaterThan(0);
  });
});

describe("the peak", () => {
  it("is where gains and losses of 1 % cancel", () => {
    const vp = vMostProbable(300, N2);
    expect(onePercentFaster(vp, 300, N2).ways).toBeCloseTo(0.0201, 4);
    expect(Math.abs(onePercentFaster(vp, 300, N2).both)).toBeLessThan(3e-4);
    expect(onePercentFaster(vp / 2, 300, N2).both).toBeGreaterThan(0.01);
    expect(onePercentFaster(vp * 2, 300, N2).both).toBeLessThan(-0.05);
  });
});

describe("a census", () => {
  it("follows the law within the scatter of the count", () => {
    const speeds = censusSpeeds(100000);
    const counts = censusCounts(speeds, 100);
    counts.forEach((c, i) => {
      const p = speedShare(i * 100, (i + 1) * 100, CENSUS.T, N2);
      expect(Math.abs(c - 1e5 * p)).toBeLessThan(4 * Math.sqrt(1e5 * p) + 1);
    });
    expect(Math.sqrt(average(Array.from(speeds, (v) => v * v)))).toBeCloseTo(vRms(300, N2), -1);
  });
  it("keeps the first molecules when more are counted", () => {
    expect(censusSpeeds(1000).slice(0, 100)).toEqual(censusSpeeds(100));
  });
});

describe("a column of gas", () => {
  it("thins nitrogen to 0.38 at the height of Everest", () => {
    expect(scaleHeight(300, N2) / 1000).toBeCloseTo(9.08, 2);
    expect(heightFactor(8848, 300, N2)).toBeCloseTo(0.377, 3);
    expect(columnPlaces().filter((p) => p.h < 1000).length).toBeGreaterThan(45);
  });
});

describe("shares of states", () => {
  it("add up to 1 and do not notice a shift of all energies", () => {
    for (const e of Object.values(SYSTEMS)) {
      const [a, b] = [stateShares(e, 0.8), stateShares(e.map((x) => x + 2), 0.8)];
      expect(a.shares.reduce((s, p) => s + p, 0)).toBeCloseTo(1, 12);
      a.shares.forEach((p, i) => expect(b.shares[i]).toBeCloseTo(p, 12));
      expect(b.Z).toBeLessThan(a.Z);
    }
    expect(stateShares(SYSTEMS.two, 1).shares[1]).toBeCloseTo(0.2689, 4);
  });
  it("fills five upper states together more than the lowest, each less", () => {
    const { shares } = stateShares(SYSTEMS.crowd, 1);
    expect(shares[1]).toBeLessThan(shares[0]);
    expect(5 * shares[1]).toBeCloseTo(0.648, 3);
  });
});

describe("the rotation of CO", () => {
  it("has the known bond length and a first step of 5.5 K", () => {
    const mu = ((12 * 15.9949) / 27.9949) * ATOMIC_MASS_UNIT;
    expect(bondLength(CO_B0, mu) * 1e10).toBeCloseTo(1.131, 2);
    expect(2 * CO_THETA).toBeCloseTo(5.53, 2);
  });
  it("is fullest at J = 7 at 300 K", () => {
    const r = rotorLevels(300);
    expect(r.top).toBe(7);
    expect(r.shares[0]).toBeCloseTo(0.0092, 4);
    expect(r.shares[7]).toBeCloseTo(0.082, 3);
    expect(r.Z).toBeCloseTo(108.8, 1);
    expect([10, 100, 1000].map((T) => rotorLevels(T).top)).toEqual([1, 4, 13]);
  });
});
