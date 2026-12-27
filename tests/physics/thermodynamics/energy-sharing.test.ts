import { describe, expect, it } from "vitest";
import {
  EXCHANGE,
  digamma,
  energySharing,
  entropySlope,
  exchangeAt,
  exchangeRun,
  lnSolidMultiplicity,
  solidTemperature,
} from "@/lib/physics/thermodynamics/energy-sharing";

const ways = (n: number, q: number) => Math.round(Math.exp(lnSolidMultiplicity(n, q)));

describe("two solids sharing quanta", () => {
  it("counts the ways of spreading quanta", () => {
    expect(ways(3, 3)).toBe(10);
    expect(ways(3, 6)).toBe(28);
    expect(ways(3, 0)).toBe(1);
    // Boltzmann's example of 1877: seven molecules, seven quanta, 1716 complexions.
    expect(ways(7, 7)).toBe(1716);
  });

  it("splits six quanta between two solids of three oscillators: 28, 63, 90, 100, …", () => {
    const { chance, peak, mean } = energySharing(3, 3, 6);
    expect(chance.map((p) => Math.round(p * 462))).toEqual([28, 63, 90, 100, 90, 63, 28]);
    expect(peak).toBe(3);
    expect(mean).toBe(3);
  });

  it("has chances that add up to one and the mean of equal sharing", () => {
    const { chance, peak, mean } = energySharing(100, 200, 150);
    expect(chance.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 9);
    expect(chance.reduce((a, p, i) => a + p * i, 0)).toBeCloseTo(mean, 8);
    expect(peak).toBe(50);
    expect(chance[50]).toBeCloseTo(0.0563, 4);
  });

  it("gives the slope of the entropy, and equal temperatures at the peak", () => {
    expect(digamma(1)).toBeCloseTo(-0.5772156649, 9);
    const h = 1e-4;
    const slope = (lnSolidMultiplicity(100, 40 + h) - lnSolidMultiplicity(100, 40 - h)) / (2 * h);
    expect(entropySlope(100, 40)).toBeCloseTo(slope, 6);
    expect(solidTemperature(100, 135)).toBeCloseTo(1.823, 3);
    expect(solidTemperature(200, 15)).toBeCloseTo(0.381, 3);
    expect(solidTemperature(100, 50) / solidTemperature(200, 100)).toBeCloseTo(1, 1);
  });

  it("tends to the known temperature of a large Einstein solid, 1/ln(1 + N/q)", () => {
    expect(solidTemperature(1e6, 5e5)).toBeCloseTo(1 / Math.log(3), 5);
  });

  it("carries energy to the split of equal temperatures and leaves it trembling there", () => {
    for (const start of [135, 0]) {
      const path = exchangeRun(100, 200, 150, start);
      expect(path[0]).toBe(start);
      expect(path).toHaveLength(EXCHANGE.steps + 1);
      // Mean end point of 400 runs; one run strays by about 7.
      let sum = 0;
      for (let seed = 1; seed <= 400; seed++) sum += exchangeRun(100, 200, 150, start, seed)[EXCHANGE.steps];
      expect(Math.abs(sum / 400 - 50)).toBeLessThan(1.5);
      expect(Math.min(...path)).toBeGreaterThanOrEqual(0);
      expect(Math.max(...path)).toBeLessThanOrEqual(150);
      expect(exchangeAt(path, 0)).toBe(start);
      expect(exchangeAt(path, EXCHANGE.duration)).toBe(path[path.length - 1]);
    }
  });

  it("visits every split of a small pair as often as it has microstates", () => {
    const seen = new Array(7).fill(0);
    for (let r = 0; r < 300; r++) for (const v of exchangeRun(3, 3, 6, r % 7, 100 + r).slice(200)) seen[v]++;
    const all = seen.reduce((a, b) => a + b, 0);
    const { chance } = energySharing(3, 3, 6);
    chance.forEach((p, i) => expect(Math.abs(seen[i] / all - p)).toBeLessThan(0.015));
  });
});
