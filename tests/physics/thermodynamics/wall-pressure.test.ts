import { describe, expect, it } from "vitest";
import {
  WALL_BOX,
  WALL_GASES,
  WallGas,
  expectedHitRate,
  expectedPressure,
  expectedPush,
  type WallSetup,
} from "@/lib/physics/thermodynamics/wall-pressure";

const START: WallSetup = { gas: "N₂", count: 100, kelvin: 300, length: 40 };

describe("wall pressure of a two-dimensional gas", () => {
  it("expects N k_B T over the area", () => {
    // 100 · 4.1419e-21 J / 1e-15 m² = 4.1419e-4 N/m
    expect(expectedPressure(START)).toBeCloseTo(0.41419, 4);
    expect(expectedPressure({ ...START, length: 20 }) / expectedPressure(START)).toBeCloseTo(2, 10);
  });

  it("is hits per wall length times mean push", () => {
    for (const gas of WALL_GASES) {
      const setup = { ...START, gas };
      const wall = 2 * (setup.length + WALL_BOX.height) * 1e-9;
      const p = ((expectedHitRate(setup) * 1e12 * expectedPush(gas, setup.kelvin)) / wall) * 1e3;
      expect(p).toBeCloseTo(expectedPressure(setup), 10);
    }
  });

  it.each([
    START,
    { gas: "H₂", count: 20, kelvin: 600, length: 20 },
    { gas: "Xe", count: 200, kelvin: 100, length: 30 },
    { gas: "N₂", count: 20, kelvin: 300, length: 40 },
  ] as WallSetup[])("measures it from the blows: %o", (setup) => {
    const gas = new WallGas(setup);
    expect(gas.meanSquare()).toBeCloseTo((expectedPush(setup.gas, setup.kelvin) / WallMass(setup)) ** 2 / Math.PI, 0);
    gas.advance(WALL_BOX.watch);
    expect(gas.settled).toBe(true);
    expect(gas.measured() / expectedPressure(setup)).toBeGreaterThan(0.93);
    expect(gas.measured() / expectedPressure(setup)).toBeLessThan(1.07);
    gas.advance(60000);
    expect(gas.measured() / expectedPressure(setup)).toBeCloseTo(1, 2);
  });

  it("does not depend on the frame rate", () => {
    const a = new WallGas(START);
    const b = new WallGas(START);
    a.advance(100);
    for (let i = 0; i < 1000; i++) b.advance(0.1);
    expect(b.hits).toBe(a.hits);
    expect(b.impulse).toBeCloseTo(a.impulse, 30);
    expect(b.bars.length).toBe(a.bars.length);
  });

  it("starts its averages afresh when the setting changes, and keeps the molecules where they are", () => {
    const gas = new WallGas(START);
    gas.advance(410);
    const before = gas.position(3);
    gas.change({ ...START, kelvin: 600 });
    expect(gas.hits).toBe(0);
    expect(gas.measured()).toBeNaN();
    expect(gas.position(3)).toEqual(before);
    gas.advance(790);
    expect(gas.settled).toBe(false);
    expect(gas.measured() / expectedPressure(START)).toBeCloseTo(2, 0);
  });

  it("puts every hit on a wall", () => {
    const gas = new WallGas(START);
    gas.advance(200);
    expect(gas.recent.length).toBeGreaterThan(200);
    for (const h of gas.recent) {
      expect([h.x, h.y].some((p) => p === 0 || p === 1)).toBe(true);
      expect(Math.min(h.x, h.y)).toBeGreaterThanOrEqual(0);
      expect(Math.max(h.x, h.y)).toBeLessThanOrEqual(1);
    }
  });
});

const WallMass = (s: WallSetup) => ({ "H₂": 0.0020159, "N₂": 0.0280134, Xe: 0.131293 })[s.gas] / 6.02214076e23;
