import { describe, expect, it } from "vitest";
import {
  CD,
  finalHeight,
  flaskAt,
  gammaFromHeights,
  gammaFromPressures,
  ventedTemperature,
} from "@/lib/physics/thermodynamics/clement-desormes";
import { GAMMA_GASES, gammaAt } from "@/lib/physics/thermodynamics/gas-gamma";
import { PUMP, pumpStateAt, pumpStroke, sealedTemperature } from "@/lib/physics/thermodynamics/pump-stroke";

const last = (duration: number) => pumpStroke(duration).at(-1)!;

describe("pump stroke", () => {
  it("tends to PVᵞ = const for a quick stroke and to PV = const for a slow one", () => {
    const quick = last(0.001);
    expect(quick.temperature).toBeCloseTo(sealedTemperature(PUMP.ratio), 0);
    expect(quick.pressure / (PUMP.p0 * PUMP.ratio ** PUMP.gamma)).toBeCloseTo(1, 2);
    expect(quick.escaped).toBeLessThan(0.001);
    const slow = last(2000);
    expect(slow.temperature - PUMP.room).toBeLessThan(0.2);
    expect(slow.pressure / (PUMP.p0 * PUMP.ratio)).toBeCloseTo(1, 3);
    expect(slow.escaped).toBeGreaterThan(0.998);
  });

  it("gives the numbers quoted in the article and the guide", () => {
    expect(sealedTemperature(PUMP.ratio) - 273.15).toBeCloseTo(196.6, 1);
    expect(last(0.1).temperature - 273.15).toBeCloseTo(189, 0);
    expect(last(1).temperature - 273.15).toBeCloseTo(139, 0);
    expect(last(30).temperature - 273.15).toBeCloseTo(30, 0);
    expect(last(0.1).escaped).toBeCloseTo(0.036, 3);
    expect(last(1).escaped).toBeCloseTo(0.29, 2);
    expect(last(30).escaped).toBeCloseTo(0.94, 2);
  });

  it("agrees with the work done, ∫ P dV", () => {
    const path = pumpStroke(1, 2000);
    let work = 0; // in units of p₀V₁
    for (let i = 1; i < path.length; i++) {
      const [a, b] = [path[i - 1], path[i]];
      work += ((a.pressure + b.pressure) / 2 / PUMP.p0) * (1 / a.ratio - 1 / b.ratio);
    }
    const end = path.at(-1)!;
    const stored = (end.temperature / PUMP.room - 1) / (PUMP.gamma - 1);
    expect(1 - stored / work).toBeCloseTo(end.escaped, 4);
  });

  it("interpolates between the stored states", () => {
    const path = pumpStroke(1);
    expect(pumpStateAt(path, 0).temperature).toBe(PUMP.room);
    expect(pumpStateAt(path, 1).temperature).toBeCloseTo(path.at(-1)!.temperature, 9);
    expect(pumpStateAt(path, 1).ratio).toBeCloseTo(PUMP.ratio, 9);
  });
});

describe("Clément–Desormes", () => {
  it.each([1.289, 1.4, 5 / 3])("gives back γ = %f when the valve is shut at once", (gamma) => {
    const h2 = finalHeight(20, gamma, CD.vent);
    expect(gammaFromPressures(20, h2)).toBeCloseTo(gamma, 9);
    expect(Math.abs(gammaFromHeights(20, h2) - gamma)).toBeLessThan(0.01);
  });

  it("gives a γ that is too small when the valve stays open", () => {
    expect(gammaFromHeights(20, finalHeight(20, 1.4, 5))).toBeCloseTo(1.21, 2);
    expect(finalHeight(20, 1.4, 1e4)).toBeCloseTo(0, 6);
  });

  it("runs through the steps without a jump", () => {
    const run = (t: number) => flaskAt(t, 20, 1.4, 0.2);
    expect(run(0).height).toBe(20);
    expect(run(CD.wait + CD.vent - 1e-6).height).toBeCloseTo(0, 3);
    expect(run(CD.wait + CD.vent + 1e-6).height).toBeCloseTo(0, 3);
    expect(run(CD.wait + CD.vent + 1e-6).temperature).toBeCloseTo(ventedTemperature(20, 1.4), 3);
    expect(CD.room - ventedTemperature(20, 1.4)).toBeCloseTo(1.6, 1);
    expect(run(CD.end).height / finalHeight(20, 1.4, 0.2)).toBeGreaterThan(0.995);
  });
});

describe("γ against temperature", () => {
  // NIST-JANAF tables: C_p/(C_p − R) for the ideal gas
  it.each([
    ["nitrogen", 100, 1.4],
    ["nitrogen", 298.15, 1.3996],
    ["nitrogen", 1000, 1.341],
    ["nitrogen", 2000, 1.3006],
    ["carbonDioxide", 200, 1.3458],
    ["carbonDioxide", 298.15, 1.2886],
    ["carbonDioxide", 1000, 1.1808],
    ["hydrogen", 298.15, 1.4052],
    ["hydrogen", 1000, 1.3798],
  ] as const)("%s at %f K is close to the table", (gas, T, gamma) => {
    expect(Math.abs(gammaAt(gas, T) - gamma)).toBeLessThan(0.008);
  });

  it("lets hydrogen behave like a gas of single atoms when it is cold", () => {
    expect(gammaAt("hydrogen", 35)).toBeCloseTo(5 / 3, 3);
    expect(gammaAt("hydrogen", GAMMA_GASES.hydrogen.from)).toBeCloseTo(gammaAt("helium", 20), 4);
  });
});
