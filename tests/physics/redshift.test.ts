import { describe, expect, it } from "vitest";
import {
  LINES,
  ageThen,
  crests,
  dopplerStretch,
  modelFlux,
  redshiftOf,
  shifted,
  sizeThen,
  travelTime,
} from "@/lib/physics/redshift";

/** Analytic age of a flat universe with matter and Λ only, Gyr. */
function flatAge(z: number, H0 = 67.4, Om = 0.315) {
  const OL = 1 - Om;
  const hubbleTime = 977.792 / H0;
  return ((2 / (3 * Math.sqrt(OL))) * Math.asinh(Math.sqrt(OL / Om) * (1 + z) ** -1.5)) * hubbleTime;
}

describe("spectral lines", () => {
  it("all shift by the same factor, so their ratios never change", () => {
    const [, ca, hb, , ha] = LINES;
    for (const z of [0, 0.158, 1, 4]) {
      expect(shifted(ha.rest, z) / shifted(hb.rest, z)).toBeCloseTo(1.35, 2);
      for (const line of LINES) expect(redshiftOf(shifted(line.rest, z), line.rest)).toBeCloseTo(z, 12);
    }
    expect(shifted(ca.rest, 1)).toBeCloseTo(790.4, 1);
    expect(shifted(ha.rest, 1)).toBeCloseTo(1312.9, 1);
  });
  it("puts Lyman-alpha of the record galaxy at 1.88 micrometres", () => {
    expect(shifted(LINES[0].rest, 14.44)).toBeCloseTo(1877, 0);
  });
  it("draws bright lines as peaks and dark ones as dips, inside 0 to 1", () => {
    for (const line of LINES) {
      const c = line.centres[0];
      const beside = (modelFlux(c * 0.95) + modelFlux(c * 1.06)) / 2;
      if (line.strength > 0) expect(modelFlux(c)).toBeGreaterThan(beside);
      else expect(modelFlux(c)).toBeLessThan(beside);
    }
    for (let nm = 20; nm < 3500; nm += 1) {
      expect(modelFlux(nm)).toBeGreaterThan(0);
      expect(modelFlux(nm)).toBeLessThan(1);
    }
  });
});

describe("a moving source", () => {
  it("stretches when receding and squeezes when approaching", () => {
    expect(dopplerStretch(0)).toBe(1);
    expect(dopplerStretch(0.6)).toBeCloseTo(2, 12);
    expect(dopplerStretch(-0.6)).toBeCloseTo(0.5, 12);
    // Andromeda, 301 km/s towards us
    expect(dopplerStretch(-301 / 299792.458) - 1).toBeCloseTo(-0.001, 5);
  });
  it.each([-0.95, -0.4, 0, 0.4, 0.95])("has crests one received wavelength apart at β = %s", (beta) => {
    const c = crests(beta, 0.3, 60);
    expect(c.length).toBeGreaterThan(3);
    const toward = c.map((k) => k.centre + k.radius);
    expect(toward[2] - toward[1]).toBeCloseTo(dopplerStretch(beta), 10);
    const away = c.map((k) => k.centre - k.radius);
    expect(away[1] - away[2]).toBeCloseTo(dopplerStretch(-beta), 10);
  });
});

describe("the universe when the light left", () => {
  it("was half its size at z = 1", () => {
    expect(sizeThen(1)).toBe(0.5);
    expect(sizeThen(0)).toBe(1);
    expect(sizeThen(14.44)).toBeCloseTo(0.0648, 4);
  });
  it.each([0, 0.158, 1, 3, 7.642, 14.44])("agrees with the analytic age at z = %s", (z) => {
    // The analytic form leaves out radiation, worth under 1% here.
    expect(Math.abs(ageThen(z) / flatAge(z) - 1)).toBeLessThan(0.01);
    expect(travelTime(z) + ageThen(z)).toBeCloseTo(ageThen(0), 4);
  });
  it("gives the published ages", () => {
    expect(ageThen(0)).toBeCloseTo(13.8, 1);
    expect(ageThen(14.44)).toBeCloseTo(0.28, 1); // ESA: 280 million years
    expect(ageThen(7.642)).toBeCloseTo(0.67, 1); // Wang et al.: 670 million years
    expect(ageThen(1090) * 1e6).toBeGreaterThan(350); // thousands of years
    expect(ageThen(1090) * 1e6).toBeLessThan(400);
  });
});
