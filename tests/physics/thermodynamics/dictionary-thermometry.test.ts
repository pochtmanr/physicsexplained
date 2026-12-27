import { describe, expect, it } from "vitest";
import {
  STEAM_POINT_K,
  THERMOMETER_GASES,
  TRIPLE_POINT_WATER_K,
  ZEROTH_LAW_DEFAULTS,
  gasThermometerReading,
  platinumResistance,
  sensorOwnScale,
  thermistorResistance,
  twoPointReading,
  typeKVoltage,
  virialDensity,
  virialPressure,
  zerothLawAt,
  zerothLawReadings,
  type ThermometerGasKey,
  type ZerothLawSetup,
} from "@/lib/physics/thermodynamics/dictionary-thermometry";

const GASES = Object.keys(THERMOMETER_GASES) as ThermometerGasKey[];

describe("gas thermometer with a real gas", () => {
  it("reproduces the density NIST gives for nitrogen at 273.16 K and 0.1 MPa", () => {
    // NIST Chemistry WebBook: 44.0496 mol/m³.
    expect(virialDensity(1e5, TRIPLE_POINT_WATER_K, THERMOMETER_GASES.nitrogen.bTriple)).toBeCloseTo(44.0496, 2);
  });

  it("inverts the virial pressure", () => {
    const rho = virialDensity(8e4, 300, -2e-5);
    expect(virialPressure(rho, 300, -2e-5)).toBeCloseTo(8e4, 6);
    expect(virialDensity(8e4, 300, 0)).toBeCloseTo(8e4 / (8.314462618 * 300), 10);
  });

  it("reads high or low by an amount proportional to the filling pressure", () => {
    // Hand calculation for nitrogen at 100 kPa: ρ = 44.05 mol/m³,
    // (1 + 6.5e-6 ρ)/(1 − 10.1e-6 ρ) = 1.000732, so +0.27 K.
    const n2 = gasThermometerReading("nitrogen", 1e5);
    expect(n2.error).toBeCloseTo(0.273, 2);
    expect(gasThermometerReading("oxygen", 1e5).error).toBeCloseTo(0.296, 2);
    expect(gasThermometerReading("hydrogen", 1e5).error).toBeCloseTo(0.026, 2);
    expect(gasThermometerReading("helium", 1e5).error).toBeCloseTo(-0.0066, 3);
    expect(gasThermometerReading("nitrogen", 5e4).error / n2.error).toBeCloseTo(0.5, 2);
  });

  it("gives the same reading for every gas as the filling goes to zero", () => {
    for (const gas of GASES) {
      expect(gasThermometerReading(gas, 1).reading).toBeCloseTo(STEAM_POINT_K, 4);
    }
  });

  it("rejects an empty bulb", () => {
    expect(() => gasThermometerReading("helium", 0)).toThrow(RangeError);
  });
});

describe("thermometers marked at two points", () => {
  it("matches the standard tables", () => {
    expect(platinumResistance(0)).toBe(100);
    expect(platinumResistance(100)).toBeCloseTo(138.5055, 4); // IEC 60751
    expect(platinumResistance(50)).toBeCloseTo(119.397, 3);
    // NIST ITS-90 table for type K, mV.
    expect(typeKVoltage(0)).toBeCloseTo(0, 3);
    expect(typeKVoltage(50)).toBeCloseTo(2.023, 3);
    expect(typeKVoltage(100)).toBeCloseTo(4.096, 3);
    expect(typeKVoltage(1000)).toBeCloseTo(41.276, 3);
    expect(thermistorResistance(25)).toBeCloseTo(10_000, 6);
    expect(thermistorResistance(0) / 1000).toBeCloseTo(33.62, 1);
    expect(thermistorResistance(100) / 1000).toBeCloseTo(0.6975, 3);
  });

  it("agrees at the fixed points by construction and disagrees between them", () => {
    for (const sensor of ["platinum", "thermocouple", "thermistor"] as const) {
      expect(sensorOwnScale(sensor, 0)).toBeCloseTo(0, 9);
      expect(sensorOwnScale(sensor, 100)).toBeCloseTo(100, 9);
    }
    expect(sensorOwnScale("platinum", 50)).toBeCloseTo(50.37, 2);
    expect(sensorOwnScale("thermocouple", 50)).toBeCloseTo(49.39, 1);
    expect(sensorOwnScale("thermistor", 50)).toBeCloseTo(91.2, 1);
    expect(twoPointReading(5, 0, 10)).toBe(50);
    expect(() => twoPointReading(1, 2, 2)).toThrow(RangeError);
  });
});

describe("the zeroth law as a prediction", () => {
  const setup = (startA: number, startB: number, capacityThermometer: number): ZerothLawSetup => ({
    ...ZEROTH_LAW_DEFAULTS,
    startA,
    startB,
    capacityThermometer,
  });

  it("gives equal readings and no flow for bodies at one temperature, with a light thermometer", () => {
    const r = zerothLawReadings(setup(60, 60, 1));
    // A is cooled by 40 K × 1/401 = 0.10 K by the thermometer; B hardly at all.
    expect(r.onA).toBeCloseTo(59.9, 1);
    expect(r.onB).toBeCloseTo(60.0, 1);
    expect(Math.abs(r.firstFlow)).toBeLessThan(1);
  });

  it("predicts the flow from the difference of the readings", () => {
    const r = zerothLawReadings(setup(70, 30, 5));
    // A: (400·70 + 5·20)/405 = 69.38; B: (400·30 + 5·69.38)/405 = 30.49.
    expect(r.onA).toBeCloseTo(69.38, 2);
    expect(r.onB).toBeCloseTo(30.49, 2);
    expect(r.firstFlow).toBeCloseTo(8 * (r.onA - r.onB), 1);
  });

  it("shows a heavy thermometer changing what it measures", () => {
    const r = zerothLawReadings(setup(60, 60, 100));
    expect(r.onA).toBeCloseTo(52, 0); // (400·60 + 100·20)/500
    expect(r.onB).toBeCloseTo(58.4, 0);
    expect(r.firstFlow).toBeLessThan(-40); // B is now the hotter body
  });

  it("conserves energy through all three stages and is continuous at the joins", () => {
    const s = setup(80, 25, 20);
    const energy = (t: number) => {
      const x = zerothLawAt(s, t);
      return 400 * (x.tA + x.tB) + 20 * x.tC;
    };
    for (const t of [0, 50, 100, 150, 200, 260, 400]) expect(energy(t)).toBeCloseTo(energy(0), 6);
    for (const join of [100, 200]) {
      const before = zerothLawAt(s, join - 1e-9);
      const after = zerothLawAt(s, join + 1e-9);
      expect(after.tA).toBeCloseTo(before.tA, 6);
      expect(after.tB).toBeCloseTo(before.tB, 6);
      expect(after.tC).toBeCloseTo(before.tC, 6);
    }
    const end = zerothLawAt(s, 2000);
    expect(end.phase).toBe(3);
    expect(end.tA).toBeCloseTo(end.tB, 6);
    expect(end.flowAB).toBeCloseTo(0, 6);
  });
});
