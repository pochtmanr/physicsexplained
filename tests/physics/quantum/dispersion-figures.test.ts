import { describe, expect, it } from "vitest";
import { SPEED_OF_LIGHT } from "@/lib/physics/constants";
import {
  CREST_LAG,
  GROUP_PERIODS,
  WAVE_KINDS,
  speedsAt,
  waterGroup,
  waterGroupVelocity,
  waterOmega,
} from "@/lib/physics/quantum/dispersion-figures";
import { matterGroupVelocity } from "@/lib/physics/quantum/wave-packet";
import { ELECTRON_MASS } from "@/lib/physics/constants";

describe("dispersion relation figure", () => {
  it("gives light one speed at every wavenumber", () => {
    for (const k of [2e6, 12e6, 16e6]) {
      const s = speedsAt(WAVE_KINDS.light.omega, k);
      expect(s.phase / SPEED_OF_LIGHT).toBeCloseTo(1, 9);
      expect(s.group / SPEED_OF_LIGHT).toBeCloseTo(1, 7);
    }
  });

  it("gives deep water half, and a matter wave twice", () => {
    for (const k of [0.02, 0.06, 0.2]) {
      const s = speedsAt(WAVE_KINDS.water.omega, k);
      expect(s.group / s.phase).toBeCloseTo(0.5, 6);
    }
    for (const k of [1e9, 6e9, 1e10]) {
      const s = speedsAt(WAVE_KINDS.electron.omega, k);
      expect(s.group / s.phase).toBeCloseTo(2, 6);
      expect(s.group / matterGroupVelocity(k, ELECTRON_MASS)).toBeCloseTo(1, 6);
    }
  });

  it("matches the values quoted in the guide", () => {
    const water = speedsAt(WAVE_KINDS.water.omega, 0.06);
    expect(water.wavelength).toBeCloseTo(104.7, 1);
    expect(water.phase).toBeCloseTo(12.78, 2);
    expect(water.group).toBeCloseTo(6.39, 2);
    const electron = speedsAt(WAVE_KINDS.electron.omega, 6e9);
    expect(electron.wavelength * 1e9).toBeCloseTo(1.047, 3);
    expect(electron.group / 1e5).toBeCloseTo(6.95, 2);
  });

  it("keeps each curve inside its axes", () => {
    for (const s of Object.values(WAVE_KINDS)) {
      const top = s.omega(s.kMax * s.kScale) / s.omegaScale;
      expect(top).toBeLessThan(s.omegaMax);
      expect(top).toBeGreaterThan(0.9 * s.omegaMax);
    }
  });
});

describe("a group of water waves", () => {
  const k = (2 * Math.PI) / 150;

  it("has the analytic slope at every depth", () => {
    for (const depth of [2, 20, 75, 200, 1e5]) {
      const h = k * 1e-4;
      const slope = (waterOmega(k + h, depth) - waterOmega(k - h, depth)) / (2 * h);
      expect(waterGroupVelocity(k, depth) / slope).toBeCloseTo(1, 6);
    }
  });

  it("goes from half the crest speed in deep water to all of it in shallow", () => {
    const ratio = (depth: number) => waterGroupVelocity(k, depth) / (waterOmega(k, depth) / k);
    expect(ratio(200)).toBeCloseTo(0.5, 4);
    expect(ratio(2)).toBeGreaterThan(0.99);
    // Shallow limit: every wave runs at √(gh).
    expect(waterOmega(k, 2) / k).toBeCloseTo(Math.sqrt(9.80665 * 2), 1);
  });

  it("moves its peak at the group velocity while the marked crest passes through", () => {
    const depth = 200;
    const lambda = 150;
    const t = (GROUP_PERIODS * 2 * Math.PI) / waterOmega(k, depth);
    const xs = Array.from({ length: 1801 }, (_, i) => i);
    const wave = waterGroup(xs, t, lambda, depth);
    const peak = wave.reduce((a, b) => (b.envelope > a.envelope ? b : a));
    expect(Math.abs(peak.x - waterGroupVelocity(k, depth) * t)).toBeLessThan(0.05 * lambda);
    expect(peak.envelope).toBeGreaterThan(0.98);
    // The crest starts behind the centre, ends ahead of it, and is still a crest.
    const crest = -CREST_LAG * lambda + (waterOmega(k, depth) / k) * t;
    expect(crest).toBeGreaterThan(peak.x + lambda);
    const [at] = waterGroup([crest], t, lambda, depth);
    expect(at.re / at.envelope).toBeGreaterThan(0.98);
  });
});
