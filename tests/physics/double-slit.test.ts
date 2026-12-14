import { describe, expect, it } from "vitest";
import {
  PHOTONS,
  RUN_SECONDS,
  bandHalfWidth,
  binShares,
  brightFringes,
  envelope,
  fringeSpacing,
  landingPoints,
  oneSlit,
  photonsLanded,
  seededRandom,
  twoSlits,
  twoSlitsPathKnown,
} from "@/lib/physics/double-slit";
import { huygensSum } from "@/lib/physics/electromagnetism/diffraction";

describe("two slits on a distant screen", () => {
  it("agrees with adding up wavelets across both slits", () => {
    const [d, a, nm, L, half, bins] = [0.25, 0.05, 650, 1000, 15, 601];
    const sum = huygensSum({
      slitPositions: [-d / 2, d / 2],
      slitWidth: a,
      wavelengthMm: nm * 1e-6,
      distanceToScreen: L,
      screenHalfWidth: half,
      bins,
    });
    sum.forEach((value, i) => {
      const y = -half + (i / (bins - 1)) * 2 * half;
      expect(Math.abs(twoSlits(y, d, a, nm, L) / 4 - value)).toBeLessThan(0.02);
    });
  });

  it("peaks at 4, is dark halfway between fringes and bright again one spacing on", () => {
    const [d, a, nm, L] = [0.25, 0.05, 650, 1000];
    const dy = fringeSpacing(d, nm, L);
    expect(dy).toBeCloseTo(2.6, 9);
    expect(twoSlits(0, d, a, nm, L)).toBe(4);
    expect(twoSlits(dy / 2, d, a, nm, L)).toBeLessThan(1e-6);
    expect(twoSlits(dy, d, a, nm, L) / envelope(dy, a, nm, L)).toBeCloseTo(1, 5);
  });

  it("puts the first dark band of one slit at λL/a", () => {
    expect(bandHalfWidth(0.05, 650, 1000)).toBeCloseTo(13, 9);
    expect(oneSlit(13, 0.05, 650, 1000)).toBeLessThan(1e-6);
    // sinc² at half that distance: (2/π)²
    expect(oneSlit(6.5, 0.05, 650, 1000)).toBeCloseTo((2 / Math.PI) ** 2, 4);
  });

  it("counts fringes as OpenStax does for d = 3a, where order 3 is missing", () => {
    expect(brightFringes(0.6, 0.2)).toBe(5);
    expect(brightFringes(0.25, 0.05)).toBe(9);
    expect(brightFringes(0.3, 0.05)).toBe(11);
    expect(brightFringes(0.25, 0.1)).toBe(5);
    expect(twoSlits(5 * 2.6, 0.25, 0.05, 650, 1000)).toBeLessThan(1e-6);
  });

  it("sends the same light to the screen with fringes as without", () => {
    const step = 0.01;
    let fringed = 0;
    let plain = 0;
    for (let y = -400; y < 400; y += step) {
      fringed += twoSlits(y, 0.25, 0.05, 650, 1000) * step;
      plain += twoSlitsPathKnown(y, 0.05, 650, 1000) * step;
    }
    expect(fringed / plain).toBeCloseTo(1, 2);
  });

  it("gives the 73 µm between the neutron fringes of 1988", () => {
    // 1.845 nm, 5 m, slits of 21.9 and 22.5 µm with a 104.1 µm wire between
    expect(fringeSpacing(0.1263, 1.845, 5000) * 1000).toBeCloseTo(73, 0);
  });

  it("gives the numbers quoted in the article and the guides", () => {
    expect(fringeSpacing(0.25, 650, 3000)).toBeCloseTo(7.8, 9);
    expect(fringeSpacing(0.25, 450, 1000)).toBeCloseTo(1.8, 9);
    expect(fringeSpacing(0.5, 650, 1000)).toBeCloseTo(1.3, 9);
    expect(bandHalfWidth(0.1, 650, 1000)).toBeCloseTo(6.5, 9);
    expect(bandHalfWidth(0.08, 650, 2000)).toBeCloseTo(16.25, 9);
    expect(fringeSpacing(0.25, 550, 500)).toBeCloseTo(1.1, 9);
    expect(fringeSpacing(0.5, 550, 500)).toBeCloseTo(0.55, 9);
    expect(bandHalfWidth(0.05, 550, 1000)).toBeCloseTo(11, 9);
    expect(bandHalfWidth(0.02, 550, 1000)).toBeCloseTo(27.5, 9);
    expect(bandHalfWidth(0.1, 550, 1000)).toBeCloseTo(5.5, 9);
  });
});

describe("one photon at a time", () => {
  it("starts slowly and ends with the full count", () => {
    expect(photonsLanded(0)).toBe(0);
    expect(photonsLanded(1)).toBeLessThan(4);
    expect(photonsLanded(RUN_SECONDS)).toBe(PHOTONS);
  });

  it("lands photons where the wave pattern says, and never on a dark line", () => {
    const random = seededRandom(1);
    const draws = Array.from({ length: PHOTONS }, random);
    const half = 8;
    const bins = 80;
    const pattern = (y: number) => twoSlits(y, 0.25, 0.02, 550, 500);
    const points = landingPoints(draws, pattern, half);
    const counts = new Array<number>(bins).fill(0);
    points.forEach((y) => counts[Math.min(bins - 1, Math.floor(((y + half) / (2 * half)) * bins))]++);
    const shares = binShares(pattern, half, bins);
    expect(shares.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 12);
    // χ² per bin close to 1
    const chi2 = counts.reduce((s, n, i) => s + (n - PHOTONS * shares[i]) ** 2 / (PHOTONS * shares[i]), 0);
    expect(chi2 / bins).toBeLessThan(1.5);
    expect(points.filter((y) => Math.abs(Math.abs(y) - 0.55) < 0.02).length).toBeLessThan(20);
  });

  it("keeps the same photons when the pattern changes", () => {
    const draws = [0.1, 0.5, 0.9];
    const [low, middle, high] = landingPoints(draws, (y) => twoSlits(y, 0.25, 0.02, 550, 500), 8);
    expect(middle).toBeCloseTo(0, 2);
    expect(low).toBeCloseTo(-high, 2);
  });
});
