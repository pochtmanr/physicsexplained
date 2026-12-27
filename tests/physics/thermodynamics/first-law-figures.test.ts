import { describe, expect, it } from "vitest";
import {
  ENERGY_PUBLICATIONS,
  energyRise,
  errorAgainstToday,
  fallMetresToJoulesPerCalorie,
  stirredRoute,
} from "@/lib/physics/thermodynamics/first-law-figures";

describe("two routes between the same states", () => {
  it("gives 2079 J for one mole of a diatomic gas warmed by 100 K", () => {
    // 5/2 × 8.314462618 × 100
    expect(energyRise(100)).toBeCloseTo(2078.616, 2);
  });
  it("keeps ΔU whatever share is stirred in", () => {
    for (const share of [0, 0.25, 0.5, 1, 1.5]) {
      const route = stirredRoute(100, share);
      expect(route.deltaU).toBeCloseTo(energyRise(100), 9);
      expect(route.Q - route.W).toBeCloseTo(route.deltaU, 9);
    }
  });
  it("has the right signs at the ends", () => {
    expect(stirredRoute(100, 0)).toMatchObject({ W: 0 });
    expect(stirredRoute(100, 0).Q).toBeCloseTo(2078.616, 2);
    expect(stirredRoute(100, 1).Q).toBeCloseTo(0, 9);
    expect(stirredRoute(100, 1.5).W).toBeCloseTo(-3117.92, 1);
    expect(stirredRoute(100, 1.5).Q).toBeCloseTo(-1039.31, 1);
  });
});

describe("published equivalents", () => {
  const value = (key: string) => ENERGY_PUBLICATIONS.find((p) => p.key === key)!.value!;
  it("converts Mayer's 365 m", () => {
    expect(fallMetresToJoulesPerCalorie(365)).toBeCloseTo(3.579, 3);
    expect(errorAgainstToday(value("mayer1842"))).toBeCloseTo(-0.145, 3);
  });
  it("converts Joule's foot-pounds", () => {
    expect(value("joule1843")).toBeCloseTo(4.509, 2);
    expect(value("joule1845")).toBeCloseTo(4.789, 2);
    expect(value("joule1847")).toBeCloseTo(4.205, 2);
    expect(value("joule1850")).toBeCloseTo(4.157, 2);
  });
  it("is in order of date, bar the crowded year 1847", () => {
    const years = ENERGY_PUBLICATIONS.map((p) => Math.floor(p.year));
    expect([...years].sort((a, b) => a - b)).toEqual(years);
  });
});
