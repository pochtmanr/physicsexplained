import { describe, expect, it } from "vitest";
import {
  fluxThroughSphere,
  fieldFromSphericalSymmetry,
  fieldFromLineSymmetry,
  fieldFromPlaneSymmetry,
  fluxThroughFlatSurface,
  enclosedCharge,
  chargedSphereField,
  shellSurfaceDensity,
  fieldJump,
} from "@/lib/physics/gauss";
import { EPSILON_0, K_COULOMB } from "@/lib/physics/constants";

describe("fluxThroughSphere", () => {
  it("equals q / ε₀ at r = 1 m", () => {
    expect(fluxThroughSphere(1, 1)).toBeCloseTo(1 / EPSILON_0, 5);
  });

  it("is r-independent — same flux at r = 0.5, 2, and 100 m", () => {
    const q = 3.2e-9;
    const expected = q / EPSILON_0;
    expect(fluxThroughSphere(q, 0.5)).toBeCloseTo(expected, 8);
    expect(fluxThroughSphere(q, 2)).toBeCloseTo(expected, 8);
    expect(fluxThroughSphere(q, 100)).toBeCloseTo(expected, 8);
  });

  it("is the field on the sphere times its area", () => {
    for (const r of [0.1, 1, 7]) {
      const byHand = fieldFromSphericalSymmetry(1e-9, r) * 4 * Math.PI * r * r;
      expect(fluxThroughSphere(1e-9, r)).toBeCloseTo(byHand, 9);
    }
    expect(fluxThroughSphere(1e-9, 1)).toBeCloseTo(112.94, 2);
  });

  it("flips sign with the charge", () => {
    expect(fluxThroughSphere(-2, 1)).toBeCloseTo(-2 / EPSILON_0, 5);
  });
});

describe("fieldFromSphericalSymmetry", () => {
  it("recovers Coulomb's law at r = 1 m, q = 1 C", () => {
    // E = q / (4π ε₀ r²) = k_e · q / r² → k_e for unit q, unit r
    const E = fieldFromSphericalSymmetry(1, 1);
    expect(E).toBeCloseTo(K_COULOMB, -3); // k_e ≈ 8.99e9
    expect(E).toBeCloseTo(8.9875517873681764e9, -3);
  });

  it("falls as 1/r²", () => {
    const near = fieldFromSphericalSymmetry(1, 1);
    const far = fieldFromSphericalSymmetry(1, 2);
    expect(far / near).toBeCloseTo(0.25, 8);
  });

  it("throws for r ≤ 0", () => {
    expect(() => fieldFromSphericalSymmetry(1, 0)).toThrow();
    expect(() => fieldFromSphericalSymmetry(1, -1)).toThrow();
  });
});

describe("fieldFromLineSymmetry", () => {
  it("equals λ / (2π ε₀) at s = 1 m, λ = 1 C/m", () => {
    const E = fieldFromLineSymmetry(1, 1);
    expect(E).toBeCloseTo(1 / (2 * Math.PI * EPSILON_0), 5);
  });

  it("falls as 1/s — doubling distance halves the field", () => {
    const near = fieldFromLineSymmetry(1, 1);
    const far = fieldFromLineSymmetry(1, 2);
    expect(far / near).toBeCloseTo(0.5, 8);
  });

  it("throws for s ≤ 0", () => {
    expect(() => fieldFromLineSymmetry(1, 0)).toThrow();
  });
});

describe("fieldFromPlaneSymmetry", () => {
  it("equals σ / (2 ε₀) at σ = 1 C/m²", () => {
    expect(fieldFromPlaneSymmetry(1)).toBeCloseTo(1 / (2 * EPSILON_0), 5);
  });

  it("is distance-independent (no second argument needed)", () => {
    // Sanity: the function takes only sigma; same input → same output.
    expect(fieldFromPlaneSymmetry(2.5)).toBeCloseTo(2.5 / (2 * EPSILON_0), 5);
  });

  it("flips sign with σ", () => {
    expect(fieldFromPlaneSymmetry(-1)).toBeCloseTo(-1 / (2 * EPSILON_0), 5);
  });
});

describe("fluxThroughFlatSurface", () => {
  it("is E·A face-on, half at 60°, zero edge-on and negative from behind", () => {
    const at = (deg: number) => fluxThroughFlatSurface(200, 0.5, (deg * Math.PI) / 180);
    expect(at(0)).toBe(100);
    expect(at(60)).toBeCloseTo(50, 9);
    expect(at(90)).toBeCloseTo(0, 9);
    expect(at(120)).toBeCloseTo(-50, 9);
  });
});

describe("charged ball and shell (0.80 µC, R = 0.10 m)", () => {
  const Q = 0.8e-6;
  const R = 0.1;

  it("holds an eighth of a ball's charge at half its radius, and none of a shell's", () => {
    expect(enclosedCharge("ball", Q, R, 0.05)).toBeCloseTo(1e-7, 15);
    expect(enclosedCharge("shell", Q, R, 0.0999)).toBe(0);
    for (const kind of ["ball", "shell"] as const) {
      expect(enclosedCharge(kind, Q, R, R)).toBe(Q);
      expect(enclosedCharge(kind, Q, R, 0.3)).toBe(Q);
      expect(enclosedCharge(kind, Q, R, 0)).toBe(0);
    }
    expect(() => enclosedCharge("ball", Q, R, -1)).toThrow();
    expect(() => enclosedCharge("ball", Q, 0, 1)).toThrow();
  });

  it("grows in proportion to r inside the ball and is continuous at its edge", () => {
    expect(chargedSphereField("ball", Q, R, 0)).toBe(0);
    expect(chargedSphereField("ball", Q, R, 0.05) / 3.595e5).toBeCloseTo(1, 3);
    expect(chargedSphereField("ball", Q, R, 0.1) / 7.19e5).toBeCloseTo(1, 3);
    expect(chargedSphereField("ball", Q, R, 0.08) / chargedSphereField("ball", Q, R, 0.04)).toBeCloseTo(2, 9);
    expect(chargedSphereField("ball", Q, R, R * (1 - 1e-9)) / chargedSphereField("ball", Q, R, R)).toBeCloseTo(1, 6);
  });

  it("is a point charge's field outside, for both", () => {
    const point = (K_COULOMB * Q) / 0.04;
    expect(chargedSphereField("ball", Q, R, 0.2)).toBeCloseTo(point, 4);
    expect(chargedSphereField("shell", Q, R, 0.2)).toBeCloseTo(point, 4);
  });

  it("jumps by σ/ε₀ at the shell", () => {
    const sigma = shellSurfaceDensity(Q, R);
    expect(sigma * 1e6).toBeCloseTo(6.366, 3);
    const step = chargedSphereField("shell", Q, R, R) - chargedSphereField("shell", Q, R, R * (1 - 1e-12));
    expect(fieldJump(sigma) / step).toBeCloseTo(1, 9);
  });
});
