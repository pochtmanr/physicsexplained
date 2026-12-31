import { describe, expect, it } from "vitest";
import * as m from "@/lib/physics/thermodynamics/dictionary-m8a-3";

describe("cryogens", () => {
  it("boil away at published rates", () => {
    // A leak of one watt evaporates about 1.4 litres of liquid helium an hour.
    expect(m.boilOff("He", 1)).toBeCloseTo(1.404, 3);
    expect(m.boilOff("N₂", 1)).toBeCloseTo(0.0224, 4);
    expect(m.boilOff("He", 0)).toBe(0);
  });
  it("grow several hundred times on turning into gas", () => {
    // Liquid nitrogen: 1 to 694 at 20 °C.
    expect(m.gasFromLitre("N₂")).toBeGreaterThan(685);
    expect(m.gasFromLitre("N₂")).toBeLessThan(697);
  });
  it("need more power the colder they are", () => {
    expect(m.leastPower("He", 1)).toBeCloseTo(295.776 / 4.2238, 3);
    expect(m.leastPower("N₂", 1)).toBeCloseTo(2.878, 3);
  });
});

describe("helium mixtures", () => {
  it("part at the tricritical point and keep 6.6 % at absolute zero", () => {
    expect(m.diluteShare(0)).toBe(0.066);
    expect(m.richShare(0)).toBe(1);
    expect(m.diluteShare(0.867)).toBeCloseTo(0.674, 6);
    expect(m.richShare(0.8669)).toBeCloseTo(0.674, 3);
    // Chaudhry's table: 0.5 K gives 0.2241 and 0.9081.
    expect(m.diluteShare(0.5)).toBeCloseTo(0.2241, 3);
    expect(m.richShare(0.5)).toBeCloseTo(0.9081, 3);
    expect(m.diluteShare(0.1499)).toBeCloseTo(m.diluteShare(0.1501), 3);
    expect(m.lambdaTemperature(0)).toBeCloseTo(2.17, 1);
  });
  it("conserve helium-3 between the layers", () => {
    const s = m.mixtureAt(0.4, 0.3);
    expect(s.state).toBe("layers");
    expect(s.upperPart * s.upper + (1 - s.upperPart) * s.lower).toBeCloseTo(0.4, 10);
    expect(m.mixtureAt(0.05, 0).state).toBe("superfluid");
    expect(m.mixtureAt(0.5, 2).state).toBe("normal");
    expect(m.mixtureAt(0.2, 1).state).toBe("superfluid");
    expect(m.separationTemperature(0.05)).toBeNull();
    expect(m.separationTemperature(0.2241)).toBeCloseTo(0.5, 2);
  });
});

describe("dilution refrigerator", () => {
  it("cools as the square of the temperature", () => {
    expect(m.mixingPower(500e-6, 0.1)).toBeCloseTo(420e-6, 9);
    expect(m.mixingPower(500e-6, 0.01)).toBeCloseTo(4.2e-6, 9);
    expect(m.mixingTemperature(500e-6, 420e-6)).toBeCloseTo(0.1, 9);
    expect(m.mixingPower(500e-6, 0)).toBe(0);
  });
  it("gives the flow at the pump", () => {
    expect(m.flowInLitres(1 / 60)).toBeCloseTo(22.414, 2);
  });
});

describe("entropy as an area", () => {
  it("adds up to the slope and to the tabulated values", () => {
    for (const solid of m.AREA_SOLIDS) {
      let sum = 0;
      for (let T = 0.5; T < 298.15; T += 1) sum += m.heatOverTemperature(solid, T) * Math.min(1, 298.15 - T + 0.5);
      expect(Math.abs(sum / m.solidEntropy(solid, 298.15) - 1), solid).toBeLessThan(0.01);
    }
    expect(m.solidEntropy("copper", 298.15)).toBeCloseTo(33.16, 1);
    expect(m.solidEntropy("sulphur", 298.15)).toBeCloseTo(32.06, 1);
    expect(m.solidEntropy("quartz", 298.15)).toBeCloseTo(41.46, 1);
  });
  it("gives the heat of the tables", () => {
    // JANAF: H(298.15) − H(0) = 5.007 kJ/mol for copper; CODATA 4.412 for sulphur, 6.916 for quartz.
    expect(m.solidHeat("copper", 298.15) / 1000).toBeCloseTo(5.0, 1);
    expect(m.solidHeat("sulphur", 298.15) / 1000).toBeCloseTo(4.41, 1);
    expect(m.solidHeat("quartz", 298.15) / 1000).toBeCloseTo(6.92, 1);
    expect(m.solidHeat("copper", 0)).toBe(0);
  });
  it("vanishes at absolute zero, and the classical one does not", () => {
    expect(m.heatOverTemperature("copper", 0.5)).toBeLessThan(0.002);
    expect(m.classicalOverTemperature("copper", 1)).toBeCloseTo(24.94, 2);
  });
});

describe("Nernst's curves", () => {
  it("find the change point of sulphur from heat alone", () => {
    // Planck 1912: 369.5 K calculated, 368.4 measured.
    expect(m.changePoint()).toBeCloseTo(369.5, 1);
    expect(m.changeWork(m.changePoint())).toBeCloseTo(0, 6);
  });
  it("obey the Gibbs–Helmholtz equation for any entropy left over", () => {
    for (const left of [-0.3, 0, 0.6]) {
      const T = 250;
      const slope = (m.changeWork(T + 0.01, left) - m.changeWork(T - 0.01, left)) / 0.02;
      expect(m.changeWork(T, left) - T * slope).toBeCloseTo(m.changeHeat(T), 4);
      expect(-slope).toBeCloseTo(m.changeEntropy(T, left), 6);
      expect(m.changeWork(m.changePoint(left), left)).toBeCloseTo(0, 6);
    }
    expect(m.changePoint(0.3)).toBeLessThan(300);
    expect(m.changePoint(-0.3)).toBeGreaterThan(460);
  });
});
