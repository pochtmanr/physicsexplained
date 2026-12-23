import { describe, expect, it } from "vitest";
import {
  PLATE_MODES,
  freeBarMode,
  hopGrains,
  plateAntinodes,
  plateAt,
  plateFrequency,
  plateShape,
  samplePlate,
  shareSettled,
  type PlateMode,
} from "@/lib/physics/free-plate";
import { stringAntinodes, stringMode, stringNodes } from "@/lib/physics/modes";
import {
  pipeAntinodeSpacing,
  pipeAntinodes,
  pipeDisplacement,
  pipeFrequency,
  pipePressure,
  type PipeMode,
} from "@/lib/physics/pipe-modes";

describe("string antinodes", () => {
  it("lie at full swing, halfway between nodes", () => {
    for (let n = 1; n <= 8; n++) {
      const antinodes = stringAntinodes(n, 2);
      const nodes = stringNodes(n, 2);
      expect(antinodes).toHaveLength(n);
      antinodes.forEach((x, i) => {
        expect(Math.abs(stringMode(x, n, 2))).toBeCloseTo(1, 12);
        expect(x).toBeCloseTo((nodes[i]! + nodes[i + 1]!) / 2, 12);
      });
    }
  });
});

describe("pipe modes", () => {
  const modes: PipeMode[] = (["open", "closed"] as const).flatMap((end) => [1, 2, 3, 4].map((n) => ({ end, n })));

  it("fit the ends: still air at a closed end, no pressure swing at an open one", () => {
    for (const mode of modes) {
      expect(pipePressure(mode, 1)).toBeCloseTo(0, 12);
      expect(Math.abs(pipeDisplacement(mode, 1))).toBeCloseTo(1, 12);
      if (mode.end === "closed") expect(pipeDisplacement(mode, 0)).toBeCloseTo(0, 12);
      else expect(pipePressure(mode, 0)).toBeCloseTo(0, 12);
    }
  });

  it("have a pressure antinode at every displacement node and the other way round", () => {
    for (const mode of modes) {
      const { displacement, pressure } = pipeAntinodes(mode);
      for (const u of displacement) {
        expect(Math.abs(pipeDisplacement(mode, u))).toBeCloseTo(1, 12);
        expect(pipePressure(mode, u)).toBeCloseTo(0, 12);
      }
      for (const u of pressure) {
        expect(Math.abs(pipePressure(mode, u))).toBeCloseTo(1, 12);
        expect(pipeDisplacement(mode, u)).toBeCloseTo(0, 12);
      }
      if (displacement.length > 1) {
        expect((displacement[1]! - displacement[0]!) * 0.6).toBeCloseTo(pipeAntinodeSpacing(mode, 0.6), 12);
      }
    }
  });

  it("have pressure proportional to minus the slope of the displacement", () => {
    const h = 1e-5;
    for (const mode of modes) {
      const slope = (u: number) => (pipeDisplacement(mode, u + h) - pipeDisplacement(mode, u - h)) / (2 * h);
      const scale = -slope(0.13) / pipePressure(mode, 0.13);
      expect(scale).toBeGreaterThan(0);
      expect(-slope(0.41)).toBeCloseTo(scale * pipePressure(mode, 0.41), 5);
    }
  });

  it("sound at 286 Hz and 143 Hz for 60 cm of air", () => {
    expect(pipeFrequency({ end: "open", n: 1 }, 0.6, 343)).toBeCloseTo(285.8, 1);
    expect(pipeFrequency({ end: "closed", n: 1 }, 0.6, 343)).toBeCloseTo(142.9, 1);
    expect(pipeFrequency({ end: "closed", n: 2 }, 0.6, 343)).toBeCloseTo(428.75, 2);
  });
});

describe("free square plate", () => {
  it("is built from bar shapes with free ends", () => {
    const h = 1e-3;
    for (let m = 2; m <= 8; m++) {
      const u = (x: number) => freeBarMode(m, x);
      expect(u(1)).toBeCloseTo(1, 9);
      expect(u(-1)).toBeCloseTo(m % 2 === 0 ? 1 : -1, 9);
      // No bending at the end, unlike in the middle of the bar.
      const bend = (x: number) => (u(x + h) - 2 * u(x) + u(x - h)) / (h * h);
      expect(Math.abs(bend(1))).toBeLessThan(0.02);
    }
  });

  /** Rayleigh's quotient: the frequency number that a shape implies by its energy. */
  function lambdaOf(mode: PlateMode): number {
    const poisson = 0.3;
    const [cells, h] = [80, 2e-3];
    let [bending, moving] = [0, 0];
    const w = (x: number, y: number) => plateShape(mode, x, y);
    for (let i = 0; i < cells; i++) {
      for (let j = 0; j < cells; j++) {
        const x = (2 * (i + 0.5)) / cells - 1;
        const y = (2 * (j + 0.5)) / cells - 1;
        const at = w(x, y);
        const xx = (w(x + h, y) - 2 * at + w(x - h, y)) / (h * h);
        const yy = (w(x, y + h) - 2 * at + w(x, y - h)) / (h * h);
        const xy = (w(x + h, y + h) - w(x + h, y - h) - w(x - h, y + h) + w(x - h, y - h)) / (4 * h * h);
        bending += xx * xx + yy * yy + 2 * poisson * xx * yy + 2 * (1 - poisson) * xy * xy;
        moving += at * at;
      }
    }
    return 4 * Math.sqrt(bending / moving); // the side is 2
  }

  it("has frequencies that match the energy of its shapes", () => {
    for (const mode of PLATE_MODES) {
      expect(Math.abs(lambdaOf(mode) / mode.lambda - 1)).toBeLessThan(0.01);
    }
  });

  it("agrees with published values for the lowest three (13.47, 19.60, 24.27)", () => {
    const published = [13.47, 19.6, 24.27];
    published.forEach((value, i) => expect(Math.abs(PLATE_MODES[i]!.lambda / value - 1)).toBeLessThan(0.01));
  });

  it("has a cross, a diagonal cross and a ring as its lowest still lines", () => {
    const [cross, diagonal, ring] = PLATE_MODES.map((m) => samplePlate(m));
    expect(plateAt(cross!, 0, 0.7)).toBeCloseTo(0, 9);
    expect(plateAt(diagonal!, 0.6, 0.6)).toBeCloseTo(0, 9);
    expect(plateAt(diagonal!, 0.6, -0.6)).toBeCloseTo(0, 9);
    expect(plateAt(ring!, 0, 0) * plateAt(ring!, 1, 1)).toBeLessThan(0);
  });

  it("has antinodes at the corners, at the edges and inside", () => {
    const at = (i: number) => plateAntinodes(samplePlate(PLATE_MODES[i]!));
    expect(at(0)).toHaveLength(4);
    expect(at(0).every((a) => Math.abs(a.x) === 1 && Math.abs(a.y) === 1)).toBe(true);
    expect(at(1)).toHaveLength(4);
    expect(at(1).every((a) => Math.min(Math.abs(a.x), Math.abs(a.y)) === 0)).toBe(true);
    expect(at(2)).toHaveLength(5);
    expect(PLATE_MODES.map((_, i) => at(i).length)).toEqual([4, 4, 5, 9, 8, 8, 13, 17]);
  });

  it("gives a steel plate 24 cm wide its notes", () => {
    expect(plateFrequency(13.476)).toBeCloseTo(56.9, 0);
  });

  it("gathers hopping grains on the still lines", () => {
    let seed = 1;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (const mode of PLATE_MODES) {
      const grid = samplePlate(mode);
      const grains = Float64Array.from({ length: 2400 }, () => 2 * random() - 1);
      const before = shareSettled(grains, grid);
      for (let i = 0; i < 600; i++) hopGrains(grains, grid, 1 / 60, random);
      expect(grains.every((v) => Math.abs(v) <= 1)).toBe(true);
      expect(before).toBeLessThan(0.4);
      expect(shareSettled(grains, grid), `${mode.lambda}`).toBeGreaterThan(0.7);
    }
  });
});
