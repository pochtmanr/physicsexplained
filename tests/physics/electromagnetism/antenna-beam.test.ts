import { describe, expect, it } from "vitest";
import {
  DISHES,
  beamGain,
  beamSharpness,
  dishBeamwidth,
  dishEffectiveArea,
  dishGain,
  fromDecibels,
  halfPowerWidth,
  peakGain,
  toDecibels,
} from "@/lib/physics/electromagnetism/antenna-beam";

const degrees = (r: number) => (r * 180) / Math.PI;

describe("a beam of given gain", () => {
  it("only moves power around: the average over the sphere stays 1", () => {
    for (const db of [0, 3, 10, 20]) {
      const kappa = beamSharpness(fromDecibels(db));
      let sum = 0;
      const n = 20000;
      for (let i = 0; i < n; i++) {
        const angle = ((i + 0.5) / n) * Math.PI;
        sum += (beamGain(angle, kappa) * Math.sin(angle) * Math.PI) / n / 2;
      }
      expect(sum).toBeCloseTo(1, 4);
    }
  });

  it("has the peak it was asked for, and is isotropic at 0 dBi", () => {
    for (const db of [1, 6, 15, 20]) {
      expect(toDecibels(peakGain(beamSharpness(fromDecibels(db))))).toBeCloseTo(db, 8);
    }
    expect(beamGain(2, beamSharpness(1))).toBeCloseTo(1, 6);
  });

  it("falls to half at half the beamwidth", () => {
    const kappa = beamSharpness(100);
    const width = halfPowerWidth(kappa)!;
    expect(beamGain(width / 2, kappa)).toBeCloseTo(50, 8);
    expect(degrees(width)).toBeCloseTo(19.1, 1);
    expect(halfPowerWidth(beamSharpness(1.2))).toBeNull();
    expect(halfPowerWidth(0)).toBeNull();
  });
});

describe("a dish", () => {
  it("matches the measured gains of Voyager and of a 70 m antenna", () => {
    const [home, voyager, deepSpace] = DISHES.map((d) => toDecibels(dishGain(d.diameter, d.frequency, d.efficiency)));
    expect(home).toBeCloseTo(35.7, 1);
    expect(voyager).toBeCloseTo(48.2, 1);
    expect(deepSpace).toBeCloseTo(74.2, 1);
  });

  it("gains 6 dB from twice the diameter or twice the frequency", () => {
    const base = toDecibels(dishGain(3, 5e9, 0.6));
    expect(toDecibels(dishGain(6, 5e9, 0.6)) - base).toBeCloseTo(6.02, 2);
    expect(toDecibels(dishGain(3, 10e9, 0.6)) - base).toBeCloseTo(6.02, 2);
  });

  it("narrows its beam and keeps its area as the frequency rises", () => {
    expect(dishBeamwidth(2, 4e9)).toBeCloseTo(2.6, 1);
    expect(dishBeamwidth(2, 8e9)).toBeCloseTo(1.3, 1);
    expect(dishEffectiveArea(70, 0.69)).toBeCloseTo(2655, 0);
  });
});
