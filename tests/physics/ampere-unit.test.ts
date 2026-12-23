import { describe, expect, it } from "vitest";
import {
  PUMP_EXIT_PHASE,
  PUMP_SEA,
  PUMP_X,
  electronsDelivered,
  electronsPerSecond,
  powerText,
  pumpCurrent,
  pumpElectron,
  pumpEnergies,
  pumpLandscape,
  siText,
} from "@/lib/physics/ampere-unit";
import { magneticForcePerLength } from "@/lib/physics/electromagnetism/relativistic-magnetism";

describe("counting electrons", () => {
  it("one ampere is 1/e electrons per second", () => {
    expect(electronsPerSecond(1) / 6.241509074e18).toBeCloseTo(1, 9);
    expect(electronsPerSecond(1) * 1.602176634e-19).toBeCloseTo(1, 14);
  });
  it("gives the pump current measured at PTB, 87.4 pA at 545.45 MHz", () => {
    expect(pumpCurrent(545.4545e6, 1) * 1e12).toBeCloseTo(87.39, 2);
    expect(pumpCurrent(1e9, 1) * 1e12).toBeCloseTo(160.2, 1);
    expect(pumpCurrent(1e9, 3)).toBeCloseTo(3 * pumpCurrent(1e9, 1), 20);
  });
});

describe("the pump cycle", () => {
  it("starts and ends in the same state, with a fixed exit barrier", () => {
    const a = pumpEnergies(0);
    const b = pumpEnergies(1);
    expect(b.entrance).toBeCloseTo(a.entrance, 9);
    expect(b.dot).toBeCloseTo(a.dot, 9);
    for (let p = 0; p <= 1; p += 0.05) expect(pumpEnergies(p).exit).toBe(a.exit);
  });
  it("lets electrons in only over a low entrance and out only from above the exit", () => {
    expect(pumpEnergies(0.1).entrance).toBeLessThan(PUMP_SEA);
    expect(pumpEnergies(0.1).dot).toBeLessThan(pumpEnergies(0.1).exit);
    const out = pumpEnergies(PUMP_EXIT_PHASE);
    expect(out.dot).toBeGreaterThan(out.exit);
    expect(out.entrance).toBeGreaterThan(out.dot);
  });
  it("never draws the electron inside the landscape", () => {
    for (let p = 0; p < 1; p += 0.01) {
      const { x, energy } = pumpElectron(p);
      expect(energy, `phase ${p.toFixed(2)}`).toBeGreaterThanOrEqual(pumpLandscape(x, p) - 1e-9);
    }
  });
  it("crosses the exit exactly when it is counted", () => {
    expect(pumpElectron(PUMP_EXIT_PHASE).x).toBeCloseTo(PUMP_X.exit, 9);
    expect(electronsDelivered(PUMP_EXIT_PHASE - 0.01, 2)).toBe(0);
    expect(electronsDelivered(PUMP_EXIT_PHASE, 2)).toBe(2);
    expect(electronsDelivered(8, 1)).toBe(8);
  });
});

describe("the old definition", () => {
  it("is 2 × 10⁻⁷ N per metre for 1 A at 1 m", () => {
    expect(magneticForcePerLength(1, 1, 1) / 2e-7).toBeCloseTo(1, 8);
    expect(siText(magneticForcePerLength(1, 1, 1), "N/m")).toBe("200 nN/m");
  });
});

describe("number texts", () => {
  it("picks prefixes from atto to giga", () => {
    expect(siText(1.602e-16, "A")).toBe("160 aA");
    expect(siText(545e6, "Hz")).toBe("545 MHz");
    expect(siText(999.9e6, "Hz")).toBe("1 GHz");
    expect(siText(0.02, "m")).toBe("20 mm");
  });
  it("writes powers of ten", () => {
    expect(powerText(6.241509e18)).toBe("6.24 × 10¹⁸");
    expect(powerText(1.15e10)).toBe("1.15 × 10¹⁰");
  });
});
