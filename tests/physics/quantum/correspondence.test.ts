import { describe, expect, it } from "vitest";
import { PROTON_MASS } from "@/lib/physics/constants";
import { bohrPeriod } from "@/lib/physics/quantum/bohr";
import {
  correspondenceRatio,
  jumpFrequencyHz,
  orbitalFrequencyHz,
} from "@/lib/physics/quantum/correspondence";

describe("correspondence principle in the Bohr atom", () => {
  it("orbital frequency is the inverse of the Bohr period", () => {
    for (const n of [1, 2, 7, 100]) {
      expect(orbitalFrequencyHz(n) * bohrPeriod(n)).toBeCloseTo(1, 9);
    }
    expect(orbitalFrequencyHz(1)).toBeCloseTo(6.5797e15, -11);
  });

  it("matches hand values at small n", () => {
    // n = 2 → 1: ν = (3/4) R c, f_orb(2) = R c / 4, ratio 3.
    expect(correspondenceRatio(2)).toBeCloseTo(3, 12);
    expect(correspondenceRatio(3)).toBeCloseTo(15 / 8, 12);
    // Δn = 2 from n = 4: (3/16) / (2 · 2/64) = 3.
    expect(correspondenceRatio(4, 2)).toBeCloseTo(3, 12);
  });

  it("tends to 1 as n grows, with the 1 + 3/(2n) correction", () => {
    expect(correspondenceRatio(1000)).toBeCloseTo(1 + 3 / 2000, 5);
    expect(correspondenceRatio(1e6)).toBeCloseTo(1, 5);
    for (const dn of [1, 2, 3]) expect(correspondenceRatio(1e5, dn)).toBeCloseTo(1, 3);
  });

  it("puts the photon between the orbital frequencies of the two orbits", () => {
    for (const n of [2, 5, 30, 300]) {
      const nu = jumpFrequencyHz(n, n - 1);
      expect(nu).toBeGreaterThan(orbitalFrequencyHz(n));
      expect(nu).toBeLessThan(orbitalFrequencyHz(n - 1));
    }
  });

  it("gives the radio line H109α at 5008.9 MHz", () => {
    // Observed rest frequency 5008.923 MHz (Höglund & Mezger 1965 line).
    expect(jumpFrequencyHz(110, 109, 1, PROTON_MASS) / 1e6).toBeCloseTo(5008.92, 1);
  });
});
