import { describe, expect, it } from "vitest";
import { axisUnit, driveText, lengthText, roundSig, scientific } from "./format";

describe("format", () => {
  it("writes powers of ten", () => {
    expect(scientific(1.2374e-22)).toBe("1.24 × 10⁻²²");
    // Rounding up must carry into the exponent.
    expect(scientific(9.999e-5)).toBe("1.00 × 10⁻⁴");
  });

  it("writes lengths in the unit their size calls for", () => {
    expect(lengthText(5.4e-12)).toBe("5.40 pm");
    expect(lengthText(0.325)).toBe("32.5 cm");
    expect(lengthText(1.2)).toBe("1.20 m");
    expect(lengthText(123_700)).toBe("124 km");
  });

  it("gives electrons a voltage and the others a speed", () => {
    expect(driveText("electron", 50_000)).toBe("50.0 kV");
    expect(driveText("neutron", 214)).toBe("214 m/s");
  });

  it("rounds to significant figures and picks axis units", () => {
    expect(roundSig(50_118.72)).toBe(50_100);
    expect(axisUnit(7e-6).unit).toBe("µm");
    expect(axisUnit(0.02).unit).toBe("cm");
  });
});
