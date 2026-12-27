import { describe, expect, it } from "vitest";
import {
  GAS_LIST, GAUGE, MAGNETS, TOUR, diceThrows, diceTotal, diceWays, flipOrder, gaugeGas, gaugeReading, listEnergy, listedGas,
  listedGasAt, peakReading, peakWidth, readingSwing, relativeWays, sharings, thermalSpread, tour, tourShares, tourStart,
  wallBlows, wallFlux,
} from "@/lib/physics/thermodynamics/dictionary-m4-1";

const sum = (a: ArrayLike<number>) => Array.from(a).reduce((s, x) => s + x, 0);

describe("a gas written as a list", () => {
  it("has nitrogen's spread of 298 m/s at 300 K and stays in its box", () => {
    expect(thermalSpread(300, GAS_LIST.mass)).toBeCloseTo(298.4, 0);
    const gas = listedGas(6);
    for (const ps of [0, 13, 80]) {
      for (const m of listedGasAt(gas, ps)) {
        expect(m.x).toBeGreaterThanOrEqual(0);
        expect(m.x).toBeLessThanOrEqual(GAS_LIST.side);
      }
    }
  });
  it("moves with the listed velocity and keeps its energy through the bounces", () => {
    const gas = listedGas(6);
    const [a, b] = [listedGasAt(gas, 20), listedGasAt(gas, 20.001)];
    a.forEach((m, i) => expect(((b[i].x - m.x) / 0.001) * 1000).toBeCloseTo(m.vx, 3));
    expect(listEnergy(listedGasAt(gas, 70))).toBeCloseTo(listEnergy(gas), 30);
  });
});

describe("two dice", () => {
  it("has 36 ordered and 21 unordered results", () => {
    const sums = Array.from({ length: 11 }, (_, i) => i + 2);
    for (const c of ["ordered", "unordered"] as const) expect(sum(sums.map((s) => diceWays(s, c)))).toBe(diceTotal(c));
    expect(diceWays(7, "ordered")).toBe(6);
    expect([diceWays(11, "ordered"), diceWays(12, "ordered")]).toEqual([2, 1]);
    expect([diceWays(11, "unordered"), diceWays(12, "unordered")]).toEqual([1, 1]);
  });
  it("throws eleven about twice as often as twelve", () => {
    const t = diceThrows();
    expect(sum(t)).toBe(3600);
    t.forEach((n, i) => {
      const p = diceWays(i + 2, "ordered") / 36;
      expect(Math.abs(n - 3600 * p)).toBeLessThan(3 * Math.sqrt(3600 * p * (1 - p)));
    });
    expect(t[9] / t[10]).toBeGreaterThan(1.6);
  });
});

describe("a gauge", () => {
  it("reads 1 on average, and swings less with more molecules or a longer average", () => {
    const swings = [30, 1000, 10000].map((n) => readingSwing(gaugeReading(wallBlows(gaugeGas(n)).share, 10)));
    expect(swings[0]).toBeGreaterThan(swings[1]);
    expect(swings[1]).toBeGreaterThan(swings[2]);
    const { share, blows } = wallBlows(gaugeGas(10000));
    expect(sum(share) / share.length).toBeCloseTo(1, 1);
    // Each molecule strikes one wall |v|/2 times per unit of time; the mean of |v| is √(2/π).
    expect(sum(blows) / (10000 * share.length * GAUGE.bin)).toBeCloseTo(Math.sqrt(2 / Math.PI) / 2, 2);
    expect(readingSwing(gaugeReading(share, 40))).toBeLessThan(readingSwing(gaugeReading(share, 2)));
  });
  it("gives about 2.9 × 10²³ blows a second on a square centimetre in air", () => {
    expect(wallFlux(101325, 300, 28.96 * 1.66054e-27) * 1e-4 / 1e23).toBeCloseTo(2.86, 1);
  });
});

describe("the peak of a multiplicity", () => {
  it("counts 252, 1.01 × 10²⁹ and 60 up of 100", () => {
    expect(Math.exp(peakReading(10, 0.5).lnWays)).toBeCloseTo(252, 6);
    expect(peakReading(100, 0.5).lnWays / Math.LN10).toBeCloseTo(29.0038, 3);
    expect(Math.exp(peakReading(100, 0.6).lnWays) / 1e28).toBeCloseTo(1.373, 2);
  });
  it("narrows as one over the root of n", () => {
    expect(peakWidth(1000)).toBeCloseTo(2.3548 / (2 * Math.sqrt(1000)), 4);
    expect(peakWidth(1_000_000) / peakWidth(10_000)).toBeCloseTo(0.1, 4);
    expect(relativeWays(100, 0.5)).toBe(1);
  });
  it("puts every magnet once in the order of flips", () => {
    expect([...flipOrder(MAGNETS.drawn)].sort((a, b) => a - b)).toEqual(Array.from({ length: MAGNETS.drawn }, (_, i) => i));
  });
});

describe("a tour of the microstates", () => {
  it("lists 21 sharings of 5 quanta among three", () => {
    expect([1, 2, 3, 4, 5].map((q) => sharings(q).length)).toEqual([3, 6, 10, 15, 21]);
    for (const q of [1, 2, 3, 4, 5]) expect(sum(tourStart(q))).toBe(q);
    expect(tourStart(5)).toEqual([2, 2, 1]);
  });
  it.each(["fair", "cut", "loaded"] as const)("%s hops end at the calculated shares", (rule) => {
    for (const q of [1, 3, 5]) {
      const last = tour(q, rule).frames[TOUR.frames];
      expect(last.steps).toBe(TOUR.steps);
      const want = tourShares(q, rule);
      expect(sum(want)).toBeCloseTo(1, 12);
      last.visits.forEach((v, i) => {
        if (want[i] === 0) expect(v).toBe(0);
        else expect(Math.abs(v / last.steps / want[i] - 1), `${rule} ${q} ${i}`).toBeLessThan(0.12);
      });
    }
  });
  it("reaches 5 of 21 with one oscillator cut off", () => {
    expect(tourShares(5, "cut").filter((s) => s > 0)).toEqual(new Array(5).fill(0.2));
  });
});
