import { describe, expect, it } from "vitest";
import { G } from "@/lib/physics/friction";
import {
  BELLY_DRAG_AREA,
  HEAD_DRAG_AREA,
  airDensityAt,
  ballDropToFraction,
  ballTerminalSpeed,
  dragShare,
  dropToFraction,
  fallDistanceSquareLaw,
  fallSpeedSquareLaw,
  reynoldsNumber,
  spreadAnimalSpeed,
  squareLawBallSpeed,
  stokesTerminalSpeed,
  terminalSpeedSquareLaw,
  timeToFraction,
  waterBallDiameter,
} from "@/lib/physics/terminal-fall";

const kmh = (v: number) => v * 3.6;

describe("standard atmosphere", () => {
  it("matches the published table", () => {
    expect(airDensityAt(0)).toBeCloseTo(1.225, 3);
    expect(airDensityAt(10000)).toBeCloseTo(0.4135, 3);
    expect(airDensityAt(20000)).toBeCloseTo(0.08891, 4);
    expect(airDensityAt(30000)).toBeCloseTo(0.01841, 4);
  });
});

describe("skydiver", () => {
  const belly = terminalSpeedSquareLaw(90, BELLY_DRAG_AREA, airDensityAt(2000));
  const head = terminalSpeedSquareLaw(90, HEAD_DRAG_AREA, airDensityAt(2000));

  it("falls at the usual speeds in both postures", () => {
    expect(kmh(belly)).toBeGreaterThan(185);
    expect(kmh(belly)).toBeLessThan(205);
    expect(kmh(head)).toBeGreaterThan(240);
    expect(kmh(head)).toBeLessThan(290);
  });

  it("starts in free fall and then obeys m·dv/dt = mg − drag", () => {
    expect(fallSpeedSquareLaw(0.01, belly)).toBeCloseTo(G * 0.01, 5);
    for (const t of [1, 5, 12]) {
      const h = 1e-4;
      const a = (fallSpeedSquareLaw(t + h, belly) - fallSpeedSquareLaw(t - h, belly)) / (2 * h);
      const v = fallSpeedSquareLaw(t, belly);
      expect(a).toBeCloseTo(G * (1 - dragShare(v, belly)), 4);
      const dx = (fallDistanceSquareLaw(t + h, belly) - fallDistanceSquareLaw(t - h, belly)) / (2 * h);
      expect(dx).toBeCloseTo(v, 4);
    }
  });

  it("agrees on the height and the time to near-terminal speed", () => {
    for (const f of [0.5, 0.95, 0.99]) {
      const t = timeToFraction(f, belly);
      expect(fallSpeedSquareLaw(t, belly) / belly).toBeCloseTo(f, 8);
      expect(fallDistanceSquareLaw(t, belly)).toBeCloseTo(dropToFraction(f, belly), 6);
    }
    // The numbers quoted in the article.
    expect(timeToFraction(0.95, belly)).toBeCloseTo(10, 0);
    expect(dropToFraction(0.95, belly)).toBeCloseTo(341, -1);
    expect(dropToFraction(0.99, belly)).toBeCloseTo(574, -1);
  });

  it("falls √2 times faster with twice the mass, and about 7.4 times faster at 30 km", () => {
    const rho = airDensityAt(2000);
    expect(terminalSpeedSquareLaw(180, BELLY_DRAG_AREA, rho) / belly).toBeCloseTo(Math.SQRT2, 8);
    expect(Math.sqrt(rho / airDensityAt(30000))).toBeCloseTo(7.4, 1);
  });

  it("stays under the top of the figure's axis at every slider setting", () => {
    expect(terminalSpeedSquareLaw(130, HEAD_DRAG_AREA, airDensityAt(6000))).toBeLessThan(115);
  });
});

describe("ball", () => {
  it("follows Stokes when tiny and the square law when large", () => {
    expect(ballTerminalSpeed(1e-5, 1000) / stokesTerminalSpeed(1e-5, 1000)).toBeCloseTo(1, 2);
    const big = ballTerminalSpeed(0.05, 1000) / squareLawBallSpeed(0.05, 1000);
    expect(big).toBeGreaterThan(0.9);
    expect(big).toBeLessThan(1.1);
    expect(ballTerminalSpeed(2e-5, 1000) / ballTerminalSpeed(1e-5, 1000)).toBeCloseTo(4, 1);
    expect(ballTerminalSpeed(0.2, 1000) / ballTerminalSpeed(0.1, 1000)).toBeCloseTo(Math.SQRT2, 1);
  });

  it("matches measured raindrops while they are still round", () => {
    expect(ballTerminalSpeed(0.5e-3, 1000)).toBeCloseTo(2, 0);
    expect(ballTerminalSpeed(3e-3, 1000)).toBeGreaterThan(7.5);
    expect(ballTerminalSpeed(3e-3, 1000)).toBeLessThan(9);
    expect(ballDropToFraction(2e-3, 1000, 0.95)).toBeGreaterThan(4.5);
    expect(ballDropToFraction(2e-3, 1000, 0.95)).toBeLessThan(6.5);
  });

  it("gives Stokes' droplet of a thousandth of an inch about 2 cm/s", () => {
    expect(ballTerminalSpeed(25.4e-6, 1000) * 100).toBeCloseTo(1.9, 1);
    expect(reynoldsNumber(0.0194, 25.4e-6)).toBeLessThan(0.1);
  });

  it("scales animals from the skydiver by the sixth root of mass", () => {
    expect(spreadAnimalSpeed(90 / 64) / spreadAnimalSpeed(90)).toBeCloseTo(0.5, 8);
    expect(waterBallDiameter(90)).toBeCloseTo(0.556, 3);
  });
});
