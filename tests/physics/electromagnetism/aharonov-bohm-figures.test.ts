import { describe, expect, it } from "vitest";
import {
  AB_SLIT_RATIO,
  abCentreIntensity,
  abElectronHits,
  abEnvelope,
  abIntensity,
  abPathIntegral,
  abPathPoint,
  abVectorPotential,
  fluxQuantum,
  fluxQuantumDiameter,
  fringeOffset,
  hologramIntensity,
  ringFlux,
  ringPhase,
} from "@/lib/physics/electromagnetism/aharonov-bohm";
import { ELECTRON_MASS, ELEMENTARY_CHARGE, H_BAR, PLANCK_CONSTANT } from "@/lib/physics/constants";

const range = (lo: number, hi: number, n: number) =>
  Array.from({ length: n + 1 }, (_, i) => lo + ((hi - lo) * i) / n);

describe("fringes with flux between the paths", () => {
  it("never rise above the envelope, which does not depend on the flux", () => {
    for (const flux of [0, 0.3, 0.5, 1, 1.7]) {
      for (const s of range(-3.5, 3.5, 200)) {
        expect(abIntensity(s, flux)).toBeLessThanOrEqual(abEnvelope(s) + 1e-12);
      }
      // A bright fringe sits at s = flux and touches the envelope there.
      expect(abIntensity(flux, flux)).toBeCloseTo(abEnvelope(flux), 12);
    }
    expect(abEnvelope(0)).toBe(1);
    expect(abEnvelope(AB_SLIT_RATIO)).toBeCloseTo(0, 12);
  });

  it("repeat with period h/e, and only there", () => {
    for (const s of range(-3, 3, 40)) {
      expect(abIntensity(s, 1.3)).toBeCloseTo(abIntensity(s, 0.3), 12);
    }
    expect(abIntensity(0, 0.5)).toBeCloseTo(0, 12);
    expect(abIntensity(0, 1)).toBeCloseTo(1, 12);
  });

  it("move as a whole when the field is on the paths", () => {
    for (const s of range(-2, 2, 40)) {
      expect(abIntensity(s + 0.7, 0.7, "beam")).toBeCloseTo(abIntensity(s, 0), 12);
    }
  });

  it("move by the distance the Lorentz force would bend the beam", () => {
    // Strip of field of width w: angle qBw/p; flux between the paths B·w·d.
    const [b, w, d, L, v] = [1e-5, 1e-3, 2e-6, 0.5, 5e7];
    const p = ELECTRON_MASS * v;
    const bend = ((ELEMENTARY_CHARGE * b * w) / p) * L;
    const spacing = ((PLANCK_CONSTANT / p) * L) / d;
    const flux = (b * w * d) / fluxQuantum(ELEMENTARY_CHARGE);
    expect(flux * spacing).toBeCloseTo(bend, 15);
    expect((flux * spacing) / bend).toBeCloseTo(1, 10);
  });

  it("have half the period for a charge of 2e", () => {
    expect(abCentreIntensity(0.5, 1)).toBeCloseTo(0, 12);
    expect(abCentreIntensity(0.5, 2)).toBeCloseTo(1, 12);
    expect(abCentreIntensity(0.25, 2)).toBeCloseTo(0, 12);
  });
});

describe("electrons landing one by one", () => {
  it("fill the pattern, and the first ones do not depend on how many follow", () => {
    const many = abElectronHits(4000, 0.5);
    expect(abElectronHits(50, 0.5)).toEqual(many.slice(0, 50));
    for (const h of many) {
      expect(Math.abs(h.s)).toBeLessThanOrEqual(3.5);
      expect(h.across).toBeGreaterThanOrEqual(0);
      expect(h.across).toBeLessThan(1);
    }
    const share = (lo: number, hi: number) => many.filter((h) => h.s >= lo && h.s < hi).length / many.length;
    const area = (lo: number, hi: number) =>
      range(lo, hi, 2000).reduce((sum, s) => sum + abIntensity(s, 0.5), 0) * (hi - lo);
    for (const [lo, hi] of [[-0.1, 0.1], [0.4, 0.6], [1, 2], [-3, 0]]) {
      expect(share(lo, hi)).toBeCloseTo(area(lo, hi) / area(-3.5, 3.5), 2);
    }
  });

  it("keep their average place while the field is in the coil", () => {
    const mean = (flux: number, field: "coil" | "beam") => {
      const hits = abElectronHits(4000, flux, field, 12, 4000);
      return hits.reduce((sum, h) => sum + h.s, 0) / hits.length;
    };
    // Half a fringe turns the middle dark but pushes the beam nowhere.
    expect(Math.abs(mean(0.5, "coil"))).toBeLessThan(0.05);
    expect(mean(0.5, "beam")).toBeGreaterThan(0.4);
  });
});

describe("line integral along the two paths", () => {
  const numeric = (path: 1 | 2, gauge: number, end: number) => {
    const n = 20000;
    let sum = 0;
    for (let i = 0; i < n; i++) {
      const a = abPathPoint((end * i) / n, path);
      const b = abPathPoint((end * (i + 1)) / n, path);
      const f = abVectorPotential((a.x + b.x) / 2, (a.y + b.y) / 2, gauge);
      sum += f.x * (b.x - a.x) + f.y * (b.y - a.y);
    }
    return sum;
  };

  it("matches the integral done step by step, in any gauge", () => {
    for (const gauge of [-0.5, 0, 0.3]) {
      for (const end of [0.2, 0.5, 1]) {
        expect(abPathIntegral(end, 1, gauge)).toBeCloseTo(numeric(1, gauge, end), 5);
        expect(abPathIntegral(end, 2, gauge)).toBeCloseTo(numeric(2, gauge, end), 5);
      }
    }
  });

  it("changes with the gauge on each path, but not in the difference", () => {
    expect(abPathIntegral(1, 1)).toBeCloseTo(0.5, 12);
    expect(abPathIntegral(1, 2)).toBeCloseTo(-0.5, 12);
    expect(abPathIntegral(1, 1, 0.5)).toBeCloseTo(1, 12);
    expect(abPathIntegral(1, 2, 0.5)).toBeCloseTo(0, 12);
    for (const gauge of [-0.5, 0.1, 0.5]) {
      expect(abPathIntegral(1, 1, gauge) - abPathIntegral(1, 2, gauge)).toBeCloseTo(1, 12);
    }
  });

  it("has no field along the way: the curl of A is zero outside the coil", () => {
    const h = 1e-5;
    for (const [x, y] of [[0, 0.55], [-0.8, 0.3], [0.5, -0.4]]) {
      const curl =
        (abVectorPotential(x + h, y, 0.4).y - abVectorPotential(x - h, y, 0.4).y) / (2 * h) -
        (abVectorPotential(x, y + h, 0.4).x - abVectorPotential(x, y - h, 0.4).x) / (2 * h);
      expect(curl).toBeCloseTo(0, 6);
    }
  });
});

describe("the ring", () => {
  it("allows only 0 or half a fringe when superconducting", () => {
    for (const flux of range(0, 4, 80)) {
      const offset = fringeOffset(ringPhase(ringFlux(flux, true)));
      expect(Math.min(offset, Math.abs(offset - 0.5))).toBeCloseTo(0, 9);
    }
    expect(fringeOffset(ringPhase(ringFlux(1.2, true)))).toBeCloseTo(0.5, 12);
    expect(fringeOffset(ringPhase(ringFlux(1.2, false)))).toBeCloseTo(0.6, 12);
    expect(fringeOffset(ringPhase(2))).toBeCloseTo(0, 12);
  });

  it("puts the bright fringe in the hole at the offset", () => {
    expect(hologramIntensity(0, 0)).toBeCloseTo(1, 12);
    expect(hologramIntensity(0.5, Math.PI)).toBeCloseTo(1, 12);
    expect(hologramIntensity(0, Math.PI)).toBeCloseTo(0, 12);
  });
});

describe("numbers quoted in the articles", () => {
  it("flux quanta and the circles that hold them", () => {
    expect(fluxQuantum(ELEMENTARY_CHARGE) * 1e15).toBeCloseTo(4.1357, 4);
    expect(fluxQuantum(2 * ELEMENTARY_CHARGE) * 1e15).toBeCloseTo(2.0678, 4);
    expect(fluxQuantumDiameter(50e-6, ELEMENTARY_CHARGE) * 1e6).toBeCloseTo(10.3, 1);
    expect(fluxQuantumDiameter(0.01, ELEMENTARY_CHARGE) * 1e9).toBeCloseTo(726, 0);
    expect(fluxQuantumDiameter(1, ELEMENTARY_CHARGE) * 1e9).toBeCloseTo(72.6, 1);
    // Field step per h/e through a ring 1 µm across, and phase per femtoweber.
    expect((fluxQuantum(ELEMENTARY_CHARGE) / (Math.PI * 0.25e-12)) * 1e3).toBeCloseTo(5.27, 2);
    expect((ELEMENTARY_CHARGE * 1e-15) / H_BAR).toBeCloseTo(1.519, 3);
    // A bar of iron 1 µm across, magnetised to 2 T.
    expect((2 * Math.PI * 0.25e-12) / fluxQuantum(ELEMENTARY_CHARGE)).toBeCloseTo(380, 0);
  });
});
