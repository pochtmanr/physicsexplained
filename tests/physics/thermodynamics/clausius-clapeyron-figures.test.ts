import { describe, expect, it } from "vitest";
import { P_ATM, coexistenceSlope } from "@/lib/physics/thermodynamics/clausius-clapeyron";
import {
  BOILING_RANGE,
  ICE_MELTING,
  boilingTransition,
  coldestPressureMelt,
  contactPressure,
  iceHardness,
  meltingPointUnder,
  pressureToMelt,
  skateState,
} from "@/lib/physics/thermodynamics/clausius-clapeyron-figures";
import { meltingSlope, vapourPressure, type Substance } from "@/lib/physics/thermodynamics/phase-diagram";

const curveSlope = (s: Substance, T: number) => (vapourPressure(s, T + 0.01) - vapourPressure(s, T - 0.01)) / 0.02;

describe("latent heat and volume change along the boiling line", () => {
  it("gives the steam-table values for water at 100 °C", () => {
    const t = boilingTransition("water", 373.124);
    expect(t.latent / 1000).toBeCloseTo(2256.5, -0.5);
    expect(t.deltaV).toBeCloseTo(1.672, 1);
  });

  it.each(["water", "co2"] as const)("reproduces the slope of the measured curve of %s to 1 percent", (s) => {
    const [lo, hi] = BOILING_RANGE[s];
    for (let T = lo + 0.5; T <= hi; T += 0.7) {
      const { latent, deltaV } = boilingTransition(s, T);
      const ratio = coexistenceSlope(latent, T, deltaV) / curveSlope(s, T);
      expect(Math.abs(ratio - 1), `${s} ${T}`).toBeLessThan(0.01);
    }
  });

  it("falls towards zero at the critical point", () => {
    expect(boilingTransition("water", 630).latent).toBeLessThan(0.4 * boilingTransition("water", 373).latent);
  });
});

describe("melting of ice", () => {
  it("gives −13.5 MPa/K from the latent heat and the shrinkage, as the measured line does", () => {
    const slope = coexistenceSlope(ICE_MELTING.latent, 273.16, ICE_MELTING.deltaV) / 1e6;
    expect(slope).toBeCloseTo(-13.5, 1);
    expect(meltingSlope("water", 273.16) / 1e6).toBeCloseTo(-13.5, 1);
  });
});

describe("a skate on ice", () => {
  it("presses with 3.4 MPa for 70 kg on 2 cm², which lowers melting by a quarter of a kelvin", () => {
    expect(contactPressure(70, 2e-4) / 1e6).toBeCloseTo(3.43, 2);
    expect(contactPressure(70, 2e-4) / P_ATM).toBeCloseTo(33.9, 1);
    expect(meltingPointUnder(contactPressure(70, 2e-4)) - meltingPointUnder(0)).toBeCloseTo(-0.257, 2);
  });

  it("needs about 60 MPa at −5 °C and 110 MPa at −10 °C, and no pressure works at −25 °C", () => {
    expect(pressureToMelt(-5)! / 1e6).toBeCloseTo(59.9, 0);
    expect(pressureToMelt(-10)! / 1e6).toBeCloseTo(110, 0);
    expect(pressureToMelt(-25)).toBeNull();
    expect(pressureToMelt(0)!).toBeLessThan(0.05e6);
    expect(pressureToMelt(1)).toBe(0);
  });

  it("never presses harder than the ice can bear", () => {
    expect(iceHardness(-5)).toBeCloseTo(17.7e6, 0);
    const s = skateState(70, 1e-5, -5);
    expect(s.yields).toBe(true);
    expect(s.pressure).toBe(s.hardness);
    expect(contactPressure(70, s.area)).toBeCloseTo(s.hardness, 0);
    expect(s.meltsAt).toBeCloseTo(-1.36, 1);
    expect(skateState(70, 2e-4, -5).yields).toBe(false);
  });

  it("can melt ice by pressure alone only down to about −1.2 °C", () => {
    expect(coldestPressureMelt()).toBeCloseTo(-1.2, 1);
  });
});
