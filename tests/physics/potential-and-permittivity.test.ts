import { describe, expect, it } from "vitest";
import { EPSILON_0, SPEED_OF_LIGHT } from "@/lib/physics/constants";
import {
  JUNCTION_ICR, UNIT_RATIOS, chargeEnergy, feetDistances, groundPotential, josephsonStep, junctionVoltage,
  liftHeight, permittivityFromSpeed, plateChargeDensity, waterPermittivity, waterStaticKappa,
} from "@/lib/physics/potential-and-permittivity";

describe("the volt", () => {
  it("one coulomb across 1.5 V lifts 1 kg by 15 cm", () => {
    expect(chargeEnergy(1, 1.5)).toBe(1.5);
    expect(liftHeight(1.5, 1)).toBeCloseTo(0.153, 3);
  });
  it("Josephson step: 1 GHz over 483 597.8484 GHz/V", () => {
    expect(1e9 / josephsonStep(1e9) / 1e9).toBeCloseTo(483597.8484, 3);
    expect(josephsonStep(70e9)).toBeCloseTo(144.75e-6, 8);
  });
  it("the junction locks to whole steps", () => {
    const step = josephsonStep(70e9);
    expect(junctionVoltage(0, 70e9)).toBeCloseTo(0, 9);
    for (const i of [1.1, 1.4, 1.7]) expect(junctionVoltage(i, 70e9) / step).toBeCloseTo(1, 3);
    expect(junctionVoltage(2.6, 70e9) / step).toBeCloseTo(2, 3);
  });
  it("without microwaves it follows √(i² − 1)", () => {
    expect(junctionVoltage(0.9, 70e9, 0)).toBeCloseTo(0, 8);
    expect(junctionVoltage(2, 70e9, 0) / JUNCTION_ICR).toBeCloseTo(Math.sqrt(3), 1);
  });
});

describe("step voltage", () => {
  it("falls as 1/r and vanishes along an equipotential", () => {
    expect(groundPotential(100, 100, 1)).toBeCloseTo(1591.5, 1);
    expect(groundPotential(100, 100, 2)).toBeCloseTo(795.8, 1);
    const across = feetDistances(3, 0.8, Math.PI / 2);
    expect(across[0]).toBeCloseTo(across[1], 12);
    const [near, far] = feetDistances(3, 0.8, 0);
    expect([near, far]).toEqual([2.6, 3.4]);
  });
});

describe("permittivity", () => {
  it("charge per area for a field", () => {
    expect(plateChargeDensity(1e6, 1)).toBeCloseTo(8.854e-6, 9);
    expect(plateChargeDensity(1e6, 6)).toBeCloseTo(53.1e-6, 7);
  });
  it("the speed of light gives ε₀ back", () => {
    expect(permittivityFromSpeed(SPEED_OF_LIGHT) / EPSILON_0).toBeCloseTo(1, 8);
    expect(permittivityFromSpeed(UNIT_RATIOS.weber.speed) / EPSILON_0).toBeCloseTo(0.931, 3);
  });
});

describe("water", () => {
  it("static values of Malmberg and Maryott", () => {
    expect(waterStaticKappa(0)).toBeCloseTo(87.74, 2);
    expect(waterStaticKappa(25)).toBeCloseTo(78.3, 1);
    expect(waterStaticKappa(100)).toBeCloseTo(55.7, 1);
  });
  it("the two fits agree at low frequency", () => {
    for (const t of [0, 10, 20, 30, 40]) {
      expect(Math.abs(waterPermittivity(1e6, t).real - waterStaticKappa(t))).toBeLessThan(0.3);
    }
  });
  it("at 25 °C the loss peaks near 19 GHz and the constant has fallen by half", () => {
    const at = (f: number) => waterPermittivity(f, 25);
    expect(at(19.3e9).loss).toBeGreaterThan(at(12e9).loss);
    expect(at(19.3e9).loss).toBeGreaterThan(at(30e9).loss);
    expect(at(19.3e9).real).toBeCloseTo(41.8, 0);
    expect(at(2.45e9).real).toBeGreaterThan(76);
    expect(at(200e9).real).toBeLessThan(7);
  });
});
