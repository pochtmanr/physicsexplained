import { describe, expect, it } from "vitest";
import { angleText, axisUnit, chargeText, distanceText, energyText, levelText, placeText, powerOfTen, quantity, roundedFactor, speedText } from "./format";
import { SCALE } from "./physics";

describe("format", () => {
  it("writes quantities with a prefix, or a power of ten beyond the prefixes", () => {
    expect(quantity(12940, "V/m")).toBe("12.9 kV/m");
    expect(quantity(7.11e19, "V/m")).toBe("7.11 × 10¹⁹ V/m");
    expect(quantity(-1.485e-20, "s")).toBe("−1.49 × 10⁻²⁰ s".replace("1.49", (1.485).toFixed(2)));
    expect(quantity(0, "V")).toBe("0 V");
    expect(powerOfTen(-12)).toBe("10⁻¹²");
    expect(quantity(9.996e14, "V")).toBe("1.00 × 10¹⁵ V");
    expect(quantity(9.99e14, "V")).toBe("9.99 × 10¹⁴ V");
    expect(quantity(Infinity, "eV")).toBe("—");
    expect(quantity(NaN, "eV")).toBe("—");
  });
  it("writes voltages, charges and places with their sign", () => {
    expect([200, -1200, 0, 1e6].map(levelText)).toEqual(["+200 V", "−1.2 kV", "0 V", "+1 MV"]);
    expect([3, -0.5, 0].map((q) => chargeText(q, SCALE.bench))).toEqual(["+3 nC", "−0.5 nC", "0 nC"]);
    expect(chargeText(79, SCALE.nucleus)).toBe("+79 e");
    expect(placeText(-3, SCALE.bench)).toBe("−3.0 cm");
    expect(placeText(-0.01, SCALE.bench)).toBe("0.0 cm");
    expect(placeText(-10, SCALE.nucleus)).toBe("−100 fm");
    expect(distanceText(2.957e-14, SCALE.nucleus)).toBe("29.6 fm");
    expect([-0.2, -180, 45.4, -128.8].map(angleText)).toEqual(["0°", "180°", "45°", "−129°"]);
  });
  it("picks one unit for an axis", () => {
    expect(axisUnit(2300, "V")).toEqual({ factor: 1e3, text: "kV" });
    expect(axisUnit(3e20, "V/m").text).toBe("10²⁰ V/m");
  });
  it("writes speeds, energies and slowing", () => {
    expect(speedText(0)).toBe("0 m/s");
    expect(speedText(2.8e7)).toBe("2.80 × 10⁷ m/s");
    expect(speedText(12.34)).toBe("12.3 m/s");
    expect(energyText(1.602176634e-13, "alpha")).toBe("1.00 MeV");
    expect(energyText(2e-12, "dust")).toBe("2.00 pJ");
    expect(roundedFactor(2.34e8)).toBe("2.3 × 10⁸");
    expect(roundedFactor(41.7)).toBe("42");
  });
});
