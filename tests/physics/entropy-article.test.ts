import { describe, expect, it } from "vitest";
import {
  GAS_MAX,
  bounced,
  countLeft,
  gasInLeftHalf,
  gasRun,
  lnArrangements,
} from "@/lib/physics/gas-spreading";
import {
  CHANGES,
  HEAT_TOTAL,
  ICE_CUBE,
  MOLECULES,
  entropyAtCelsius,
  moleculeAt,
  waterAfter,
} from "@/lib/physics/water-entropy";

describe("gas let out of half a box", () => {
  it("bounces between the walls", () => {
    expect(bounced(0.25, 0.5, 1)).toBeCloseTo(0.75);
    expect(bounced(0.25, 0.5, 2)).toBeCloseTo(0.75);
    expect(bounced(0.25, -0.5, 1)).toBeCloseTo(0.25);
    expect(bounced(0.25, 0.5, 4)).toBeCloseTo(0.25);
  });

  it("starts on the left, and a smaller gas is part of a larger one", () => {
    const gas = gasInLeftHalf(GAS_MAX);
    expect(countLeft(gas, 0)).toBe(GAS_MAX);
    expect(gasInLeftHalf(4)).toEqual(gas.slice(0, 4));
  });

  it("counts arrangements", () => {
    expect(Math.exp(lnArrangements(4, 2))).toBeCloseTo(6);
    expect(lnArrangements(4, 4)).toBe(0);
    expect(lnArrangements(100, 50)).toBeCloseTo(66.784, 2);
    expect(Math.exp(lnArrangements(100, 50)) / 1.00891e29).toBeCloseTo(1, 3);
  });

  it("finds 4 particles all on the left one time in sixteen", () => {
    // Averaged over many gases, at a time when the start is forgotten
    let all = 0;
    const gases = 4000;
    for (let seed = 1; seed <= gases; seed++) {
      if (countLeft(gasInLeftHalf(4, seed), 400) === 4) all++;
    }
    expect(all / gases).toBeCloseTo(1 / 16, 1);
    expect(Math.abs(all / gases - 1 / 16)).toBeLessThan(0.012);
  });

  it("shows what the article says about the figure's own minute", () => {
    const run = (n: number) => gasRun(gasInLeftHalf(n), 60, 2400);
    const four = run(4).returns;
    expect(four.map((r) => Math.round(r.from))).toEqual([13, 29, 43]);
    const time = four.reduce((sum, r) => sum + r.to - r.from, 0);
    expect(time).toBeGreaterThan(0.75 * (60 / 16));
    expect(time).toBeLessThan(1.25 * (60 / 16));
    for (const n of [10, 20, 100]) expect(run(n).returns).toHaveLength(0);
    // From 10 s on, 100 particles stay between 41 and 62 on the left
    const settled = run(100).left.slice(400);
    expect(Math.min(...settled)).toBe(41);
    expect(Math.max(...settled)).toBe(62);
  });
});

describe("an ice cube heated into steam", () => {
  const { melt, boil } = CHANGES;
  const perKilogram = (joules: number) => joules / ICE_CUBE.mass / 1000;

  it("matches the steam tables, in kJ/(kg·K)", () => {
    // Liquid water from 0 to 100 °C: 1.307. Boiling at 100 °C: 6.047.
    expect(perKilogram(boil.entropy[0] - melt.entropy[1])).toBeCloseTo(1.307, 2);
    expect(perKilogram(boil.entropy[1] - boil.entropy[0])).toBeCloseTo(6.047, 2);
  });

  it("gains 36.8 J/K on melting, the number in the article", () => {
    expect(melt.heat[1] - melt.heat[0]).toBeCloseTo(10050);
    expect(melt.entropy[1] - melt.entropy[0]).toBeCloseTo(36.8, 1);
  });

  it("agrees with adding dQ/T step by step", () => {
    const dq = 1;
    let sum = 0;
    for (let q = 0; q < HEAT_TOTAL; q += dq) sum += dq / waterAfter(q + dq / 2).kelvin;
    expect(sum).toBeCloseTo(waterAfter(HEAT_TOTAL).entropy, 1);
  });

  it("stays at one temperature while it melts and boils", () => {
    const halfMelted = waterAfter((melt.heat[0] + melt.heat[1]) / 2);
    expect(halfMelted.kelvin).toBeCloseTo(273.15);
    expect(halfMelted.melted).toBeCloseTo(0.5);
    const halfBoiled = waterAfter((boil.heat[0] + boil.heat[1]) / 2);
    expect(halfBoiled.kelvin).toBeCloseTo(373.15);
    expect(halfBoiled.boiled).toBeCloseTo(0.5);
    expect(waterAfter(HEAT_TOTAL).kelvin).toBeCloseTo(423.15);
  });

  it("gives the same entropy by temperature as by heat", () => {
    for (const q of [1000, 2500, 15000, 24000, 95000]) {
      const s = waterAfter(q);
      expect(entropyAtCelsius(s.kelvin - 273.15)).toBeCloseTo(s.entropy, 6);
    }
    expect(entropyAtCelsius(0)).toBeCloseTo(melt.entropy[0]);
    expect(entropyAtCelsius(100)).toBeCloseTo(boil.entropy[0]);
  });

  it("keeps the molecules in the vessel, each in the right state", () => {
    const count = (heat: number, state: string) => {
      let n = 0;
      for (let i = 0; i < MOLECULES; i++) {
        const m = moleculeAt(i, waterAfter(heat), 7.3);
        expect(Math.min(m.x, m.y)).toBeGreaterThanOrEqual(0);
        expect(Math.max(m.x, m.y)).toBeLessThanOrEqual(1);
        if (m.state === state) n++;
      }
      return n;
    };
    expect(count(0, "ice")).toBe(MOLECULES);
    expect(count(melt.heat[1], "water")).toBe(MOLECULES);
    expect(count(HEAT_TOTAL, "steam")).toBe(MOLECULES);
  });
});
