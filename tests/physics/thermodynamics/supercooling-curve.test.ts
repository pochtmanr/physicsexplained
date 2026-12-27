import { describe, expect, it } from "vitest";
import { freezeRun, sampleIceFraction, sampleTemperature, SAMPLE_TAU_MIN } from "@/lib/physics/thermodynamics/supercooling-curve";

const onTime = freezeRun({ startC: 20, freezerC: -18, nucleationC: 0 });
const late = freezeRun({ startC: 20, freezerC: -18, nucleationC: -8 });

describe("cooling curve of water in a freezer", () => {
  it("matches the hand calculation without supercooling", () => {
    // 40·ln(38/18) = 29.9 min to 0 °C; plateau 40·334000/(4186·18) = 177.3 min.
    expect(SAMPLE_TAU_MIN).toBe(40);
    expect(onTime.reachesZeroMin).toBeCloseTo(29.89, 2);
    expect(onTime.nucleationMin).toBeCloseTo(onTime.reachesZeroMin, 9);
    expect(onTime.jumpFraction).toBe(0);
    expect(onTime.allIceMin).toBeCloseTo(207.2, 1);
  });

  it("matches the hand calculation with 8 K of supercooling", () => {
    // 40·ln(38/10) = 53.4 min; 10.0 % freezes; plateau 177.3 × 0.8997 = 159.5 min.
    expect(late.nucleationMin).toBeCloseTo(53.4, 1);
    expect(late.jumpFraction).toBeCloseTo(0.1003, 4);
    expect(late.allIceMin).toBeCloseTo(212.9, 1);
    // Supercooled water finishes later: it was colder, so it lost heat more slowly.
    expect(late.allIceMin).toBeGreaterThan(onTime.allIceMin);
  });

  it("follows the three stages", () => {
    expect(sampleTemperature(late, 0)).toBe(20);
    expect(sampleTemperature(late, late.nucleationMin - 1e-6)).toBeCloseTo(-8, 4);
    expect(sampleTemperature(late, late.nucleationMin)).toBe(0);
    expect(sampleTemperature(late, 150)).toBe(0);
    expect(sampleTemperature(late, late.allIceMin + 1)).toBeLessThan(0);
    expect(sampleTemperature(late, 5000)).toBeCloseTo(-18, 6);
    expect(sampleIceFraction(late, 10)).toBe(0);
    expect(sampleIceFraction(late, late.nucleationMin)).toBeCloseTo(0.1003, 4);
    expect(sampleIceFraction(late, late.allIceMin)).toBe(1);
  });

  it("removes the same heat on both paths", () => {
    // Heat leaves at (c/τ)(T − T_f); integrate numerically to the end of freezing.
    const lost = (run: typeof late) => {
      let q = 0;
      const dt = 0.01;
      for (let t = 0; t < run.allIceMin; t += dt) q += (4186 / 40) * (sampleTemperature(run, t + dt / 2) + 18) * dt;
      return q;
    };
    const expected = 4186 * 20 + 334000;
    expect(lost(onTime) / expected).toBeCloseTo(1, 3);
    expect(lost(late) / expected).toBeCloseTo(1, 3);
  });

  it("stays liquid when the freezer is not cold enough to start the ice", () => {
    const never = freezeRun({ startC: 20, freezerC: -18, nucleationC: -20 });
    expect(never.freezes).toBe(false);
    expect(never.allIceMin).toBe(Infinity);
    expect(sampleTemperature(never, 2000)).toBeCloseTo(-18, 6);
    expect(sampleIceFraction(never, 2000)).toBe(0);
  });

  it("rejects impossible inputs", () => {
    expect(() => freezeRun({ startC: -1, freezerC: -18, nucleationC: 0 })).toThrow();
    expect(() => freezeRun({ startC: 20, freezerC: 2, nucleationC: 0 })).toThrow();
  });
});
