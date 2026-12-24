import { describe, it, expect } from "vitest";
import {
  BOHR_MAGNETON,
  CMB_TEMPERATURE,
  COLD_MILESTONES,
  JT_GASES,
  RESIDUAL_FIELD_DEFAULT,
  R_GAS,
  SPIN_HALF_MAX_ENTROPY,
  coldestMilestone,
  coolsOnThrottling,
  demagnetisationCycle,
  demagnetisationFinalTemperature,
  effectiveField,
  inversionTemperature,
  jouleThomsonCoefficient,
  jtGasByFormula,
  paramagnetEntropy,
  recordEnvelope,
  throttlingTemperatureChange,
} from "@/lib/physics/thermodynamics/cooling";

const ROOM_T = 293;

describe("the Joule–Thomson coefficient", () => {
  it("is (2a/RT − b)/C_p", () => {
    const gas = jtGasByFormula("N₂");
    const expected = ((2 * gas.a) / (R_GAS * ROOM_T) - gas.b) / gas.cp;
    expect(jouleThomsonCoefficient(ROOM_T, gas)).toBeCloseTo(expected, 12);
  });

  it("changes sign exactly at the inversion temperature", () => {
    for (const gas of JT_GASES) {
      const tInv = inversionTemperature(gas);
      expect(jouleThomsonCoefficient(tInv, gas)).toBeCloseTo(0, 12);
      expect(coolsOnThrottling(tInv * 0.9, gas)).toBe(true);
      expect(coolsOnThrottling(tInv * 1.1, gas)).toBe(false);
    }
  });

  it("T_inv = 2a/(Rb)", () => {
    const gas = jtGasByFormula("He");
    expect(inversionTemperature(gas)).toBeCloseTo(
      (2 * gas.a) / (R_GAS * gas.b),
      9,
    );
  });

  it("nitrogen and oxygen cool on throttling at room temperature — hydrogen and helium do not", () => {
    // This asymmetry is the whole reason the cascade had to exist.
    expect(coolsOnThrottling(ROOM_T, jtGasByFormula("N₂"))).toBe(true);
    expect(coolsOnThrottling(ROOM_T, jtGasByFormula("O₂"))).toBe(true);
    expect(coolsOnThrottling(ROOM_T, jtGasByFormula("H₂"))).toBe(false);
    expect(coolsOnThrottling(ROOM_T, jtGasByFormula("He"))).toBe(false);
  });

  it("but hydrogen and helium do cool once pre-cooled below their inversion points", () => {
    const h2 = jtGasByFormula("H₂");
    const he = jtGasByFormula("He");
    // Pre-cooled by liquid nitrogen (77 K) and liquid hydrogen (20 K).
    expect(coolsOnThrottling(77, h2)).toBe(true);
    expect(coolsOnThrottling(20, he)).toBe(true);
  });

  it("orders the inversion temperatures the way the cascade fell", () => {
    // Air's inversion point is far above room T; helium's is the lowest.
    const tInv = (f: string) => inversionTemperature(jtGasByFormula(f));
    expect(tInv("N₂")).toBeGreaterThan(ROOM_T);
    expect(tInv("H₂")).toBeGreaterThan(tInv("He"));
    expect(tInv("N₂")).toBeGreaterThan(tInv("H₂"));
  });

  it("a pressure drop cools a gas below its inversion temperature", () => {
    const gas = jtGasByFormula("N₂");
    // 200 atm → 1 atm across the plug.
    const dT = throttlingTemperatureChange(ROOM_T, -199 * 101325, gas);
    expect(dT).toBeLessThan(0);
  });

  it("the same drop warms a gas above its inversion temperature", () => {
    const gas = jtGasByFormula("He");
    expect(throttlingTemperatureChange(ROOM_T, -199 * 101325, gas)).toBeGreaterThan(0);
  });

  it("rejects unphysical temperatures and unknown gases", () => {
    expect(() => jouleThomsonCoefficient(0, JT_GASES[0])).toThrow(RangeError);
    expect(() => jouleThomsonCoefficient(-5, JT_GASES[0])).toThrow(RangeError);
    expect(() => jtGasByFormula("Ar")).toThrow(RangeError);
  });
});

describe("paramagnet entropy", () => {
  it("approaches R ln 2 at zero field — one bit per spin", () => {
    const s = paramagnetEntropy(0, 1);
    expect(s).toBeCloseTo(SPIN_HALF_MAX_ENTROPY, 9);
    expect(SPIN_HALF_MAX_ENTROPY).toBeCloseTo(R_GAS * Math.LN2, 12);
  });

  it("approaches zero in a strong field at low temperature", () => {
    // x = μB/kT ≫ 1: spins locked along the field, no disorder left.
    expect(paramagnetEntropy(10, 0.001)).toBeLessThan(1e-6);
  });

  it("stays within [0, R ln 2] across a wide range, without overflowing", () => {
    for (const b of [0, 0.001, 0.1, 1, 10, 100]) {
      for (const t of [1e-6, 1e-3, 1, 300]) {
        const s = paramagnetEntropy(b, t);
        expect(Number.isFinite(s), `S(${b} T, ${t} K) finite`).toBe(true);
        expect(s, `S(${b} T, ${t} K) ≥ 0`).toBeGreaterThanOrEqual(-1e-12);
        expect(s, `S(${b} T, ${t} K) ≤ R ln 2`).toBeLessThanOrEqual(
          SPIN_HALF_MAX_ENTROPY + 1e-12,
        );
      }
    }
  });

  it("depends on B and T only through the ratio B/T — the reason the cycle works", () => {
    const s1 = paramagnetEntropy(2, 4);
    const s2 = paramagnetEntropy(1, 2);
    const s3 = paramagnetEntropy(0.5, 1);
    expect(s2).toBeCloseTo(s1, 9);
    expect(s3).toBeCloseTo(s1, 9);
  });

  it("falls monotonically as the field rises at fixed temperature", () => {
    let prev = paramagnetEntropy(0, 1);
    for (const b of [0.1, 0.5, 1, 2, 5]) {
      const s = paramagnetEntropy(b, 1);
      expect(s).toBeLessThan(prev);
      prev = s;
    }
  });

  it("uses the Bohr magneton by default", () => {
    expect(paramagnetEntropy(1, 1)).toBeCloseTo(
      paramagnetEntropy(1, 1, BOHR_MAGNETON),
      12,
    );
  });

  it("rejects unphysical temperatures", () => {
    expect(() => paramagnetEntropy(1, 0)).toThrow(RangeError);
    expect(() => paramagnetEntropy(1, -1)).toThrow(RangeError);
  });
});

describe("adiabatic demagnetisation", () => {
  it("with no residual field, T scales exactly with B — halve the field, halve T", () => {
    expect(demagnetisationFinalTemperature(1, 2, 1, 0)).toBeCloseTo(0.5, 9);
    expect(demagnetisationFinalTemperature(1, 1, 0.1, 0)).toBeCloseTo(0.1, 9);
  });

  it("conserves entropy across the adiabatic step — the defining property", () => {
    const tI = 1;
    const bI = 1;
    const bF = 0.1;
    const tF = demagnetisationFinalTemperature(tI, bI, bF, 0);
    expect(paramagnetEntropy(bF, tF)).toBeCloseTo(paramagnetEntropy(bI, tI), 9);
  });

  it("still conserves entropy when a residual field is present", () => {
    // Entropy must be read at the effective field √(B² + b_res²); reading it
    // at the bare applied field silently breaks the adiabat.
    const tI = 1;
    const bI = 2;
    const bF = 0;
    const bRes = RESIDUAL_FIELD_DEFAULT;
    const tF = demagnetisationFinalTemperature(tI, bI, bF, bRes);
    expect(paramagnetEntropy(effectiveField(bF, bRes), tF)).toBeCloseTo(
      paramagnetEntropy(effectiveField(bI, bRes), tI),
      9,
    );
  });

  it("the effective field never falls below the residual field", () => {
    expect(effectiveField(0, 0.01)).toBeCloseTo(0.01, 12);
    expect(effectiveField(3, 0.01)).toBeGreaterThan(3);
  });

  it("never reaches zero once a residual field is present — the third law, as hardware", () => {
    // Even turning the external field fully off leaves a positive floor.
    const tF = demagnetisationFinalTemperature(1, 5, 0, RESIDUAL_FIELD_DEFAULT);
    expect(tF).toBeGreaterThan(0);
    const floor = (1 * RESIDUAL_FIELD_DEFAULT) / Math.hypot(5, RESIDUAL_FIELD_DEFAULT);
    expect(tF).toBeCloseTo(floor, 12);
  });

  it("each successive stage buys less — the staircase converges", () => {
    // Repeatedly demagnetising from whatever the last stage reached.
    let t = 1;
    const drops: number[] = [];
    for (let i = 0; i < 5; i++) {
      const next = demagnetisationFinalTemperature(t, 1, 0, RESIDUAL_FIELD_DEFAULT);
      drops.push(t - next);
      t = next;
    }
    expect(t).toBeGreaterThan(0);
    // Every drop is smaller than the one before it.
    for (let i = 1; i < drops.length; i++) {
      expect(drops[i]).toBeLessThan(drops[i - 1]);
    }
  });

  it("a bigger starting field buys a colder finish", () => {
    const weak = demagnetisationFinalTemperature(1, 1, 0);
    const strong = demagnetisationFinalTemperature(1, 8, 0);
    expect(strong).toBeLessThan(weak);
  });

  it("rejects unphysical inputs", () => {
    expect(() => demagnetisationFinalTemperature(0, 1, 0)).toThrow(RangeError);
    expect(() => demagnetisationFinalTemperature(1, 0, 0)).toThrow(RangeError);
    expect(() => demagnetisationFinalTemperature(1, 1, -1)).toThrow(RangeError);
    expect(() => demagnetisationFinalTemperature(1, 1, 0, -1)).toThrow(RangeError);
  });
});

describe("the demagnetisation cycle", () => {
  const cycle = demagnetisationCycle(1, 2, 0.05);

  it("magnetises isothermally — entropy falls, temperature does not", () => {
    const [start, magnetised] = cycle;
    expect(magnetised.tK).toBeCloseTo(start.tK, 9);
    expect(magnetised.entropy).toBeLessThan(start.entropy);
  });

  it("decoupling changes nothing — it only sets up the next step", () => {
    const [, magnetised, decoupled] = cycle;
    expect(decoupled.tK).toBeCloseTo(magnetised.tK, 9);
    expect(decoupled.entropy).toBeCloseTo(magnetised.entropy, 9);
    expect(decoupled.bTesla).toBeCloseTo(magnetised.bTesla, 9);
  });

  it("demagnetises adiabatically — temperature falls at constant entropy", () => {
    const [, , decoupled, demagnetised] = cycle;
    expect(demagnetised.tK).toBeLessThan(decoupled.tK);
    expect(demagnetised.entropy).toBeCloseTo(decoupled.entropy, 6);
  });

  it("names its four steps in order", () => {
    expect(cycle.map((s) => s.step)).toEqual([
      "magnetise",
      "magnetise",
      "decouple",
      "demagnetise",
    ]);
  });
});

describe("the cold-frontier timeline", () => {
  it("runs strictly forward in time", () => {
    for (let i = 1; i < COLD_MILESTONES.length; i++) {
      expect(COLD_MILESTONES[i].year).toBeGreaterThanOrEqual(
        COLD_MILESTONES[i - 1].year,
      );
    }
  });

  it("never reaches zero, across eleven orders of magnitude", () => {
    for (const m of COLD_MILESTONES) {
      expect(m.tK, m.label).toBeGreaterThan(0);
    }
    const coldest = coldestMilestone();
    const warmest = COLD_MILESTONES.reduce((a, b) => (b.tK > a.tK ? b : a));
    expect(Math.log10(warmest.tK / coldest.tK)).toBeGreaterThan(10);
  });

  it("starts at liquid oxygen in 1877 and bottoms out sub-nanokelvin", () => {
    expect(COLD_MILESTONES[0].year).toBe(1877);
    expect(COLD_MILESTONES[0].tK).toBe(90);
    expect(coldestMilestone().tK).toBeLessThan(1e-9);
  });

  it("the record envelope descends monotonically and never ticks back up", () => {
    // Individual milestones are not all records — dilution refrigeration and
    // laser cooling both run warmer than what preceded them — but the record
    // itself never went back up.
    const env = recordEnvelope();
    for (let i = 1; i < env.length; i++) {
      expect(env[i].envelopeK, env[i].milestone.label).toBeLessThanOrEqual(
        env[i - 1].envelopeK,
      );
    }
    expect(env.at(-1)!.envelopeK).toBe(coldestMilestone().tK);
  });

  it("flags the non-record milestones rather than pretending they are records", () => {
    const env = recordEnvelope();
    const byLabel = (l: string) => env.find((e) => e.milestone.label === l)!;
    expect(byLabel("Continuous millikelvin").isRecord).toBe(false); // 1965, warmer than 1956
    expect(byLabel("Optical molasses").isRecord).toBe(false); // 1997, warmer than the 1995 BEC
    expect(byLabel("Liquid helium").isRecord).toBe(true);
    expect(byLabel("Bose–Einstein condensate").isRecord).toBe(true);
    // Every record sits exactly on the envelope.
    for (const e of env) {
      if (e.isRecord) expect(e.envelopeK).toBe(e.milestone.tK);
      else expect(e.envelopeK).toBeLessThan(e.milestone.tK);
    }
  });

  it("beat the temperature of deep space by the 1930s", () => {
    // The CMB sits at 2.725 K — laboratories passed it with liquid helium.
    const beforeWar = COLD_MILESTONES.filter((m) => m.year <= 1933);
    expect(Math.min(...beforeWar.map((m) => m.tK))).toBeLessThan(CMB_TEMPERATURE);
  });
});
