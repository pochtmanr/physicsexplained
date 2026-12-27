import { describe, expect, it } from "vitest";
import {
  BOYLE_ATMOSPHERE, BOYLE_READINGS, boyleExcess, boyleHypothesis,
} from "@/lib/physics/thermodynamics/boyle-tube";
import {
  ISOBARS, LINE_GASES, LINE_PRESSURES, idealLitres, isobarRange, measuredVolume, twoPointLine,
} from "@/lib/physics/thermodynamics/gas-isobars";
import {
  Z_ISOTHERMS, Z_P_MAX, realCondensation, realZ, vdwBoyleTemperature, vdwCondensation,
  vdwCriticalTemperature, vdwGas, vdwVolumes, vdwZ,
} from "@/lib/physics/thermodynamics/compressibility-isotherms";
import { R_GAS, vanDerWaalsPressure } from "@/lib/physics/thermodynamics/ideal-gas";

describe("Boyle's table", () => {
  it("has his 25 readings, with the printed totals", () => {
    expect(BOYLE_READINGS).toHaveLength(25);
    expect(BOYLE_ATMOSPHERE).toBe(29.125);
    const total = (spaces: number) => BOYLE_READINGS.find((r) => r.spaces === spaces)!.pressure;
    expect(total(46)).toBe(30 + 9 / 16);
    expect(total(24)).toBe(58 + 13 / 16);
    expect(total(16)).toBe(87 + 4 / 16); // printed 87 14/16; see below
    expect(total(12)).toBe(117 + 9 / 16);
  });
  it("falls and rises in step", () => {
    for (let i = 1; i < BOYLE_READINGS.length; i++) {
      expect(BOYLE_READINGS[i]!.spaces).toBeLessThan(BOYLE_READINGS[i - 1]!.spaces);
      expect(BOYLE_READINGS[i]!.mercury).toBeGreaterThan(BOYLE_READINGS[i - 1]!.mercury);
    }
  });
  it("agrees with his hypothesis column, and with the law to about 1 %", () => {
    expect(boyleHypothesis(24)).toBeCloseTo(58.25, 9);
    expect(boyleHypothesis(12)).toBeCloseTo(116.5, 9);
    const worst = Math.max(...BOYLE_READINGS.map((r) => Math.abs(boyleExcess(r))));
    expect(worst).toBeLessThan(0.013);
  });
});

describe("volumes at constant pressure", () => {
  it("matches the ideal law for thin gases", () => {
    expect(idealLitres(1, 1, 273.15)).toBeCloseTo(22.711, 3);
    for (const gas of LINE_GASES) {
      expect(measuredVolume(gas, 1, 1, 300)! / idealLitres(1, 1, 300)).toBeCloseTo(1, 1);
      expect(measuredVolume(gas, 1, 0.5, 300)).toBeCloseTo(measuredVolume(gas, 1, 1, 300)! / 2, 9);
    }
  });
  it("points to the zeros worked out from the full tables", () => {
    expect(twoPointLine("helium", 1).zero).toBeCloseTo(-273.31, 2);
    expect(twoPointLine("hydrogen", 1).zero).toBeCloseTo(-273.27, 2);
    expect(twoPointLine("nitrogen", 1).zero).toBeCloseTo(-272.49, 2);
    expect(twoPointLine("carbonDioxide", 1).zero).toBeCloseTo(-268.8, 1);
    expect(twoPointLine("carbonDioxide", 4).zero).toBeCloseTo(-255.78, 1);
  });
  it("comes closer to absolute zero as the pressure falls", () => {
    for (const gas of LINE_GASES) {
      const off = LINE_PRESSURES.map((p) => Math.abs(twoPointLine(gas, p).zero + 273.15));
      expect(off[0]).toBeLessThan(off[1]!);
      expect(off[1]).toBeLessThan(off[2]!);
    }
  });
  it("has no gas below condensation, and lists in order", () => {
    expect(measuredVolume("nitrogen", 1, 1, 70)).toBeNull();
    for (const gas of LINE_GASES)
      for (const p of LINE_PRESSURES) {
        expect(isobarRange(gas, p)[1]).toBe(498.15);
        const t = ISOBARS[gas][p].map((x) => x[0]);
        expect([...t].sort((a, b) => a - b)).toEqual(t);
      }
  });
});

describe("compressibility factor", () => {
  it("dips for nitrogen, and never for hydrogen and helium at 300 K", () => {
    expect(realZ("nitrogen", 200, 125)).toBeCloseTo(0.84, 2);
    for (const gas of ["hydrogen", "helium"] as const)
      for (const [, z] of Z_ISOTHERMS[gas].find((i) => i.kelvin === 300)!.pieces[0]!) expect(z).toBeGreaterThan(1);
    expect(realZ("hydrogen", 40, 30)).toBeCloseTo(0.488, 2);
  });
  it("covers 1 to 1000 bar and stays positive", () => {
    for (const gas of LINE_GASES)
      for (const { kelvin, pieces } of Z_ISOTHERMS[gas]) {
        expect(pieces[0]![0]![0]).toBe(1);
        expect(pieces[pieces.length - 1]!.at(-1)![0]).toBe(Z_P_MAX);
        for (const bar of [1, 10, 50, 100, 700, 1000]) expect(realZ(gas, kelvin, bar)).toBeGreaterThan(0);
      }
  });
  it("knows where the gas turns liquid", () => {
    expect(realCondensation("nitrogen", 110)!.bar).toBeCloseTo(14.658, 3);
    expect(realCondensation("carbonDioxide", 300)!.bar).toBeCloseTo(67.131, 3);
    expect(realCondensation("nitrogen", 150)).toBeNull();
  });
  it("solves the van der Waals cubic", () => {
    for (const gas of LINE_GASES)
      for (const T of [15, 40, 110, 280, 600])
        for (const bar of [1, 20, 60, 300, 1000]) {
          const g = vdwGas(gas);
          for (const v of vdwVolumes(g, T, bar * 1e5))
            expect(vanDerWaalsPressure(g, 1, T, v) / (bar * 1e5)).toBeCloseTo(1, 5);
        }
  });
  it("joins liquid and gas by equal areas", () => {
    const g = vdwGas("carbonDioxide");
    expect(vdwCriticalTemperature(g)).toBeCloseTo(303.8, 1);
    expect(vdwCondensation(g, 310)).toBeNull();
    const split = vdwCondensation(g, 280)!;
    const RT = R_GAS * 280;
    const P = split.bar * 1e5;
    const [vl, vg] = [(split.liquid * RT) / P, (split.gas * RT) / P];
    let area = 0;
    const n = 20000;
    for (let i = 0; i < n; i++) area += vanDerWaalsPressure(g, 1, 280, vl + ((i + 0.5) / n) * (vg - vl)) * ((vg - vl) / n);
    expect(area / (P * (vg - vl))).toBeCloseTo(1, 4);
    // Reduced check: at T/Tc = 0.9 the known value is P/Pc = 0.647.
    const at = vdwCondensation(g, 0.9 * vdwCriticalTemperature(g))!;
    expect((at.bar * 1e5) / (g.a / (27 * g.b ** 2))).toBeCloseTo(0.647, 3);
  });
  it("starts at 1 and gives the Boyle temperatures", () => {
    expect(vdwBoyleTemperature(vdwGas("helium"))).toBeCloseTo(17.5, 1);
    expect(vdwBoyleTemperature(vdwGas("hydrogen"))).toBeCloseTo(112.1, 1);
    expect(vdwBoyleTemperature(vdwGas("nitrogen"))).toBeCloseTo(425.8, 1);
    expect(vdwZ(vdwGas("nitrogen"), 300, 1, null)).toBeCloseTo(1, 2);
  });
});
