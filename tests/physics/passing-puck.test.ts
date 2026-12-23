import { describe, expect, it } from "vitest";
import {
  PUCK_CLOSEST,
  puckAngularMomentum,
  puckArealRate,
  puckState,
} from "@/lib/physics/passing-puck";
import {
  SKATER_L,
  rotationalKE,
  skaterArmLength,
  skaterInertia,
  skaterOmega,
} from "@/lib/physics/angular";

const TIMES = [0, 1.4, 3, 3.7, 5.2, 6];

describe("passing puck", () => {
  it("keeps x·vy − y·vx, with or without the cord", () => {
    for (const cord of [false, true])
      for (const d of [-1.5, -0.5, 0, 0.5, 1])
        for (const t of TIMES) {
          const s = puckState(t, d, cord);
          expect(2 * (s.x * s.vy - s.y * s.vx)).toBeCloseTo(puckAngularMomentum(2, d), 10);
          expect(2 * s.r * s.r * s.omega).toBeCloseTo(puckAngularMomentum(2, d), 10);
          expect(Math.hypot(s.vx, s.vy)).toBeCloseTo(1, 12);
        }
  });
  it("does not jump when the cord goes taut", () => {
    for (const d of [-1, 0.5]) {
      const a = puckState(PUCK_CLOSEST, d, true);
      const b = puckState(PUCK_CLOSEST + 1e-9, d, true);
      for (const key of ["x", "y", "vx", "vy", "r", "omega"] as const) expect(b[key]).toBeCloseTo(a[key], 7);
    }
  });
  it("sweeps equal areas in equal times", () => {
    for (const cord of [false, true]) {
      const d = 1;
      const n = 2000;
      for (const start of [0, 2, 4]) {
        let area = 0;
        for (let i = 0; i < n; i++) {
          const p = puckState(start + i / n, d, cord);
          const q = puckState(start + (i + 1) / n, d, cord);
          area += (p.x * q.y - p.y * q.x) / 2;
        }
        expect(area).toBeCloseTo(puckArealRate(d), 5);
      }
    }
  });
  it("without the cord the sight line turns fastest at the closest point", () => {
    expect(puckState(3, 0.5, false).omega).toBeCloseTo(2, 12);
    expect(puckState(2, 0.5, false).omega).toBeCloseTo(0.4, 12);
    expect(puckState(5, 0.5, true).omega).toBeCloseTo(2, 12);
  });
});

describe("skater of the figure", () => {
  it("matches the numbers in the guide", () => {
    expect(skaterArmLength(0)).toBeCloseTo(1.3, 12);
    expect(skaterInertia(0)).toBeCloseTo(11.93, 2);
    expect(skaterInertia(1)).toBeCloseTo(2.62, 2);
    expect(SKATER_L).toBeCloseTo(23.86, 2);
    expect(skaterOmega(skaterInertia(1), SKATER_L)).toBeCloseTo(9.1, 1);
    expect(rotationalKE(skaterInertia(0), 2)).toBeCloseTo(23.9, 1);
  });
});

describe("values in the dictionary table", () => {
  it("are what the masses, sizes and speeds give", () => {
    const M = 5.9722e24;
    const spin = 0.3308 * M * 6.378137e6 ** 2 * ((2 * Math.PI) / (23.9345 * 3600));
    expect(spin / 1e33).toBeCloseTo(5.9, 1);
    expect((M * 1.49598e11 * 29.78e3) / 1e40).toBeCloseTo(2.7, 1);
    expect((0.07346e24 * 3.844e8 * 1022) / 1e34).toBeCloseTo(2.9, 1);
    expect((0.07 * 1.9884e30 * 6.957e8 ** 2 * 2 * Math.PI) / (609.12 * 3600) / 1e41).toBeCloseTo(1.9, 1);
    expect((1898.13e24 * 7.78479e11 * 13.06e3) / 1e43).toBeCloseTo(1.9, 1);
    expect(1.054571817e-34 / 2 / 1e-35).toBeCloseTo(5.3, 1);
  });
});
