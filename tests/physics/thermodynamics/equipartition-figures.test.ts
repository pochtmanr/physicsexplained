import { describe, expect, it } from "vitest";
import {
  DOF_CASES,
  HYDROGEN_TABLE,
  HYDROGEN_THETA_ROT,
  HYDROGEN_THETA_VIB,
  activeTerms,
  bounce,
  hydrogenShares,
  rotationalTemperature,
} from "@/lib/physics/thermodynamics/equipartition-figures";
import { gamma } from "@/lib/physics/thermodynamics/equipartition";
import { cvOverR } from "@/lib/physics/thermodynamics/gas-gamma";

describe("the counted cases", () => {
  it("gives f = 3, 5, 7 and 6", () => expect(DOF_CASES.map(activeTerms)).toEqual([3, 5, 7, 6]));
  it("gives γ 5/3, 7/5 and 9/7 for the gases", () =>
    expect(DOF_CASES.filter((c) => c.gas).map((c) => gamma(activeTerms(c)).toFixed(3))).toEqual(["1.667", "1.400", "1.286"]));
});

describe("bounce", () => {
  it("runs 0, 1, 0, −1 at the quarters", () => {
    [0, 1, 0, -1, 0].forEach((v, i) => expect(bounce(i / 4)).toBeCloseTo(v, 9));
  });
});

describe("hydrogenShares", () => {
  it("adds up to C_V/R", () => {
    for (const T of [20, 100, 300, 1000, 6000]) {
      const s = hydrogenShares(T);
      expect(s.translation + s.rotation + s.vibration).toBeCloseTo(cvOverR("hydrogen", T), 12);
    }
  });
  it("has the charter's values at 100 K and 300 K", () => {
    expect(hydrogenShares(100).total).toBeCloseTo(1.71, 2);
    expect(hydrogenShares(300).total).toBeCloseTo(2.46, 2);
  });
  it("uses the rotor of gas-gamma.ts: only flight at 20 K, all of R from turning at 700 K", () => {
    expect(hydrogenShares(20).rotation).toBeLessThan(0.001);
    expect(hydrogenShares(700).rotation).toBeCloseTo(1, 2);
  });
  it("never reaches 7/2 on the plotted range", () => expect(hydrogenShares(6000).total).toBeLessThan(3.45));
});

describe("published table for ordinary hydrogen", () => {
  it("lies within 2 % of the curve up to 1000 K and up to 8 % above it at 3000 K", () => {
    for (const p of HYDROGEN_TABLE) {
      const off = p.cv / hydrogenShares(p.T).total - 1;
      if (p.T <= 1000) expect(Math.abs(off), `${p.T} K`).toBeLessThan(0.02);
      else {
        expect(off, `${p.T} K`).toBeGreaterThan(0);
        expect(off, `${p.T} K`).toBeLessThan(0.08);
      }
    }
  });
});

describe("characteristic temperatures of H₂", () => {
  it("rotation follows from the bond: 85.3 K at 0.0751 nm", () => {
    // I = 1.6735e-27 × (7.51e-11)² / 2 = 4.719e-48 kg m²; ħ²/(2Ik) = 85.3 K
    expect(rotationalTemperature(1.6735e-27, 7.51e-11)).toBeCloseTo(HYDROGEN_THETA_ROT, 0);
  });
  it("vibration is the first step of 4161 cm⁻¹", () => {
    expect(HYDROGEN_THETA_VIB).toBeCloseTo(4161.1 * 1.438777, 0);
  });
});
