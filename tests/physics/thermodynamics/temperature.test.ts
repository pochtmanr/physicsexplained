import { describe, expect, it } from "vitest";
import {
  GLASS_BETA,
  LINEAR_EXPANSION,
  STANDARD_ATMOSPHERE,
  TEMPERATURE_LANDMARKS,
  THERMOMETER_LIQUIDS,
  THERMOSCOPE,
  contactFinalTemperature,
  contactPairAt,
  contactTimeConstant,
  gasThermometerZeroC,
  linearExpansion,
  thermometerRange,
  thermometerSensitivity,
  thermoscopeApparentTemperature,
  thermoscopeColumn,
  thermoscopeGasConstant,
  thermoscopeGasVolume,
  volumeExpansion,
  waterColumnPressure,
} from "@/lib/physics/thermodynamics/temperature";
import { celsiusToFahrenheit, kelvinToCelsius } from "@/lib/physics/thermodynamics/thermometry";

const P_REF = THERMOSCOPE.refPressure;

describe("air thermoscope", () => {
  it("stands at the reference height in the reference state", () => {
    const s = thermoscopeColumn(THERMOSCOPE, 293.15, P_REF);
    expect(s.height).toBeCloseTo(0.2, 9);
    expect(s.limit).toBeNull();
    // 20 cm of water is 1958 Pa
    expect(waterColumnPressure(0.2)).toBeCloseTo(1957.8, 0);
    expect(s.gasPressure).toBeCloseTo(P_REF - 1957.8, 0);
    expect(P_REF).toBe(101300);
    expect(STANDARD_ATMOSPHERE).toBe(101325);
  });

  it("obeys the gas law and the column balance at every setting", () => {
    const nR = thermoscopeGasConstant(THERMOSCOPE);
    for (const tC of [0, 13, 27, 40]) {
      for (const hPa of [970, 1000, 1040]) {
        const tK = tC + 273.15;
        const s = thermoscopeColumn(THERMOSCOPE, tK, hPa * 100);
        expect(s.limit).toBeNull();
        expect((s.gasPressure * thermoscopeGasVolume(THERMOSCOPE, s.height)) / tK).toBeCloseTo(nR, 9);
        expect(s.gasPressure + waterColumnPressure(s.height)).toBeCloseTo(hPa * 100, 6);
      }
    }
  });

  it("falls when the air warms and rises when the barometer rises", () => {
    const at = (tC: number, hPa: number) => thermoscopeColumn(THERMOSCOPE, tC + 273.15, hPa * 100).height;
    expect(at(30, 1013)).toBeLessThan(at(20, 1013));
    expect(at(20, 1040)).toBeGreaterThan(at(20, 1013));
    // hand estimate: dh/dT = (P/T) / (ρg + PA/V) ≈ 0.40 cm/K, dh/dP ≈ 0.117 cm/hPa
    expect((at(20, 1013) - at(21, 1013)) * 100).toBeCloseTo(0.4, 1);
    expect((at(20, 1023) - at(20, 1013)) * 100).toBeCloseTo(1.17, 1);
  });

  it("mistakes a fall of the barometer for warming", () => {
    const s = thermoscopeColumn(THERMOSCOPE, 293.15, 98300); // 30 hPa below the mark's pressure
    const apparentC = thermoscopeApparentTemperature(THERMOSCOPE, s.height) - 273.15;
    expect(apparentC).toBeGreaterThan(28);
    expect(apparentC).toBeLessThan(30);
    // and reads true when the pressure is the reference one
    const ref = thermoscopeColumn(THERMOSCOPE, 300, P_REF);
    expect(thermoscopeApparentTemperature(THERMOSCOPE, ref.height)).toBeCloseTo(300, 9);
  });

  it("stops at the ends of the neck", () => {
    expect(thermoscopeColumn(THERMOSCOPE, 400, STANDARD_ATMOSPHERE).limit).toBe("low");
    expect(thermoscopeColumn(THERMOSCOPE, 400, STANDARD_ATMOSPHERE).height).toBe(0);
    expect(thermoscopeColumn(THERMOSCOPE, 200, STANDARD_ATMOSPHERE).limit).toBe("high");
  });
});

describe("thermal expansion", () => {
  it("lengthens a 25 m steel rail by 15 mm over 50 K", () => {
    expect(linearExpansion(25, LINEAR_EXPANSION.steel, 50)).toBeCloseTo(0.015, 9);
  });

  it("takes three times the linear coefficient for volume", () => {
    expect(GLASS_BETA).toBeCloseTo(25.5e-6, 12);
    expect(volumeExpansion(1e-6, GLASS_BETA, 100)).toBeCloseTo(2.55e-9, 15);
  });

  it("moves a mercury thread about 1 mm per kelvin for a 200 mm³ bulb and a 0.2 mm bore", () => {
    const s = thermometerSensitivity(200e-9, 0.2e-3, THERMOMETER_LIQUIDS.mercury.beta);
    // 200 mm³ × (181 − 25.5) × 10⁻⁶ / (π · 0.1² mm²) = 0.990 mm/K
    expect(s * 1000).toBeCloseTo(0.99, 2);
    expect(thermometerRange(0.2, s)).toBeCloseTo(202, 0);
  });

  it("makes ethanol about seven times as sensitive as mercury", () => {
    const hg = thermometerSensitivity(200e-9, 0.2e-3, THERMOMETER_LIQUIDS.mercury.beta);
    const et = thermometerSensitivity(200e-9, 0.2e-3, THERMOMETER_LIQUIDS.ethanol.beta);
    expect(et / hg).toBeCloseTo(6.85, 1);
  });

  it("reads nothing if the liquid expands no more than the glass", () => {
    expect(thermometerSensitivity(200e-9, 0.2e-3, GLASS_BETA)).toBe(0);
  });
});

describe("scale landmarks", () => {
  it("are in rising order and include the point where °C and °F agree", () => {
    const k = TEMPERATURE_LANDMARKS.map((l) => l.kelvin);
    expect([...k].sort((a, b) => a - b)).toEqual(k);
    const meet = TEMPERATURE_LANDMARKS.find((l) => l.key === "scalesMeet")!;
    expect(kelvinToCelsius(meet.kelvin)).toBeCloseTo(-40, 9);
    expect(celsiusToFahrenheit(kelvinToCelsius(meet.kelvin))).toBeCloseTo(-40, 9);
  });

  it("extrapolates a gas thermometer to its zero", () => {
    // an ideal gas: pressures in the ratio 373.15 / 273.15
    expect(gasThermometerZeroC(273.15, 373.15)).toBeCloseTo(-273.15, 9);
    expect(gasThermometerZeroC(91.0, 124.3)).toBeCloseTo(-273.27, 1);
  });
});

describe("two blocks in contact", () => {
  const pair = { capacityA: 400, capacityB: 400, startA: 80, startB: 20, contact: 8, leak: 0, room: 20 };

  it("starts where it was set", () => {
    const s = contactPairAt({ ...pair, leak: 1 }, 0);
    expect(s.tA).toBeCloseTo(80, 12);
    expect(s.tB).toBeCloseTo(20, 12);
    expect(s.flowAB).toBeCloseTo(480, 9);
  });

  it("conserves energy when insulated and ends at the weighted mean", () => {
    const uneven = { ...pair, capacityB: 1600 };
    expect(contactFinalTemperature(uneven)).toBeCloseTo(32, 12);
    for (const t of [0, 10, 40, 150, 2000]) {
      const s = contactPairAt(uneven, t);
      expect(s.energyA + s.energyB).toBeCloseTo(0, 6);
    }
    const end = contactPairAt(uneven, 2000);
    expect(end.tA).toBeCloseTo(32, 6);
    expect(end.tB).toBeCloseTo(32, 6);
  });

  it("closes the gap exponentially with the stated time constant", () => {
    const tau = contactTimeConstant(400, 400, 8);
    expect(tau).toBeCloseTo(25, 12);
    const s = contactPairAt(pair, tau);
    expect(s.tA - s.tB).toBeCloseTo(60 / Math.E, 9);
    expect(contactFinalTemperature(pair)).toBeCloseTo(50, 12);
  });

  it("gives no flow between blocks at one temperature", () => {
    const s = contactPairAt({ ...pair, startA: 35, startB: 35 }, 60);
    expect(s.flowAB).toBeCloseTo(0, 12);
    expect(s.tA).toBeCloseTo(35, 12);
  });

  it("with a leak, the pair first agrees and then drifts to the room", () => {
    const leaky = { ...pair, leak: 1 };
    const mid = contactPairAt(leaky, 100);
    expect(Math.abs(mid.tA - mid.tB)).toBeLessThan(2);
    expect(mid.tA).toBeGreaterThan(30);
    const end = contactPairAt(leaky, 20000);
    expect(end.tA).toBeCloseTo(20, 6);
    expect(end.tB).toBeCloseTo(20, 6);
    // the room has taken energy from the pair
    expect(mid.energyA + mid.energyB).toBeLessThan(0);
  });

  it("matches a fine numerical integration of the coupled equations", () => {
    const p = { capacityA: 400, capacityB: 900, startA: 95, startB: 5, contact: 8, leak: 1, room: 20 };
    let a = p.startA;
    let b = p.startB;
    const dt = 0.001;
    for (let i = 0; i < 60000; i++) {
      const f = p.contact * (a - b);
      const da = (-f - p.leak * (a - p.room)) / p.capacityA;
      const db = (f - p.leak * (b - p.room)) / p.capacityB;
      a += da * dt;
      b += db * dt;
    }
    const s = contactPairAt(p, 60);
    expect(s.tA).toBeCloseTo(a, 2);
    expect(s.tB).toBeCloseTo(b, 2);
  });
});
