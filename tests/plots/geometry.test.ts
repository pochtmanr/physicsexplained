import { describe, expect, it } from "vitest";
import { formatPlotNumber, plotFraction, plotPath, plotRange, plotTicks, plotValue, scalePlotValue, scaledPlotTicks, unscalePlotValue } from "@/lib/plots/geometry";

describe("scientific plot geometry", () => {
  it("maps logarithmic scales and uses decades as tick positions", () => {
    expect(scalePlotValue(1e-6, "log")).toBe(-6);
    expect(unscalePlotValue(-6, "log")).toBe(1e-6);
    expect(scalePlotValue(0, "log")).toBeNaN();
    expect(scalePlotValue(-1, "log")).toBeNaN();
    expect(scaledPlotTicks([-6, 6], "log", 4)).toEqual([-6, -3, 0, 3, 6]);
  });
  it("keeps coordinates finite across an overflowing span", () => {
    const range = plotRange([-1e308, 1e308])!;
    expect(plotFraction(0, range)).toBeCloseTo(0.5);
    expect(plotFraction(-1e308, range)).toBe(0);
    expect(plotFraction(1e308, range)).toBe(1);
    expect(plotValue(0.5, range)).toBe(0);
    expect(plotTicks(range).every(Number.isFinite)).toBe(true);
  });

  it.each([[0, 0], [1e-200, 1e-200], [Number.MAX_VALUE, Number.MAX_VALUE], [-Number.MAX_VALUE, -Number.MAX_VALUE]])("expands a constant domain %j without overflow", (lo, hi) => {
    const range = plotRange([lo, hi])!;
    expect(range[0]).toBeLessThan(range[1]);
    expect(range.every(Number.isFinite)).toBe(true);
    expect(Number.isFinite(plotFraction(lo, range))).toBe(true);
  });

  it.each([[1e-320, 8e-320], [-2, 8], [1e200, 2e200], [1e15, 1e15 + 2]])("produces a bounded set of unique ticks for %j", (lo, hi) => {
    const ticks = plotTicks([lo, hi]);
    expect(ticks.length).toBeGreaterThan(0);
    expect(ticks.length).toBeLessThanOrEqual(22);
    expect(new Set(ticks).size).toBe(ticks.length);
    expect(ticks.every((n) => Number.isFinite(n) && n >= lo && n <= hi)).toBe(true);
  });

  it("ignores non-finite data and reports an empty range", () => {
    expect(plotRange([NaN, Infinity, -Infinity])).toBeNull();
    expect(plotRange([NaN, -4, 6, Infinity])).toEqual([-4, 6]);
    expect(plotTicks([Infinity, 4])).toEqual([]);
    expect(formatPlotNumber(NaN)).toBe("—");
    expect(formatPlotNumber(1e-12)).toBe("1.00e-12");
  });

  it("lifts the pen at null, NaN and infinite samples", () => {
    const path = plotPath([[0, 1], [1, null], [2, 3], [3, NaN], [4, 5], [Infinity, 6], [6, 7]], (x) => x, (y) => y);
    expect(path.match(/M/g)).toHaveLength(4);
    expect(path).not.toMatch(/NaN|Infinity|L/);
  });

  it("preserves explicit breaks without dropping finite samples", () => {
    const path = plotPath([[0, 0], [1, 1], [2, 2]], (x) => x, (y) => y, new Set([2]));
    expect(path).toBe("M0.00 0.00L1.00 1.00M2.00 2.00");
  });
});
