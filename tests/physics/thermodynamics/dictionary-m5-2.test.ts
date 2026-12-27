import { describe, expect, it } from "vitest";
import { realZ, vdwBoyleTemperature, vdwGas } from "@/lib/physics/thermodynamics/compressibility-isotherms";
import {
  HARD_SPHERE_FACTOR, MOLAR_MASS, VISCOSITY_300, balanceDensity, corrections, diameterFromB, diameterFromViscosity,
  lengthText, meanSpeed, nitrogenPath, nitrogenViscosity, pathDiameter, pathState, plateDrag, pressureText, sameAmount,
  scientific, significant, temperatureRange, volumeShares,
} from "@/lib/physics/thermodynamics/dictionary-m5-2";
import { R_GAS, vanDerWaalsPressure } from "@/lib/physics/thermodynamics/ideal-gas";

describe("a real gas beside an ideal one", () => {
  it("has volumes in the ratio Z", () => {
    const co2 = sameAmount("carbonDioxide", 50);
    expect(co2.ideal).toBeCloseTo(0.4989, 4);
    expect(co2.real / co2.ideal).toBeCloseTo(0.685, 2);
    expect(co2.idealMass).toBeCloseTo(4.41, 2);
    expect(co2.realMass).toBeCloseTo(6.4, 1);
    expect(co2.liquid).toBe(false);
    expect(sameAmount("carbonDioxide", 68).liquid).toBe(true);
    expect(sameAmount("nitrogen", 1000).liquid).toBe(false);
  });
  it("gives the hydrogen tank of the topic page: 31 % less at 700 bar", () => {
    const h2 = sameAmount("hydrogen", 700);
    expect(h2.z).toBeCloseTo(1.45, 2);
    expect(1 - h2.realMass / h2.idealMass).toBeCloseTo(0.31, 2);
  });
});

describe("van der Waals", () => {
  it("b is four times the volume of the molecules", () => {
    const b = vdwGas("nitrogen").b;
    const d = diameterFromB(b);
    expect(d * 1e9).toBeCloseTo(0.313, 3);
    expect((4 * 6.02214076e23 * Math.PI * d ** 3) / 6).toBeCloseTo(b, 12);
    const s = volumeShares(b, 0.1);
    expect(s.lost).toBeCloseTo(0.387, 6);
    expect(s.own).toBeCloseTo(0.09675, 6);
    expect(s.lost + s.free).toBeCloseTo(1, 12);
  });
  it("sorts the pressure into parts that add up to the equation", () => {
    for (const [gas, T, rho] of [["nitrogen", 300, 8], ["carbonDioxide", 400, 5], ["helium", 12, 3]] as const) {
      const c = corrections(gas, T, rho);
      expect(c.result).toBeCloseTo(vanDerWaalsPressure(vdwGas(gas), 1, T, 1 / (rho * 1000)) / 1e5, 6);
      expect(c.ideal).toBeCloseTo((rho * 1000 * R_GAS * T) / 1e5, 9);
    }
    const n2 = corrections("nitrogen", 300, 4);
    expect(n2.size).toBeCloseTo(18.27, 2);
    expect(n2.attraction).toBeCloseTo(21.92, 2);
  });
  it("cancels at the ring, and never at or above the Boyle temperature", () => {
    const rho = balanceDensity("nitrogen", 300)!;
    expect(rho).toBeCloseTo(7.63, 2);
    const c = corrections("nitrogen", 300, rho);
    expect(c.size).toBeCloseTo(c.attraction, 9);
    expect(balanceDensity("nitrogen", vdwBoyleTemperature(vdwGas("nitrogen")))).toBeNull();
    expect(temperatureRange("nitrogen")).toEqual([139, 630]);
  });
  it("differs from measured nitrogen as the guide says", () => {
    // 213 bar at 8 mol/L and 300 K: P = Zρ RT.
    expect((213 * 1e5) / (realZ("nitrogen", 300, 213) * R_GAS * 300) / 1000).toBeCloseTo(8, 1);
    expect(corrections("nitrogen", 300, 8).result).toBeCloseTo(201.4, 1);
  });
});

describe("drag of a gas", () => {
  it("does not depend on the pressure while the gas is thin", () => {
    expect(nitrogenViscosity(101325)).toBeCloseTo(17.89, 2);
    expect(plateDrag(1e5, 1e-3)).toBeCloseTo(17.9, 1);
    expect(plateDrag(2.5e4, 1e-3)).toBeCloseTo(17.9, 1);
    expect(plateDrag(1, 1e-3)).toBeCloseTo(1.22, 2);
    expect(plateDrag(1, 1e-2)).toBeCloseTo(7.57, 2);
    expect(plateDrag(10 ** 7.4, 1e-3)).toBeCloseTo(25, 1);
  });
  it("becomes ¼ρv̄ per speed when molecules fly from plate to plate", () => {
    const P = 1e-4;
    const rho = (P * MOLAR_MASS.nitrogen) / (R_GAS * 300);
    const flight = 0.25 * rho * meanSpeed(MOLAR_MASS.nitrogen, 300);
    expect((plateDrag(P, 1e-3) * 1e-6) / 1e-3 / flight).toBeCloseTo(1, 1);
  });
});

describe("mean free path", () => {
  it("is 67 nm in nitrogen at 300 K and one atmosphere, hit 7 billion times a second", () => {
    const s = pathState("nitrogen", 101325);
    expect(s.path * 1e9).toBeCloseTo(67.2, 1);
    expect(s.spacing * 1e9).toBeCloseTo(3.44, 2);
    expect(s.hits / 1e9).toBeCloseTo(7.1, 1);
    expect(nitrogenPath(1) * 1e3).toBeCloseTo(6.8, 1);
  });
  it("takes its diameters from the viscosity, and nitrogen agrees with 0.37 nm", () => {
    expect(HARD_SPHERE_FACTOR).toBeCloseTo(0.499, 3);
    expect(diameterFromViscosity(MOLAR_MASS.nitrogen, VISCOSITY_300.nitrogen, 300) * 1e9).toBeCloseTo(0.373, 3);
    expect(pathDiameter("helium") * 1e9).toBeCloseTo(0.217, 3);
    expect(pathDiameter("hydrogen") * 1e9).toBeCloseTo(0.273, 3);
    expect(pathDiameter("carbonDioxide") * 1e9).toBeCloseTo(0.456, 3);
  });
  it("writes numbers with units that suit them", () => {
    expect([6.8e-8, 6.8e-3, 0.068, 6.8, 6800, 9.99e-7].map(lengthText)).toEqual(["68 nm", "6.8 mm", "6.8 cm", "6.8 m", "6.8 km", "1.0 µm"]);
    expect([1e-6, 1e-2, 1, 1e5, 1e7].map(pressureText)).toEqual(["1 µPa", "10 mPa", "1 Pa", "100 kPa", "10 MPa"]);
    expect(scientific(7.085e9)).toBe("7.1 × 10⁹");
    expect(scientific(0.0068)).toBe("6.8 × 10⁻³");
    expect(scientific(9.99e4)).toBe("1.0 × 10⁵");
  });
});

describe("small readings", () => {
  it("never print as 3.1e-7", () => {
    expect(significant(3.1e-7, 2)).toBe("3.1 × 10⁻⁷");
    expect(significant(0.00031, 2)).toBe("0.00031");
    expect(significant(230, 2)).toBe("230");
    expect(significant(24.9, 3)).toBe("24.9");
    expect(significant(0, 2)).toBe("0.0");
  });
});
