import { describe, expect, it } from "vitest";
import { K_B, maxwellBoltzmannSpeed } from "@/lib/physics/thermodynamics/distributions";
import { fastFraction, vMean, vRms } from "@/lib/physics/thermodynamics/maxwell-boltzmann";
import { mulberry32 } from "@/lib/physics/thermodynamics/random";
import {
  SILVER_MASS,
  SILVER_MELTING_K,
  STERN,
  beamRms,
  beamSpeedDensity,
  depositDensity,
  depositPeak,
  fractionAboveEnergy,
  sampleBeamSpeed,
  sternPath,
  sternShift,
  sternSpeed,
} from "@/lib/physics/thermodynamics/stern-beam";

const T = SILVER_MELTING_K;
const integrate = (f: (v: number) => number, to: number, n = 20000) => {
  let sum = 0;
  for (let i = 0; i < n; i++) sum += (f(((i + 0.5) * to) / n) * to) / n;
  return sum;
};

describe("speeds in the silver beam", () => {
  it("gives Stern's 534 m/s for the gas and 15% more for the beam", () => {
    expect(vRms(T, SILVER_MASS)).toBeCloseTo(534.4, 0);
    expect(beamRms(T, SILVER_MASS)).toBeCloseTo(617.1, 0);
    expect(beamRms(T, SILVER_MASS) / vRms(T, SILVER_MASS)).toBeCloseTo(2 / Math.sqrt(3), 10);
  });

  it("has a normalised density, equal to the gas density weighted by v", () => {
    expect(integrate((v) => beamSpeedDensity(v, T, SILVER_MASS), 4000)).toBeCloseTo(1, 6);
    const mean2 = integrate((v) => v * v * beamSpeedDensity(v, T, SILVER_MASS), 4000);
    expect(Math.sqrt(mean2)).toBeCloseTo(beamRms(T, SILVER_MASS), 2);
    const v = 700;
    const weighted = (v * maxwellBoltzmannSpeed(v, T, SILVER_MASS)) / vMean(T, SILVER_MASS);
    expect(beamSpeedDensity(v, T, SILVER_MASS)).toBeCloseTo(weighted, 10);
  });

  it("samples that density", () => {
    const rng = mulberry32(7);
    let sum = 0;
    for (let i = 0; i < 40000; i++) sum += sampleBeamSpeed(rng, T, SILVER_MASS) ** 2;
    expect(Math.sqrt(sum / 40000) / beamRms(T, SILVER_MASS)).toBeCloseTo(1, 2);
  });
});

describe("the turning frame", () => {
  it("sends the atom through both slits and shifts it by the published amounts", () => {
    expect(sternPath(STERN.slit1, 600, 25)).toBeCloseTo(0, 12);
    expect(sternPath(STERN.slit2, 600, 25)).toBeCloseTo(0, 12);
    // Gruppe et al.: about 0.5 mm at 500 m/s and 25 turns per second.
    expect(sternShift(500, 25) * 1000).toBeCloseTo(0.49, 2);
    expect(sternShift(600, 25) * 1000).toBeCloseTo(0.41, 2);
  });

  it("turns Stern's 1.26 mm at 45 turns per second into 700 m/s", () => {
    expect(sternSpeed(0.63e-3, 45)).toBeCloseTo(700.1, 0);
    expect(sternSpeed(sternShift(432, 30), 30)).toBeCloseTo(432, 8);
  });

  it("puts the lines as far apart as Stern found them", () => {
    expect(2000 * depositPeak(25, 1235)).toBeCloseTo(0.78, 2);
    expect(2000 * depositPeak(45, 1235)).toBeCloseTo(1.33, 2);
    expect(2000 * depositPeak(45, 1380)).toBeCloseTo(1.26, 2);
  });

  it("reads a speed within 8% of the rms speed of the beam", () => {
    for (const temp of [1235, 1470, 1700])
      for (let rate = 5; rate <= 45; rate += 5) {
        const ratio = sternSpeed(depositPeak(rate, temp), rate) / beamRms(temp, SILVER_MASS);
        expect(Math.abs(ratio - 1)).toBeLessThan(0.081);
      }
  });

  it("makes a deposit of area 1, in one line at rest", () => {
    const area = (rate: number, weight: "beam" | "gas", to: number) =>
      integrate((x) => depositDensity(x - 0.0005, rate, 1300, weight), to, 6000);
    expect(area(0, "beam", 0.001)).toBeCloseTo(1, 4);
    expect(area(25, "beam", 0.02)).toBeCloseTo(1, 2);
    expect(area(25, "gas", 0.02)).toBeCloseTo(1, 2);
    expect(depositPeak(0, 1300)).toBe(0);
  });
});

describe("the share of molecules above an energy", () => {
  it("is 1 at zero and 3.7 times the Boltzmann factor at 10 kT", () => {
    expect(fractionAboveEnergy(0)).toBeCloseTo(1, 6);
    expect(fractionAboveEnergy(10)).toBeCloseTo(1.697e-4, 6);
    expect(fractionAboveEnergy(10) / Math.exp(-10)).toBeCloseTo(3.74, 2);
  });

  it("agrees with the share of fast molecules", () => {
    const m = 4.651e-26;
    const x = (m * 1000 ** 2) / (2 * K_B * 300);
    expect(fractionAboveEnergy(x)).toBeCloseTo(fastFraction(1000, 300, m), 4);
  });
});
