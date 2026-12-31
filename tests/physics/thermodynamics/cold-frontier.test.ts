import { describe, expect, it } from "vitest";
import {
  COLD_STEPS,
  DEMAG_ENDS,
  LINEWIDTH_SPEED,
  RECOIL_SPEED,
  THROTTLE_GASES,
  beamForces,
  coldestSoFar,
  decadesBetween,
  demagRun,
  dopplerLimit,
  dopplerTemperature,
  simpleDemagTemperature,
  spinLevels,
  throttleState,
} from "@/lib/physics/thermodynamics/cold-frontier";
import { TEMPERATURE_LADDER } from "@/lib/physics/thermodynamics/absolute-zero";
import { effectiveField } from "@/lib/physics/thermodynamics/magnetic-cooling";

describe("landmarks of cold", () => {
  it("run forward in time and end at the record of the absolute-zero article", () => {
    COLD_STEPS.slice(1).forEach((s, i) => expect(s.year).toBeGreaterThan(COLD_STEPS[i]!.year));
    const last = COLD_STEPS.at(-1)!;
    expect(last.kelvin).toBe(TEMPERATURE_LADDER.find((m) => m.key === "spaceStation")!.kelvin);
    expect(Math.min(...COLD_STEPS.map((s) => s.kelvin))).toBe(last.kelvin);
    expect(decadesBetween(300, last.kelvin)).toBeCloseTo(13.49, 2);
  });
  it("keep the dilution refrigerator of 1965 out of the line of coldest solids", () => {
    const keys = coldestSoFar("matter").map((s) => s.key);
    expect(keys).toEqual(["oxygen", "hydrogen", "helium", "pumped", "salt", "dilution", "platinum"]);
    expect(coldestSoFar("spins").map((s) => s.key)).toEqual(["copper", "rhodium"]);
  });
});

describe("throttling", () => {
  it("cools nitrogen and warms hydrogen and helium at 300 K", () => {
    const [n2, h2, he] = THROTTLE_GASES.map((g) => throttleState(g, 300));
    expect(n2!.changePerBar).toBeCloseTo(-0.2445, 3);
    expect(h2!.changePerBar).toBeCloseTo(0.0233, 3);
    expect(he!.changePerBar).toBeCloseTo(0.101, 3);
    expect([n2, h2, he].map((s) => Math.round(s!.vdwInversion))).toEqual([852, 224, 35]);
  });
  it("lets the measurement decide where the two disagree", () => {
    expect(throttleState("N₂", 700)).toMatchObject({ modelCools: true, cools: false });
    expect(throttleState("He", 39)).toMatchObject({ modelCools: false, cools: true });
  });
});

describe("Doppler cooling of rubidium", () => {
  it("has Steck's recoil speed and Doppler temperature", () => {
    expect(RECOIL_SPEED).toBeCloseTo(5.8845e-3, 6);
    expect(dopplerTemperature(-0.5)! * 1e6).toBeCloseTo(145.57, 1);
    expect(dopplerLimit(9.795e6) * 1e6).toBeCloseTo(235, 0);
    expect(dopplerTemperature(-1)!).toBeGreaterThan(dopplerTemperature(-0.5)!);
    expect(dopplerTemperature(0)).toBeNull();
  });
  it("opposes the motion below the line, drives it above, and is odd in the velocity", () => {
    for (const v of [0.5, 3, 12]) {
      expect(beamForces(v, -1).acceleration).toBeLessThan(0);
      expect(beamForces(-v, -1).acceleration).toBeCloseTo(-beamForces(v, -1).acceleration, 6);
      expect(beamForces(v, 1).acceleration).toBeCloseTo(-beamForces(v, -1).acceleration, 6);
      expect(beamForces(v, 0).acceleration).toBeCloseTo(0, 9);
    }
    expect(beamForces(0, -1).acceleration).toBe(0);
    // Resonance with one beam: the Doppler shift equals the detuning.
    const peak = beamForces(LINEWIDTH_SPEED, -1).against;
    expect(peak).toBeCloseTo(beamForces(0, 0).against, 3);
  });
});

describe("the run of magnetic cooling", () => {
  it("removes entropy on the bath and keeps it once isolated", () => {
    const aligned = demagRun(DEMAG_ENDS.isolate - 0.5, 2, 0);
    expect(aligned.temperature).toBe(1.3);
    expect(demagRun(0, 2, 0).entropy).toBeGreaterThan(aligned.entropy);
    for (const time of [5, 6, 7, 8]) expect(demagRun(time, 2, 0).entropy).toBeCloseTo(aligned.entropy, 9);
    expect(demagRun(8, 2, 0).temperature * 1000).toBeCloseTo(26.64, 2);
    expect(demagRun(8, 4, 0).temperature * 1000).toBeCloseTo(13.32, 2);
    expect(demagRun(8, 2, 0.5).temperature * 1000).toBeCloseTo(326, 0);
    expect(simpleDemagTemperature(2, 0.5)).toBeCloseTo(0.325, 6);
    expect(simpleDemagTemperature(2, 0)).toBe(0);
  });
  it("shows the same spins from the opening of the link to the end", () => {
    const at = (time: number) => {
      const s = demagRun(time, 2, 0);
      return spinLevels(effectiveField(s.field) / s.temperature, 24);
    };
    expect(at(8)).toEqual(at(3.5));
    expect(new Set(at(0))).toEqual(new Set([1.5, 0.5, -0.5, -1.5]));
  });
});
