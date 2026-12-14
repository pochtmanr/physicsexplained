import { describe, expect, it } from "vitest";
import { periodStretch, secondsLostPerDay, swingsBehind } from "@/lib/physics/isochronism";
import { isochronism as article } from "@/lib/content/term-articles/isochronism";
import { exactLargeAnglePeriod, exactPendulumState } from "@/lib/physics/pendulum";

const rad = (deg: number) => (deg * Math.PI) / 180;

describe("isochronism", () => {
  it("gives the numbers of the dictionary table", () => {
    for (const row of article.table.rows) {
      const [angle, extra, lost] = row as string[];
      const theta = rad(parseFloat(angle));
      const decimals = (text: string) => (text.split(" ")[0].split(".")[1] ?? "").length;
      expect(`${((periodStretch(theta) - 1) * 100).toFixed(decimals(extra))} %`).toBe(extra);
      expect(`${secondsLostPerDay(theta).toFixed(decimals(lost))} s`).toBe(lost);
    }
    expect(article.table.rows.length).toBeGreaterThan(5);
  });

  it("agrees with the series θ²/16 for small swings", () => {
    const theta = rad(2);
    expect(periodStretch(theta) - 1).toBeCloseTo(theta ** 2 / 16, 7);
  });

  it("counts the swings by which the wide pendulum is behind", () => {
    const fast = exactLargeAnglePeriod(rad(15), 1);
    const slow = exactLargeAnglePeriod(rad(60), 1);
    const quarter = 0.25 / (1 / fast - 1 / slow);
    expect(swingsBehind(quarter, fast, slow)).toBeCloseTo(0.25, 12);
    expect(swingsBehind(10, fast, fast)).toBe(0);
    // Both are back at the release angle after a whole number of own periods.
    expect(exactPendulumState({ t: 3 * slow, theta0: rad(60), L: 1 }).theta).toBeCloseTo(rad(60), 9);
  });
});
