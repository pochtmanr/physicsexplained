import { describe, expect, it } from "vitest";
import {
  LOSCHMIDT,
  discsInCorner,
  loschmidtRun,
  reverseDiscs,
  runDiscs,
  spreadEntropy,
} from "@/lib/physics/thermodynamics/hard-discs";
import { createRng } from "@/lib/physics/thermodynamics/random";

const start = () => discsInCorner(LOSCHMIDT.side, 1 / LOSCHMIDT.cells, LOSCHMIDT.radius, createRng(LOSCHMIDT.seed));

describe("hard discs", () => {
  it("keeps the energy, the walls and the gaps between discs", () => {
    const { end, frames, collisions } = runDiscs(start(), [0, 0.5, 1]);
    const energy = end.vx.reduce((sum, v, i) => sum + v * v + end.vy[i] ** 2, 0);
    expect(energy).toBeCloseTo(144, 8);
    expect(collisions).toBeGreaterThan(300);
    for (const frame of frames) {
      for (let i = 0; i < frame.length; i += 2) {
        expect(Math.min(frame[i], frame[i + 1])).toBeGreaterThan(LOSCHMIDT.radius - 1e-9);
        expect(Math.max(frame[i], frame[i + 1])).toBeLessThan(1 - LOSCHMIDT.radius + 1e-9);
        for (let j = 0; j < i; j += 2) {
          const gap = Math.hypot(frame[i] - frame[j], frame[i + 1] - frame[j + 1]);
          expect(gap).toBeGreaterThan(2 * LOSCHMIDT.radius - 1e-9);
        }
      }
    }
  });

  it("finds its way back when every velocity is turned exactly", () => {
    const first = start();
    const out = runDiscs(first, [0.5]);
    const back = runDiscs(reverseDiscs(out.end, 0, createRng(1)), [0.5]);
    first.x.forEach((x, i) => {
      expect(Math.abs(back.frames[0][2 * i] - x)).toBeLessThan(0.01);
      expect(Math.abs(back.frames[0][2 * i + 1] - first.y[i])).toBeLessThan(0.01);
    });
  });
});

describe("Loschmidt's reversal", () => {
  const back = (turnAt: number, error: number) => {
    const run = loschmidtRun(turnAt, error);
    return run.entropy[2 * run.turn];
  };

  it("starts in one cell and spreads over all of them", () => {
    const run = loschmidtRun(1, 0);
    expect(run.entropy[0]).toBe(0);
    expect(run.entropy[run.turn]).toBeGreaterThan(0.95);
    expect(run.frames).toHaveLength(LOSCHMIDT.duration * LOSCHMIDT.rate + 1);
    expect(spreadEntropy(run.frames[run.turn])).toBe(run.entropy[run.turn]);
    // Once back in its corner it spreads again.
    expect(run.entropy.at(-1)).toBeGreaterThan(0.9);
  });

  it("loses the way back as the error grows, and sooner the later it turns", () => {
    expect(back(0.8, 0)).toBeLessThan(0.02);
    expect(back(1, 0)).toBeLessThan(0.1);
    expect(back(1, 1e-6)).toBeGreaterThan(back(1, 0) + 0.1);
    expect(back(1, 1e-2)).toBeGreaterThan(0.6);
    expect(back(1.4, 1e-6)).toBeGreaterThan(back(0.8, 1e-6) + 0.3);
  });
});
