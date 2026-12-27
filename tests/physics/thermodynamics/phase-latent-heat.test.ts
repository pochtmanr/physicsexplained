import { describe, expect, it } from "vitest";
import {
  ATMOSPHERE_PA,
  ICE_IH_END_K,
  LINES,
  boilingTemperature,
  meltingPressure,
  meltingSlope,
  meltingTemperature,
  phaseAt,
  sublimationPressure,
  sublimationTemperature,
  vapourPressure,
} from "@/lib/physics/thermodynamics/phase-diagram";
import {
  BLACK_ICE_MINUTES,
  ICE_GLASS_RATE,
  L_FUSION_DEGREES_F,
  WATER_GLASS_RATE,
  blackLatentDegrees,
  degreesOfWaterToJoulesPerKg,
  frozenFraction,
  heatLeftToFreeze,
  heatingSeconds,
  iceGlassState,
  meltMinutes,
  warmUpMinutes,
  waterGlassTemperature,
} from "@/lib/physics/thermodynamics/latent-heat";
import { CO2, L_FUSION, L_VAPORISATION, WATER, heatingCurve, totalHeat } from "@/lib/physics/thermodynamics/phase-change";
import { vaporPressure, waterFusionSlope } from "@/lib/physics/thermodynamics/clausius-clapeyron";

const rel = (a: number, b: number) => Math.abs(a - b) / Math.abs(b);

describe("water's coexistence lines (IAPWS)", () => {
  it("passes through the triple point on all three lines", () => {
    expect(rel(vapourPressure("water", 273.16), 611.657)).toBeLessThan(1e-3);
    expect(rel(sublimationPressure("water", 273.16), 611.657)).toBeLessThan(1e-9);
    expect(rel(meltingPressure("water", 273.16), 611.657)).toBeLessThan(1e-9);
  });

  it("boils at 100 °C at one atmosphere", () => {
    const tb = boilingTemperature("water", ATMOSPHERE_PA)!;
    // IAPWS-95 gives 373.124 K (99.97 °C); the old two-point fit gave 107 °C.
    expect(tb).toBeGreaterThan(373.05);
    expect(tb).toBeLessThan(373.2);
    expect(rel(vapourPressure("water", 373.15), 101_418)).toBeLessThan(1e-3);
  });

  it("ends at the critical point, 647.096 K and 22.064 MPa", () => {
    expect(rel(vapourPressure("water", 647.096), 22.064e6)).toBeLessThan(1e-9);
    expect(boilingTemperature("water", 23e6)).toBeNull();
  });

  it("matches published vapour pressures in between", () => {
    // Steam-table values: 25 °C 3.170 kPa, 200 °C 1.5549 MPa, 300 °C 8.5879 MPa.
    expect(rel(vapourPressure("water", 298.15), 3170)).toBeLessThan(2e-3);
    expect(rel(vapourPressure("water", 473.15), 1.5549e6)).toBeLessThan(1e-3);
    expect(rel(vapourPressure("water", 573.15), 8.5879e6)).toBeLessThan(1e-3);
  });

  it("reproduces the IAPWS check values for sublimation and melting", () => {
    expect(rel(sublimationPressure("water", 230), 8.94735)).toBeLessThan(1e-5);
    expect(rel(meltingPressure("water", 260), 138.268e6)).toBeLessThan(1e-5);
  });

  it("has a melting line that falls at −13.5 MPa/K near 0 °C", () => {
    const slope = meltingSlope("water", 273.16);
    expect(slope).toBeLessThan(0);
    expect(rel(slope, -13.5e6)).toBeLessThan(0.04);
    // The Clausius–Clapeyron page computes the same slope from L and ΔV.
    expect(rel(slope, waterFusionSlope())).toBeLessThan(0.04);
  });

  it("melts at about 252 K under 200 MPa, not at 197 K", () => {
    const t = meltingTemperature("water", 200e6)!;
    expect(t).toBeGreaterThan(ICE_IH_END_K);
    expect(t).toBeLessThan(253.5);
    expect(meltingTemperature("water", 100)).toBeNull();
    expect(meltingTemperature("water", 250e6)).toBeNull();
  });

  it("agrees with the constant-L curve of clausius-clapeyron.ts near 100 °C", () => {
    for (const T of [353.15, 373.15, 393.15]) expect(rel(vapourPressure("water", T), vaporPressure(T))).toBeLessThan(0.02);
  });

  it("uses the charter's landmarks", () => {
    expect(LINES.water.tripleK).toBe(WATER.triplePoint.tempK);
    expect(LINES.water.triplePa).toBe(WATER.triplePoint.pressurePa);
    expect(LINES.water.criticalK).toBe(WATER.criticalPoint.tempK);
    expect(LINES.water.criticalPa).toBe(WATER.criticalPoint.pressurePa);
    expect(rel(LINES.co2.tripleK, CO2.triplePoint.tempK)).toBeLessThan(1e-3);
    expect(rel(LINES.co2.triplePa, CO2.triplePoint.pressurePa)).toBeLessThan(2e-3);
    expect(rel(LINES.co2.criticalPa, CO2.criticalPoint.pressurePa)).toBeLessThan(1e-3);
  });

  it("names the phase at familiar states", () => {
    expect(phaseAt("water", 298.15, ATMOSPHERE_PA)).toBe("liquid");
    expect(phaseAt("water", 263.15, ATMOSPHERE_PA)).toBe("solid");
    expect(phaseAt("water", 383.15, ATMOSPHERE_PA)).toBe("vapor");
    expect(phaseAt("water", 298.15, 1000)).toBe("vapor");
    expect(phaseAt("water", 250, 100)).toBe("solid");
    expect(phaseAt("water", 250, 10)).toBe("vapor");
    expect(phaseAt("water", 700, 30e6)).toBe("supercritical");
    expect(phaseAt("water", 700, 10e6)).toBe("vapor");
    // Ice at −10 °C melts when squeezed to 150 MPa.
    expect(phaseAt("water", 263.15, 150e6)).toBe("liquid");
  });
});

describe("carbon dioxide's coexistence lines (Span and Wagner)", () => {
  it("meets at the triple point", () => {
    expect(rel(vapourPressure("co2", 216.592), 0.51795e6)).toBeLessThan(2e-3);
    expect(rel(sublimationPressure("co2", 216.592), 0.51795e6)).toBeLessThan(1e-9);
  });

  it("sublimes at −78.5 °C at one atmosphere and has no liquid there", () => {
    const ts = sublimationTemperature("co2", ATMOSPHERE_PA)!;
    expect(Math.abs(ts - 194.69)).toBeLessThan(0.1);
    expect(boilingTemperature("co2", ATMOSPHERE_PA)).toBeNull();
    expect(phaseAt("co2", 190, ATMOSPHERE_PA)).toBe("solid");
    expect(phaseAt("co2", 200, ATMOSPHERE_PA)).toBe("vapor");
  });

  it("has a vapour pressure of 5.73 MPa at 20 °C", () => {
    expect(rel(vapourPressure("co2", 293.15), 5.729e6)).toBeLessThan(2e-3);
    expect(phaseAt("co2", 293.15, 6e6)).toBe("liquid");
    expect(phaseAt("co2", 310, 8e6)).toBe("supercritical");
  });

  it("has a melting line that rises, by about 4.7 MPa/K", () => {
    const slope = meltingSlope("co2", 216.592);
    expect(slope).toBeGreaterThan(4.4e6);
    expect(slope).toBeLessThan(5e6);
    const t = meltingTemperature("co2", 200e6)!;
    expect(rel(meltingPressure("co2", t), 200e6)).toBeLessThan(1e-9);
    expect(t).toBeGreaterThan(250);
    expect(t).toBeLessThan(256);
  });
});

describe("Black's two glasses", () => {
  it("reproduces his arithmetic: 21 × 7 − 8 = 139 degrees", () => {
    expect(blackLatentDegrees()).toBe(139);
    // 139 °F of water is about 77 cal/g, 323 kJ/kg: 3 % under 334.
    expect(rel(degreesOfWaterToJoulesPerKg(139), 323_250)).toBeLessThan(1e-3);
    expect(rel(degreesOfWaterToJoulesPerKg(139), L_FUSION)).toBeLessThan(0.04);
    expect(L_FUSION_DEGREES_F).toBeCloseTo(143.6, 1);
  });

  it("halves the water glass's gap to the room every half-hour", () => {
    expect(WATER_GLASS_RATE).toBeCloseTo(Math.LN2 / 30, 12);
    expect(waterGlassTemperature(0)).toBe(33);
    expect(waterGlassTemperature(30)).toBeCloseTo(40, 9);
    expect(waterGlassTemperature(60)).toBeCloseTo(43.5, 9);
    expect(waterGlassTemperature(1e4)).toBeCloseTo(47, 6);
  });

  it("melts and reaches 40 °F in ten and a half hours in his hall", () => {
    expect(meltMinutes(47) + warmUpMinutes(47)).toBeCloseTo(BLACK_ICE_MINUTES, 6);
    const end = iceGlassState(BLACK_ICE_MINUTES);
    expect(end.melted).toBe(1);
    expect(end.tempF).toBeCloseTo(40, 6);
    expect(end.heatDegrees).toBeCloseTo(L_FUSION_DEGREES_F + 8, 6);
    expect(ICE_GLASS_RATE / WATER_GLASS_RATE).toBeCloseTo(0.694, 2);
  });

  it("holds 32 °F while ice remains, and melts twice as fast in a room twice as far above freezing", () => {
    const mid = iceGlassState(300);
    expect(mid.tempF).toBe(32);
    expect(mid.melted).toBeCloseTo(300 / meltMinutes(47), 9);
    expect(meltMinutes(62)).toBeCloseTo(meltMinutes(47) / 2, 9);
    expect(iceGlassState(500, 32).melted).toBe(0);
  });
});

describe("supercooling and heating", () => {
  it("freezes one tenth at −8 °C and one eighth at −10 °C", () => {
    expect(frozenFraction(8)).toBeCloseTo(0.1003, 3);
    expect(frozenFraction(10)).toBeCloseTo(0.1253, 3);
    expect(frozenFraction(0)).toBe(0);
    expect(frozenFraction(200)).toBe(1);
    expect(heatLeftToFreeze(8)).toBeCloseTo(L_FUSION * (1 - frozenFraction(8)), 6);
  });

  it("times a 2 kW kettle: 1 kg boils away in about 19 minutes", () => {
    expect(heatingSeconds(L_VAPORISATION, 2000) / 60).toBeCloseTo(18.83, 2);
    const total = totalHeat(heatingCurve(1, -20, 130));
    expect(total / 1000).toBeCloseTo(3114.7, 1);
  });
});
