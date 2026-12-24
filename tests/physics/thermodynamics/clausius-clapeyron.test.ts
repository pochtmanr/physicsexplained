import { describe, expect, it } from "vitest";
import {
  BOILING_SITES,
  CO2_MODEL,
  DV_FUS_WATER_MOLAR,
  L_VAP_WATER_MOLAR,
  P_ATM,
  T_BOIL_WATER,
  WATER_MODEL,
  boilingTemperature,
  boilingTemperatureAtElevation,
  classifyState,
  coexistenceCurve,
  coexistenceSlope,
  iceMeltingTemperature,
  pressureAtElevation,
  vaporPressure,
  waterFusionSlope,
} from "@/lib/physics/thermodynamics/clausius-clapeyron";

describe("coexistenceSlope", () => {
  it("is positive when the substance expands across the boundary", () => {
    expect(coexistenceSlope(40_650, 373.15, 0.03)).toBeGreaterThan(0);
  });

  it("is negative when ΔV < 0 — the water anomaly", () => {
    expect(coexistenceSlope(6010, 273.16, DV_FUS_WATER_MOLAR)).toBeLessThan(0);
  });

  it("scales as L/(TΔV)", () => {
    const base = coexistenceSlope(1000, 100, 2);
    expect(base).toBeCloseTo(5, 10);
    expect(coexistenceSlope(2000, 100, 2)).toBeCloseTo(2 * base, 10);
    expect(coexistenceSlope(1000, 200, 2)).toBeCloseTo(base / 2, 10);
  });

  it("rejects a non-positive temperature or a zero volume change", () => {
    expect(() => coexistenceSlope(1000, 0, 1)).toThrow(RangeError);
    expect(() => coexistenceSlope(1000, -5, 1)).toThrow(RangeError);
    expect(() => coexistenceSlope(1000, 300, 0)).toThrow(RangeError);
  });
});

describe("waterFusionSlope", () => {
  it("is about −1.35×10⁷ Pa/K at the triple point", () => {
    const slope = waterFusionSlope();
    expect(slope).toBeLessThan(0);
    expect(slope).toBeGreaterThan(-1.4e7);
    expect(slope).toBeLessThan(-1.3e7);
  });

  it("means ~135 atm are needed to drop the melting point one kelvin", () => {
    // ΔP for ΔT = −1 K, expressed in atmospheres.
    const deltaPAtm = Math.abs(waterFusionSlope()) / P_ATM;
    expect(deltaPAtm).toBeGreaterThan(120);
    expect(deltaPAtm).toBeLessThan(150);
  });
});

describe("iceMeltingTemperature", () => {
  it("returns the triple point at the triple-point pressure", () => {
    expect(iceMeltingTemperature(611.657)).toBeCloseTo(273.16, 6);
  });

  it("falls below 273.16 K as pressure rises — pressure melts ice", () => {
    expect(iceMeltingTemperature(P_ATM)).toBeLessThan(273.16);
    expect(iceMeltingTemperature(100 * P_ATM)).toBeLessThan(
      iceMeltingTemperature(P_ATM),
    );
  });

  it("depresses the melting point by well under a kelvin at 1 atm", () => {
    // The classic skating over-claim: 1 atm buys only ~0.0075 K.
    expect(273.16 - iceMeltingTemperature(P_ATM)).toBeLessThan(0.05);
  });
});

describe("vaporPressure", () => {
  it("reproduces the anchor exactly", () => {
    expect(vaporPressure(T_BOIL_WATER)).toBeCloseTo(P_ATM, 6);
  });

  it("rises monotonically and steeply with temperature", () => {
    const p1 = vaporPressure(300);
    const p2 = vaporPressure(330);
    const p3 = vaporPressure(360);
    expect(p1).toBeLessThan(p2);
    expect(p2).toBeLessThan(p3);
    // exponential, not linear: the second 30 K adds far more than the first
    expect(p3 - p2).toBeGreaterThan(p2 - p1);
  });

  it("puts water's room-temperature vapour pressure near 3.5 kPa", () => {
    // The measured value at 298 K is ~3.17 kPa; the constant-L model is close.
    const p = vaporPressure(298.15);
    expect(p).toBeGreaterThan(2_000);
    expect(p).toBeLessThan(5_000);
  });

  it("rejects a non-positive temperature", () => {
    expect(() => vaporPressure(0)).toThrow(RangeError);
    expect(() => vaporPressure(-10)).toThrow(RangeError);
  });
});

describe("boilingTemperature", () => {
  it("gives 373.15 K at 1 atm", () => {
    expect(boilingTemperature(P_ATM)).toBeCloseTo(T_BOIL_WATER, 6);
  });

  it("inverts vaporPressure", () => {
    for (const T of [280, 310, 350, 373.15, 400, 440]) {
      expect(boilingTemperature(vaporPressure(T))).toBeCloseTo(T, 6);
    }
  });

  it("rises with pressure — the pressure cooker", () => {
    // A domestic cooker holds ~2 atm and should reach ~120 °C.
    const T = boilingTemperature(2 * P_ATM);
    expect(T - 273.15).toBeGreaterThan(115);
    expect(T - 273.15).toBeLessThan(125);
  });

  it("rejects a non-positive pressure", () => {
    expect(() => boilingTemperature(0)).toThrow(RangeError);
    expect(() => boilingTemperature(-1)).toThrow(RangeError);
  });

  it("honours a different substance's latent heat", () => {
    // Halving L makes the vapour pressure curve shallower, so a given
    // sub-atmospheric pressure corresponds to a lower boiling point.
    const weak = boilingTemperature(0.5 * P_ATM, L_VAP_WATER_MOLAR / 2);
    const strong = boilingTemperature(0.5 * P_ATM, L_VAP_WATER_MOLAR);
    expect(weak).toBeLessThan(strong);
  });
});

describe("pressureAtElevation", () => {
  it("is 1 atm at sea level", () => {
    expect(pressureAtElevation(0)).toBeCloseTo(P_ATM, 6);
  });

  it("falls with altitude and rises below sea level", () => {
    expect(pressureAtElevation(8848)).toBeLessThan(pressureAtElevation(0));
    expect(pressureAtElevation(-430)).toBeGreaterThan(pressureAtElevation(0));
  });

  it("puts Everest's summit near a third of an atmosphere", () => {
    const ratio = pressureAtElevation(8848) / P_ATM;
    expect(ratio).toBeGreaterThan(0.28);
    expect(ratio).toBeLessThan(0.35);
  });
});

describe("boilingTemperatureAtElevation", () => {
  it("reproduces the FIG.22b landmarks", () => {
    const c = (m: number) => boilingTemperatureAtElevation(m) - 273.15;
    expect(c(0)).toBeCloseTo(100, 1);
    expect(c(8848)).toBeGreaterThan(66); // Everest ≈ 70 °C
    expect(c(8848)).toBeLessThan(73);
    expect(c(-430)).toBeGreaterThan(101); // Dead Sea ≈ 101.5 °C
    expect(c(-430)).toBeLessThan(102);
  });

  it("decreases monotonically with elevation across every plotted site", () => {
    const temps = BOILING_SITES.map((s) =>
      boilingTemperatureAtElevation(s.elevationM),
    );
    for (let i = 1; i < temps.length; i++) {
      expect(temps[i]).toBeGreaterThan(temps[i - 1]);
    }
  });
});

describe("coexistenceCurve", () => {
  it("runs the vaporisation branch from the triple to the critical point", () => {
    const curve = coexistenceCurve(WATER_MODEL, "vaporization", 50);
    expect(curve).toHaveLength(50);
    expect(curve[0].tempK).toBeCloseTo(WATER_MODEL.diagram.triplePoint.tempK, 6);
    expect(curve[49].tempK).toBeCloseTo(
      WATER_MODEL.diagram.criticalPoint.tempK,
      6,
    );
    // pressure climbs all the way along
    for (let i = 1; i < curve.length; i++) {
      expect(curve[i].pressurePa).toBeGreaterThan(curve[i - 1].pressurePa);
    }
  });

  it("makes sublimation steeper than vaporisation at the triple point", () => {
    const tp = WATER_MODEL.diagram.triplePoint;
    const dT = 0.5;
    const vapSlope =
      (vaporPressure(
        tp.tempK + dT,
        WATER_MODEL.latentVaporMolar,
        tp.tempK,
        tp.pressurePa,
      ) -
        tp.pressurePa) /
      dT;
    const subSlope =
      (vaporPressure(
        tp.tempK + dT,
        WATER_MODEL.latentSublimationMolar,
        tp.tempK,
        tp.pressurePa,
      ) -
        tp.pressurePa) /
      dT;
    expect(subSlope).toBeGreaterThan(vapSlope);
  });

  it("leans water's melting line left and CO₂'s right", () => {
    const water = coexistenceCurve(WATER_MODEL, "fusion", 20);
    const co2 = coexistenceCurve(CO2_MODEL, "fusion", 20);
    // pressure rises along both
    expect(water[19].pressurePa).toBeGreaterThan(water[0].pressurePa);
    expect(co2[19].pressurePa).toBeGreaterThan(co2[0].pressurePa);
    // ...but water gets COLDER as it is squeezed, and CO₂ gets warmer
    expect(water[19].tempK).toBeLessThan(water[0].tempK);
    expect(co2[19].tempK).toBeGreaterThan(co2[0].tempK);
  });

  it("rejects fewer than two samples", () => {
    expect(() => coexistenceCurve(WATER_MODEL, "fusion", 1)).toThrow(RangeError);
  });
});

describe("classifyState", () => {
  it("calls room-temperature water at 1 atm a liquid", () => {
    expect(classifyState(WATER_MODEL, { tempK: 298, pressurePa: P_ATM })).toBe(
      "liquid",
    );
  });

  it("calls a warm near-vacuum a vapour", () => {
    expect(classifyState(WATER_MODEL, { tempK: 298, pressurePa: 100 })).toBe(
      "vapor",
    );
  });

  it("calls sub-freezing water at 1 atm a solid", () => {
    expect(classifyState(WATER_MODEL, { tempK: 250, pressurePa: P_ATM })).toBe(
      "solid",
    );
  });

  it("identifies the supercritical region past both critical coordinates", () => {
    expect(
      classifyState(WATER_MODEL, { tempK: 700, pressurePa: 30e6 }),
    ).toBe("supercritical");
  });

  it("calls CO₂ at room temperature and 1 atm a gas — dry ice has no liquid", () => {
    // CO₂'s triple point sits at 5.2 atm, so a 1 atm isobar never crosses a
    // liquid field at all: solid goes straight to gas. Dry ice sublimes at
    // 194.7 K, so 1 atm is solid just below that line and vapour just above it.
    expect(classifyState(CO2_MODEL, { tempK: 298, pressurePa: P_ATM })).toBe(
      "vapor",
    );
    expect(classifyState(CO2_MODEL, { tempK: 190, pressurePa: P_ATM })).toBe(
      "solid",
    );
    expect(classifyState(CO2_MODEL, { tempK: 200, pressurePa: P_ATM })).toBe(
      "vapor",
    );
  });

  it("puts CO₂'s 1 atm sublimation point near the measured 194.7 K", () => {
    const tp = CO2_MODEL.diagram.triplePoint;
    const T = boilingTemperature(
      P_ATM,
      CO2_MODEL.latentSublimationMolar,
      tp.tempK,
      tp.pressurePa,
    );
    expect(T).toBeGreaterThan(192);
    expect(T).toBeLessThan(198);
  });

  it("agrees with the coexistence curve on both sides of the boundary", () => {
    const tp = WATER_MODEL.diagram.triplePoint;
    const T = 400;
    const pVap = vaporPressure(
      T,
      WATER_MODEL.latentVaporMolar,
      tp.tempK,
      tp.pressurePa,
    );
    expect(classifyState(WATER_MODEL, { tempK: T, pressurePa: pVap * 1.05 })).toBe(
      "liquid",
    );
    expect(classifyState(WATER_MODEL, { tempK: T, pressurePa: pVap * 0.95 })).toBe(
      "vapor",
    );
  });
});
