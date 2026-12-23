import { describe, expect, it } from "vitest";
import {
  ANOMALY_DATA,
  MUON_RING,
  RING_GAMMA,
  anomalyValue,
  compare,
  extraTurnsPerLap,
  fastPositronRate,
  lapTime,
  magicGamma,
  schwingerTerm,
} from "@/lib/physics/magnetic-anomaly";

describe("the anomaly", () => {
  it("starts with Schwinger's term", () => {
    expect(schwingerTerm()).toBeCloseTo(0.0011614, 7);
  });
});

describe("the muon ring", () => {
  it("runs at the magic γ of 29.3", () => {
    expect(RING_GAMMA).toBeCloseTo(29.3, 1);
    expect(magicGamma(MUON_RING.anomaly)).toBe(RING_GAMMA);
  });

  it("takes 149 ns a lap, and the spin gains a turn in about 29 laps", () => {
    expect(lapTime(MUON_RING.radius, RING_GAMMA) * 1e9).toBeCloseTo(149.1, 0);
    const laps = 1 / extraTurnsPerLap(MUON_RING.anomaly, RING_GAMMA);
    expect(laps).toBeCloseTo(29.3, 1);
    // The period of the wiggle, 4.37 µs, is also 2π m/(e a B) at 1.45 T.
    const period = (2 * Math.PI * 1.883531627e-28) / (1.602176634e-19 * MUON_RING.anomaly * 1.4513);
    expect(laps * lapTime(MUON_RING.radius, RING_GAMMA) * 1e6).toBeCloseTo(period * 1e6, 1);
  });

  it("counts most positrons when the spin points along the motion", () => {
    expect(fastPositronRate(0)).toBeGreaterThan(fastPositronRate(Math.PI / 2));
    expect(fastPositronRate(Math.PI)).toBeCloseTo(0.6, 12);
    expect(extraTurnsPerLap(0, RING_GAMMA)).toBe(0);
  });
});

describe("measured against predicted", () => {
  it("gives the published gaps", () => {
    const world = anomalyValue("muon", "world");
    const now = compare(world, anomalyValue("muon", "theory2025"));
    // White paper 2025: 38(63) × 10⁻¹¹.
    expect(Math.round(now.error)).toBe(64);
    expect(now.difference).toBeCloseTo(38.5, 6);
    expect(now.sigma).toBeCloseTo(0.6, 1);
    expect(compare(world, anomalyValue("muon", "theory2020")).sigma).toBeCloseTo(5.8, 1);

    const electron = anomalyValue("electron", "nw2023");
    expect(compare(electron, anomalyValue("electron", "caesium")).sigma).toBeCloseTo(3.8, 1);
    expect(compare(electron, anomalyValue("electron", "rubidium")).sigma.toFixed(1)).toBe("2.2");
  });

  it("names a reference that exists", () => {
    for (const particle of ["muon", "electron"] as const) {
      expect(anomalyValue(particle, ANOMALY_DATA[particle].reference).kind).toBe("average");
    }
  });
});
