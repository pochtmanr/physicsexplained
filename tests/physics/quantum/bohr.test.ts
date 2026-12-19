import { describe, expect, it } from "vitest";
import {
  BOHR_RADIUS,
  RYDBERG_ENERGY_EV,
} from "@/lib/physics/constants";
import {
  COULOMB_MEV_FM,
  HYDROGEN_MASS_FACTOR,
  airRefractiveIndex,
  airWavelengthNm,
  bohrEnergyEv,
  bohrPeriod,
  bohrRadiusM,
  bohrSpeed,
  classicalCollapseTime,
  classicalElectronRadius,
  closestApproachHeadOnFm,
  deflectionAngle,
  hydrogenEnergyEv,
  hydrogenLine,
  impactParameter,
  ionisationEnergyEv,
  minimumDistance,
  rydbergForMass,
  rydbergWavelengthNm,
  rutherfordPosition,
  seriesLimitNm,
  seriesOf,
  transitionEnergyEv,
  vacuumWavelengthNm,
} from "@/lib/physics/quantum/bohr";
import { PROTON_MASS } from "@/lib/physics/constants";

describe("Bohr levels", () => {
  it("gives the Rydberg energy for the ground state (13.6057 eV, infinite mass)", () => {
    expect(RYDBERG_ENERGY_EV).toBeCloseTo(13.605693, 5);
    expect(bohrEnergyEv(1)).toBeCloseTo(-13.6057, 4);
    expect(ionisationEnergyEv(1)).toBeCloseTo(13.6057, 4);
  });

  it("corrects for the proton's mass: hydrogen ionises at 13.598 eV (NIST 13.59844 eV)", () => {
    expect(HYDROGEN_MASS_FACTOR).toBeCloseTo(0.999456, 6);
    expect(-hydrogenEnergyEv(1)).toBeCloseTo(13.5984, 3);
    expect(rydbergForMass(PROTON_MASS)).toBeCloseTo(10967758.3, 0);
  });

  it("falls as 1/n² and scales as Z²", () => {
    expect(bohrEnergyEv(2)).toBeCloseTo(-3.4014, 4);
    expect(bohrEnergyEv(3)).toBeCloseTo(-1.5117, 4);
    expect(bohrEnergyEv(1, 2)).toBeCloseTo(-54.4228, 3); // He⁺
    expect(ionisationEnergyEv(2)).toBeCloseTo(13.6057 / 4, 4);
  });

  it("puts the first orbit at a₀, with radii n² a₀", () => {
    expect(bohrRadiusM(1)).toBe(BOHR_RADIUS);
    expect(bohrRadiusM(3) / bohrRadiusM(1)).toBeCloseTo(9, 12);
    expect(bohrRadiusM(1, 2)).toBeCloseTo(BOHR_RADIUS / 2, 20);
  });

  it("moves at αc on the first orbit, with period 1.52 × 10⁻¹⁶ s", () => {
    expect(bohrSpeed(1)).toBeCloseTo(2.1877e6, -2);
    expect(bohrSpeed(2) / bohrSpeed(1)).toBeCloseTo(0.5, 12);
    expect(bohrPeriod(1)).toBeCloseTo(1.5198e-16, 19);
    expect(bohrPeriod(2) / bohrPeriod(1)).toBeCloseTo(8, 10);
  });
});

describe("hydrogen lines", () => {
  it("matches the Balmer lines in air from NIST to 0.05 nm", () => {
    const air = (u: number) => hydrogenLine(u, 2).airNm!;
    expect(Math.abs(air(3) - 656.28)).toBeLessThan(0.05); // Hα
    expect(Math.abs(air(4) - 486.13)).toBeLessThan(0.05); // Hβ
    expect(Math.abs(air(5) - 434.05)).toBeLessThan(0.05); // Hγ
    expect(Math.abs(air(6) - 410.17)).toBeLessThan(0.05); // Hδ
  });

  it("gives Lyman-α at 121.57 nm in vacuum, with no air wavelength", () => {
    const lya = hydrogenLine(2, 1);
    expect(Math.abs(lya.vacuumNm - 121.567)).toBeLessThan(0.005);
    expect(lya.airNm).toBeNull();
    expect(lya.series).toBe("lyman");
  });

  it("agrees between the energy route and the Rydberg formula", () => {
    expect(vacuumWavelengthNm(3, 2)).toBeCloseTo(rydbergWavelengthNm(2, 3), 6);
    expect(vacuumWavelengthNm(3, 2)).toBeCloseTo(656.112, 2); // R∞, no reduced mass
    expect(transitionEnergyEv(3, 2)).toBeCloseTo(1.8897, 4);
  });

  it("puts Paschen-α in the infrared near 1875 nm (air)", () => {
    expect(Math.abs(hydrogenLine(4, 3).airNm! - 1875.1)).toBeLessThan(0.2);
  });

  it("has series limits at 91.18 nm (Lyman) and 364.7 nm (Balmer, vacuum)", () => {
    expect(seriesLimitNm(1, 1, PROTON_MASS)).toBeCloseTo(91.176, 2);
    expect(seriesLimitNm(2, 1, PROTON_MASS)).toBeCloseTo(364.71, 1);
  });

  it("names the series by the lower level", () => {
    expect(seriesOf(1)).toBe("lyman");
    expect(seriesOf(2)).toBe("balmer");
    expect(seriesOf(3)).toBe("paschen");
  });

  it("uses an air index near 1.000277 in the visible", () => {
    expect(airRefractiveIndex(589)).toBeCloseTo(1.000277, 6);
    expect(airWavelengthNm(150)).toBeNull();
  });
});

describe("classical collapse", () => {
  it("gives r_e = 2.818 fm and a collapse time of 1.56 × 10⁻¹¹ s from a₀", () => {
    expect(classicalElectronRadius()).toBeCloseTo(2.8179e-15, 18);
    expect(classicalCollapseTime()).toBeCloseTo(1.556e-11, 13);
  });
});

describe("Rutherford scattering", () => {
  it("has k e² = 1.440 MeV·fm and d ≈ 29.5 fm for 7.7 MeV alphas on gold", () => {
    expect(COULOMB_MEV_FM).toBeCloseTo(1.439965, 5);
    expect(closestApproachHeadOnFm(7.7)).toBeCloseTo(29.55, 2);
  });

  it("relates b and θ by b = (d/2) cot(θ/2), both ways", () => {
    const d = 30;
    expect(impactParameter(Math.PI / 2, d)).toBeCloseTo(15, 10);
    expect(deflectionAngle(15, d)).toBeCloseTo(Math.PI / 2, 10);
    expect(deflectionAngle(0, d)).toBeCloseTo(Math.PI, 12);
    for (const theta of [0.1, 0.7, 1.9, 3]) {
      expect(deflectionAngle(impactParameter(theta, d), d)).toBeCloseTo(theta, 10);
    }
  });

  it("gives r_min = d head-on and (d/2)(1 + 1/sin(θ/2)) otherwise", () => {
    expect(minimumDistance(0, 10)).toBeCloseTo(10, 12);
    const theta = deflectionAngle(8, 10);
    expect(minimumDistance(8, 10)).toBeCloseTo(5 * (1 + 1 / Math.sin(theta / 2)), 10);
  });

  it("traces the hyperbola: incoming at height b, out at angle θ, nearest at τ = 0", () => {
    const b = 0.8;
    const start = rutherfordPosition(b, -400);
    expect(start.x).toBeLessThan(-300);
    expect(start.y).toBeCloseTo(b, 2);
    const a = rutherfordPosition(b, 400);
    const c = rutherfordPosition(b, 401);
    const outAngle = Math.atan2(c.y - a.y, c.x - a.x);
    expect(outAngle).toBeCloseTo(deflectionAngle(b, 1), 4);
    const p0 = rutherfordPosition(b, 0);
    expect(Math.hypot(p0.x, p0.y)).toBeCloseTo(minimumDistance(b, 1), 10);
    // Unit asymptotic speed: one d per unit τ.
    expect(Math.hypot(c.x - a.x, c.y - a.y)).toBeCloseTo(1, 2);
  });

  it("turns back at distance d for a head-on shot", () => {
    const p0 = rutherfordPosition(0, 0);
    expect(p0.x).toBeCloseTo(-1, 12);
    expect(p0.y).toBeCloseTo(0, 12);
    expect(rutherfordPosition(0, 50).x).toBeLessThan(-40);
  });
});
