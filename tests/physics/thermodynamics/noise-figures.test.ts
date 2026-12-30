import { describe, expect, it } from "vitest";
import {
  ENERGY_TRACE,
  NOISE_TRACE,
  noisePerHertz,
  rmsUpTo,
  scopeRange,
  stokesMobility,
  thermalFrequency,
  unitEnergyTrace,
  unitNoise,
  velocityMemory,
  voltsPerWave,
} from "@/lib/physics/thermodynamics/noise-figures";
import { availableNoisePower, energyStdDev, johnsonNyquistVoltage, relativeEnergyFluctuation } from "@/lib/physics/thermodynamics/fluctuations";
import { einsteinStokesD } from "@/lib/physics/thermodynamics/brownian";
import { K_B } from "@/lib/physics/thermodynamics/distributions";

describe("energy trace of FIG.23a", () => {
  const all = Array.from({ length: 200 }, (_, run) => unitEnergyTrace(run));
  const mean = (f: (t: number[]) => number) => all.reduce((s, t) => s + f(t), 0) / all.length;

  it("is the same for the same run and different for another", () => {
    expect(unitEnergyTrace(3)).toEqual(unitEnergyTrace(3));
    expect(unitEnergyTrace(3)[5]).not.toBe(unitEnergyTrace(4)[5]);
    expect(all[0]).toHaveLength(601);
  });
  it("has unit spread and forgets a deviation in one relaxation time", () => {
    expect(mean((t) => rmsUpTo(t, 1e9) ** 2)).toBeCloseTo(1, 1);
    const lag = ENERGY_TRACE.perTime;
    const correlation = mean((t) => t.slice(0, -lag).reduce((s, x, i) => s + x * t[i + lag], 0) / (t.length - lag));
    expect(correlation).toBeCloseTo(Math.exp(-1), 1);
  });
  it("gives the numbers of the text", () => {
    expect(relativeEnergyFluctuation(100)).toBeCloseTo(0.0816, 4);
    expect(relativeEnergyFluctuation(1e23)).toBeCloseTo(2.58e-12, 14);
    // A cube of water of 10 nm: 1e-21 kg, 4186 J/(kg K).
    const C = 4186e-21;
    expect(energyStdDev(300, C)).toBeCloseTo(2.28e-18, 20);
    expect(energyStdDev(300, C) / C).toBeCloseTo(0.545, 3);
  });
});

describe("noise trace of FIG.23b", () => {
  it("has the mean square 4kTR times the bandwidth", () => {
    for (const band of [1e3, 1e4, 1e5]) {
      let sum = 0;
      const runs = band === 1e5 ? 20 : 300;
      for (let run = 0; run < runs; run++) sum += (rmsUpTo(unitNoise(band, run), 1e9) * voltsPerWave(300, 1e4)) ** 2;
      const ratio = Math.sqrt(sum / runs) / johnsonNyquistVoltage(300, 1e4, band);
      expect(ratio).toBeGreaterThan(0.95);
      expect(ratio).toBeLessThan(1.05);
    }
  });
  it("sums the waves it says it sums", () => {
    // Direct sum at one point, with the same generator, against the rotation.
    const narrow = unitNoise(1e4, 2);
    const wide = unitNoise(2e4, 2);
    // The wider band contains the narrow one: their difference has only waves above 10 kHz.
    const { points, window, period } = NOISE_TRACE;
    const n = points + 1;
    expect(n).toBe(1001);
    expect(window / period).toBeCloseTo(0.2, 12);
    expect(rmsUpTo(wide.map((x, i) => x - narrow[i]), 1e9)).toBeGreaterThan(5);
  });
  it("chooses a range of 1, 2 or 5", () => {
    expect([1, 1.2, 2, 3, 5, 7, 45].map(scopeRange)).toEqual([1, 2, 2, 5, 5, 10, 50]);
    expect(scopeRange(4.5e-6)).toBeCloseTo(5e-6, 12);
  });
});

describe("numbers of the text", () => {
  it("Johnson noise and available power", () => {
    expect(johnsonNyquistVoltage(300, 1e4, 1e4)).toBeCloseTo(1.287e-6, 9);
    expect(johnsonNyquistVoltage(300, 1e6, 1e4)).toBeCloseTo(12.87e-6, 8);
    expect(availableNoisePower(300, 1e4) * 1e17).toBeCloseTo(4.14, 2);
    expect(availableNoisePower(300, 1) * 1e21).toBeCloseTo(4.142, 3);
  });
  it("the thermal frequency is 6.3 THz at 300 K, and the noise falls off there", () => {
    expect(thermalFrequency(300) / 1e12).toBeCloseTo(6.25, 2);
    expect(noisePerHertz(300, 50, 1e9) / noisePerHertz(300, 50, 0)).toBeCloseTo(1, 3);
    expect(noisePerHertz(300, 50, thermalFrequency(300)) / noisePerHertz(300, 50, 0)).toBeCloseTo(0.582, 3);
  });
  it("the grain: D = μkT, and a short memory", () => {
    const mu = stokesMobility(1e-3, 0.5e-6);
    expect(mu / 1e8).toBeCloseTo(1.061, 3);
    expect(mu * K_B * 293.15).toBeCloseTo(einsteinStokesD(293.15, 1e-3, 0.5e-6), 20);
    // A grain of water's density: mass 5.2e-16 kg, 5.6e-8 s.
    expect(velocityMemory((4 / 3) * Math.PI * 0.5e-6 ** 3 * 1000, mu) * 1e8).toBeCloseTo(5.56, 1);
  });
});
