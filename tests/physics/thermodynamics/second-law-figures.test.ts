import { describe, expect, it } from "vitest";
import { FILM_LENGTH, filmTallies, oceanLedger } from "@/lib/physics/thermodynamics/second-law-figures";

const HOT = 373.15;
const COLD = 273.15;

describe("filmTallies", () => {
  it("starts both films with empty accounts", () => {
    for (const backwards of [false, true]) {
      const s = filmTallies(HOT, COLD, 0, backwards);
      for (const v of [s.energyA, s.energyB, s.entropyA, s.entropyB, s.entropyTotal]) expect(v).toBeCloseTo(0, 9);
    }
  });

  it("matches a hand calculation at the end of the forward film", () => {
    // Half the difference left is 50 e^-5 = 0.3369 K about 323.15 K.
    const s = filmTallies(HOT, COLD, FILM_LENGTH, false);
    expect(s.energyA).toBeCloseTo(-385 * (50 - 0.33690), 0);
    expect(s.entropyA).toBeCloseTo(385 * Math.log(323.4869 / 373.15), 2);
    expect(s.entropyB).toBeCloseTo(385 * Math.log(322.8131 / 273.15), 2);
    expect(s.entropyTotal).toBeCloseTo(9.33, 1);
    expect(s.firstLaw && s.secondLaw).toBe(true);
  });

  it("keeps the energy account at zero backwards and lowers the entropy", () => {
    const s = filmTallies(HOT, COLD, FILM_LENGTH, true);
    const f = filmTallies(HOT, COLD, FILM_LENGTH, false);
    expect(s.a).toBeCloseTo(HOT, 9);
    expect(s.energyTotal).toBeCloseTo(0, 6);
    expect(s.entropyTotal).toBeCloseTo(-f.entropyTotal, 9);
    expect(s.firstLaw).toBe(true);
    expect(s.secondLaw).toBe(false);
  });

  it("allows both films when the temperatures are equal", () => {
    expect(filmTallies(300, 300, 100, true).secondLaw).toBe(true);
    expect(filmTallies(300, 300, 100, true).flow).toBeCloseTo(0, 12);
  });
});

describe("oceanLedger", () => {
  it("gives 6.7 % between 25 °C and 5 °C", () => {
    const s = oceanLedger(1000, 298.15, 278.15);
    expect(s.limit).toBeCloseTo(20 / 298.15, 12);
    expect(s.work).toBeCloseTo(67.08, 2);
    expect(s.work + s.rejected).toBeCloseTo(1000, 9);
  });

  it("draws no heat into an engine that stands still", () => {
    expect(oceanLedger(1000, 298.15, null)).toEqual({ runs: false, limit: 0, heat: 0, work: 0, rejected: 0 });
  });
});
