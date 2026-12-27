import { describe, expect, it } from "vitest";
import { ottoCycle } from "@/lib/physics/thermodynamics/engine-cycles";
import {
  DIESEL_AUTOIGNITION,
  PLANT_SECONDS,
  QUICK_IGNITION,
  RUB_START,
  compressedAirTemperature,
  machineStep,
  plantState,
  ratioToReach,
  rubbingPiston,
  steamAtEntropy,
} from "@/lib/physics/thermodynamics/dictionary-m3-2";
import { adiabaticFinalTemperature, R_GAS } from "@/lib/physics/thermodynamics/processes";
import { rankineCycle, saturation } from "@/lib/physics/thermodynamics/steam";

describe("rubbing piston", () => {
  it("is isentropic with no rubbing and like a free expansion with nothing delivered", () => {
    const ideal = rubbingPiston(1, 2);
    expect(ideal.T).toBeCloseTo(adiabaticFinalTemperature(RUB_START.T, 0.01, 0.02, 1.4), 9);
    expect(ideal.dS).toBeCloseTo(0, 12);
    const free = rubbingPiston(0, 2);
    expect(free).toMatchObject({ T: 300, W: 0 });
    expect(free.dS).toBeCloseTo(5.763, 3);
  });
  it("gives the entropy that the end state requires", () => {
    const r = rubbingPiston(0.6, 2.5);
    expect(r.dS).toBeCloseTo(2.5 * R_GAS * Math.log(r.T / 300) + R_GAS * Math.log(2.5), 6);
  });
});

describe("compressor and turbine", () => {
  it("keeps the entropy only when perfect", () => {
    for (const m of ["turbine", "compressor"] as const) {
      expect(machineStep(m, 10, 1).dS).toBeCloseTo(0, 9);
      expect(machineStep(m, 10, 0.85).dS).toBeGreaterThan(0);
    }
  });
  it("agrees with a hand calculation at 10:1", () => {
    // 300 · 10^(2/7) = 579.2 K; 1200 / 10^(2/7) = 621.5 K; c_P = 1004.6 J/(kg·K).
    const c = machineStep("compressor", 10, 0.85);
    expect(c.T2s).toBeCloseTo(579.2, 1);
    expect(c.T2).toBeCloseTo(628.5, 1);
    expect(c.idealWork / c.work).toBeCloseTo(0.85, 9);
    const t = machineStep("turbine", 10, 0.85);
    expect(t.T2s).toBeCloseTo(621.5, 1);
    expect(t.work / t.idealWork).toBeCloseTo(0.85, 9);
  });
});

describe("compression ignition", () => {
  it("matches the compressed charge of the engine cycles", () => {
    expect(compressedAirTemperature(300, 10)).toBeCloseTo(ottoCycle(10, 800).states[1].T, 6);
  });
  it("inverts, and cold leaking engines need far more", () => {
    expect(compressedAirTemperature(293.15, ratioToReach(QUICK_IGNITION, 293.15))).toBeCloseTo(QUICK_IGNITION, 6);
    expect(ratioToReach(QUICK_IGNITION, 293.15)).toBeCloseTo(14.2, 1);
    expect(ratioToReach(DIESEL_AUTOIGNITION, 293.15)).toBeCloseTo(3.5, 1);
    expect(ratioToReach(QUICK_IGNITION, 253.15, 1.3)).toBeGreaterThan(50);
  });
});

describe("a kilogram of water in a steam plant", () => {
  const cycle = rankineCycle({ boilerP: 1e7, steamT: 773.15, condenserT: 318.15 });
  it("meets the corners of the cycle and closes the energy account", () => {
    expect(plantState(cycle, 8.9999).T).toBeCloseTo(773.15, 0);
    expect(plantState(cycle, 9).P).toBeCloseTo(1e7, -4);
    expect(plantState(cycle, 11.9999).T).toBeCloseTo(318.15, 1);
    const end = plantState(cycle, PLANT_SECONDS);
    expect(end.heatIn - end.work - end.heatOut).toBeCloseTo(0, 3);
    expect(end.form).toBe("water");
    expect(end.T).toBeCloseTo(318.15, 1);
  });
  it("boils at one temperature and expands at one entropy", () => {
    const a = plantState(cycle, 5.5);
    expect(a.form).toBe("mixture");
    expect(a.T).toBeCloseTo(cycle.boilT, 6);
    expect(steamAtEntropy(1e6, saturation(453.03).sVapour).vapour).toBeCloseTo(1, 2);
  });
  it("never jumps", () => {
    let last = plantState(cycle, 0);
    for (let t = 0.02; t <= PLANT_SECONDS; t += 0.02) {
      const s = plantState(cycle, t);
      expect(Math.abs(s.T - last.T)).toBeLessThan(10);
      last = s;
    }
  });
});
