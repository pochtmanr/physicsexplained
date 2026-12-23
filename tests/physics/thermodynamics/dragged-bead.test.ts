import { describe, expect, it } from "vitest";
import {
  BEAD,
  backwardShare,
  beadRun,
  forwardChance,
  meanEntropy,
  meanLag,
} from "@/lib/physics/thermodynamics/dragged-bead";

const at = (time: number) => Math.round(time / BEAD.step);

describe("a bead dragged by a light trap", () => {
  it("makes entropy on average, and none with the trap at rest", () => {
    expect(meanEntropy(1, 0)).toBe(0);
    expect(meanEntropy(2, BEAD.speed)).toBeGreaterThan(meanEntropy(1, BEAD.speed));
    expect(meanLag(100, BEAD.speed)).toBeCloseTo(BEAD.speed * BEAD.settling, 15);
  });

  it("matches the closed forms over many runs", () => {
    const runs = Array.from({ length: 4000 }, (_, i) => beadRun(i + 1, BEAD.speed));
    for (const time of [0.5, 1, 2]) {
      const made = runs.map((r) => r.entropy[at(time)]);
      const mean = made.reduce((a, b) => a + b, 0) / made.length;
      const variance = made.reduce((a, b) => a + (b - mean) ** 2, 0) / made.length;
      const expected = meanEntropy(time, BEAD.speed);
      expect(Math.abs(mean / expected - 1), `mean at ${time}`).toBeLessThan(0.1);
      expect(Math.abs(variance / (2 * expected) - 1), `variance at ${time}`).toBeLessThan(0.1);
      const lost = made.filter((s) => s < 0).length / made.length;
      expect(Math.abs(lost - backwardShare(time, BEAD.speed)), `lost at ${time}`).toBeLessThan(0.025);
    }
  });

  it("makes backward films rare as they get longer", () => {
    expect(backwardShare(0, BEAD.speed)).toBeCloseTo(0.5, 6);
    expect(backwardShare(0.5, BEAD.speed)).toBeGreaterThan(0.25);
    expect(backwardShare(3, BEAD.speed)).toBeLessThan(0.01);
  });

  it("weighs a film by the entropy it shows", () => {
    expect(forwardChance(0)).toBe(0.5);
    expect(forwardChance(3) + forwardChance(-3)).toBeCloseTo(1, 12);
    expect(forwardChance(5)).toBeGreaterThan(0.99);
  });
});
