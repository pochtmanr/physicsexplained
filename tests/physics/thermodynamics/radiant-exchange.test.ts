import { describe, expect, it } from "vitest";
import {
  RADIANT_SURFACES,
  absorbedFlux,
  balanceTemperature,
  emittedFlux,
  netFlux,
  peakWavelength,
  radiativeCoefficient,
} from "@/lib/physics/thermodynamics/radiant-exchange";
import { netRadiation } from "@/lib/physics/thermodynamics/heat-transfer";

describe("radiant exchange of one square metre", () => {
  it("gives the black-body values worked by hand", () => {
    // σ·300⁴ = 5.670374419e-8 × 8.1e9 = 459.3 W/m²
    expect(emittedFlux(1, 300)).toBeCloseTo(459.3, 1);
    expect(emittedFlux(1, 273.15)).toBeCloseTo(315.7, 1);
    expect(emittedFlux(1, 293.15)).toBeCloseTo(418.8, 1);
    expect(emittedFlux(1, 0)).toBe(0);
  });

  it("scales with emissivity and with the fourth power of temperature", () => {
    expect(emittedFlux(0.5, 300)).toBeCloseTo(emittedFlux(1, 300) / 2, 9);
    expect(emittedFlux(1, 600) / emittedFlux(1, 300)).toBeCloseTo(16, 9);
  });

  it("has no net flow at equal temperatures and changes sign below the surroundings", () => {
    expect(netFlux(0.9, 293.15, 293.15)).toBe(0);
    expect(netFlux(0.9, 283.15, 293.15)).toBeLessThan(0);
    expect(netFlux(0.9, 353.15, 293.15)).toBeCloseTo(emittedFlux(0.9, 353.15) - absorbedFlux(0.9, 293.15), 9);
  });

  it("agrees with the topic page's formula and the cup at 80 °C", () => {
    expect(netFlux(1, 353.15, 293.15)).toBeCloseTo(netRadiation(1, 1, 353.15, 293.15), 9);
    expect(netFlux(1, 353.15, 293.15)).toBeCloseTo(463.2, 1);
    // Skin at 33 °C, walls at 20 °C, ε = 0.98: 77.8 W/m².
    expect(netFlux(RADIANT_SURFACES.skin, 306.15, 293.15)).toBeCloseTo(77.8, 1);
  });

  it("puts the peak where Wien's law says", () => {
    expect(peakWavelength(300) * 1e6).toBeCloseTo(9.66, 2);
    expect(peakWavelength(5772) * 1e9).toBeCloseTo(502, 0);
    expect(() => peakWavelength(0)).toThrow();
  });

  it("finds the Earth's balance temperature of 255 K from 238 W/m²", () => {
    expect(balanceTemperature(1361 * 0.25 * 0.7)).toBeCloseTo(254.6, 1);
    expect(balanceTemperature(emittedFlux(0.5, 400), 0.5)).toBeCloseTo(400, 9);
  });

  it("linearises to 4εσT³", () => {
    expect(radiativeCoefficient(1, 293.15, 293.15)).toBeCloseTo(4 * 5.670374419e-8 * 293.15 ** 3, 9);
    expect(radiativeCoefficient(1, 293.15, 293.15)).toBeCloseTo(5.71, 2);
    expect(radiativeCoefficient(0.9, 353.15, 293.15) * 60).toBeCloseTo(netFlux(0.9, 353.15, 293.15), 6);
  });
});
