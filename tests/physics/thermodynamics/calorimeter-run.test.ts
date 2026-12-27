import { describe, expect, it } from "vitest";
import {
  RUN_DROP_TIME,
  RUN_DURATION,
  RUN_SAMPLE_SPECIFIC_HEAT,
  RUN_SAMPLE_TEMPERATURE,
  calorimeterRun,
} from "@/lib/physics/thermodynamics/calorimeter-run";

describe("a calorimetry run with a heat leak", () => {
  it("reaches the heat balance when the cup is perfect", () => {
    const run = calorimeterRun({ mixingTime: 25, leakPercentPerMinute: 0 });
    // (150·0.385·100 + 200·4.186·20) / (150·0.385 + 200·4.186) = 25.16 °C
    expect(run.ideal).toBeCloseTo(25.16, 2);
    expect(run.at(RUN_DURATION).water).toBeCloseTo(run.ideal, 6);
    expect(run.at(RUN_DURATION).sample).toBeCloseTo(run.ideal, 6);
    expect(run.drift).toBeCloseTo(0, 6);
    expect(run.corrected).toBeCloseTo(run.ideal, 3);
    expect(run.specificHeatCorrected).toBeCloseTo(RUN_SAMPLE_SPECIFIC_HEAT, 3);
  });

  it("holds the starting temperatures until the drop", () => {
    const run = calorimeterRun({ mixingTime: 25, leakPercentPerMinute: 3 });
    expect(run.at(0)).toEqual({ sample: RUN_SAMPLE_TEMPERATURE, water: 20 });
    expect(run.at(RUN_DROP_TIME)).toEqual({ sample: RUN_SAMPLE_TEMPERATURE, water: 20 });
  });

  it("closes the gap between sample and water with the mixing time", () => {
    const run = calorimeterRun({ mixingTime: 25, leakPercentPerMinute: 0 });
    const { sample, water } = run.at(RUN_DROP_TIME + 25);
    expect((sample - water) / 80).toBeCloseTo(Math.exp(-1), 9);
  });

  it("conserves energy when nothing leaks", () => {
    const run = calorimeterRun({ mixingTime: 40, leakPercentPerMinute: 0 });
    for (const time of [70, 100, 200, 400]) {
      const { sample, water } = run.at(time);
      const lost = 150 * 0.385 * (100 - sample);
      const gained = 200 * 4.186 * (water - 20);
      expect(gained).toBeCloseTo(lost, 6);
    }
  });

  it("obeys both equations with a leak (checked by a finite difference)", () => {
    const settings = { mixingTime: 30, leakPercentPerMinute: 5 };
    const run = calorimeterRun(settings);
    const cs = 150 * 0.385;
    const cw = 200 * 4.186;
    const g = (cs * cw) / (cs + cw) / settings.mixingTime;
    const leak = (cw * settings.leakPercentPerMinute) / 100 / 60;
    for (const time of [80, 150, 300]) {
      const h = 1e-3;
      const before = run.at(time - h);
      const after = run.at(time + h);
      const now = run.at(time);
      expect((cs * (after.sample - before.sample)) / (2 * h)).toBeCloseTo(-g * (now.sample - now.water), 4);
      expect((cw * (after.water - before.water)) / (2 * h)).toBeCloseTo(
        g * (now.sample - now.water) - leak * (now.water - 20),
        4,
      );
    }
  });

  it("peaks below the heat balance when the cup leaks, and the peak gives too small a specific heat", () => {
    const run = calorimeterRun({ mixingTime: 25, leakPercentPerMinute: 3 });
    expect(run.peak.temperature).toBeLessThan(run.ideal);
    expect(run.peak.time).toBeGreaterThan(RUN_DROP_TIME);
    expect(run.peak.time).toBeLessThan(RUN_DURATION);
    expect(run.drift).toBeLessThan(0);
    expect(run.specificHeatFromPeak).toBeLessThan(RUN_SAMPLE_SPECIFIC_HEAT);
  });

  it("is brought much closer by the correction", () => {
    for (const settings of [
      { mixingTime: 25, leakPercentPerMinute: 3 },
      { mixingTime: 10, leakPercentPerMinute: 5 },
      { mixingTime: 40, leakPercentPerMinute: 2 },
    ]) {
      const run = calorimeterRun(settings);
      const raw = Math.abs(run.specificHeatFromPeak - RUN_SAMPLE_SPECIFIC_HEAT);
      const fixed = Math.abs(run.specificHeatCorrected - RUN_SAMPLE_SPECIFIC_HEAT);
      expect(fixed).toBeLessThan(raw / 2);
      // The correction curve passes through both late readings.
      expect(run.correctionAt(360)).toBeCloseTo(run.at(360).water, 9);
      expect(run.correctionAt(600)).toBeCloseTo(run.at(600).water, 9);
    }
    // Hand check: 3 % per minute, mixing in 25 s. The peak reads 24.89 °C, the corrected value 25.22 °C,
    // so the specific heat comes out 0.364 uncorrected and 0.390 corrected, against 0.385.
    const run = calorimeterRun({ mixingTime: 25, leakPercentPerMinute: 3 });
    expect(run.peak.temperature).toBeCloseTo(24.89, 2);
    expect(run.corrected).toBeCloseTo(25.22, 2);
    expect(run.specificHeatFromPeak).toBeCloseTo(0.364, 3);
    expect(run.specificHeatCorrected).toBeCloseTo(0.39, 3);
  });

  it("rejects settings without meaning", () => {
    expect(() => calorimeterRun({ mixingTime: 0, leakPercentPerMinute: 1 })).toThrow(RangeError);
    expect(() => calorimeterRun({ mixingTime: 20, leakPercentPerMinute: -1 })).toThrow(RangeError);
  });
});
