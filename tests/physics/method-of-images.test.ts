import { describe, it, expect } from "vitest";
import {
  imageChargeForPlane,
  imageChargeForSphere,
  centreImageForSphere,
  fieldAtPlane,
  fieldAtSphere,
  forceFromFixedPartner,
  forceFromGroundedSphere,
  forceFromInsulatedSphere,
  forceOnRealCharge,
  inducedChargeInDisc,
  inducedSigmaPlane,
  leavingLineAngles,
  workFromFixedPartner,
  workFromPlane,
} from "@/lib/physics/method-of-images";
import { ELEMENTARY_CHARGE, EPSILON_0, K_COULOMB, RYDBERG_ENERGY_EV } from "@/lib/physics/constants";
import { electricFieldAtPoint } from "@/lib/physics/electric-field";

describe("imageChargeForPlane", () => {
  it("mirrors a unit + charge to a unit − charge below the plane", () => {
    expect(imageChargeForPlane(1, 1)).toEqual({ q: -1, x: 0, y: -1 });
  });

  it("mirrors a − charge to a + charge below the plane", () => {
    expect(imageChargeForPlane(-2, 3)).toEqual({ q: 2, x: 0, y: -3 });
  });

  it("scales the height linearly", () => {
    const img = imageChargeForPlane(5, 7);
    expect(img.q).toBe(-5);
    expect(img.x).toBe(0);
    expect(img.y).toBe(-7);
  });
});

describe("imageChargeForSphere", () => {
  it("matches Kelvin's formula q' = −qR/a, d' = R²/a", () => {
    expect(imageChargeForSphere(1, 2, 1)).toEqual({ q: -0.5, distance: 0.5 });
  });

  it("places the image deep inside the sphere when the real charge is far away", () => {
    const img = imageChargeForSphere(1, 100, 1);
    expect(img.distance).toBeCloseTo(0.01, 12);
    expect(img.q).toBeCloseTo(-0.01, 12);
  });

  it("approaches a point-charge mirror as the real charge nears the surface", () => {
    // a → R⁺ : image charge → -q, sitting just inside the surface (≈R).
    const R = 1;
    const a = 1.0001;
    const img = imageChargeForSphere(1, a, R);
    expect(img.q).toBeCloseTo(-1, 3);
    expect(img.distance).toBeCloseTo(R, 3);
  });
});

describe("forceOnRealCharge", () => {
  it("is attractive (negative) and equals -K_COULOMB / 4 for q=1, d=1", () => {
    // The real charge feels its image at distance 2d = 2, so |F| = k·q²/(2d)²
    //  = k / 4.  The force pulls it toward the plane → negative.
    expect(forceOnRealCharge(1, 1)).toBeCloseTo(-K_COULOMB / 4, 5);
  });

  it("falls off as 1/d² (doubling d → 1/4 the force)", () => {
    const fNear = forceOnRealCharge(1, 1);
    const fFar = forceOnRealCharge(1, 2);
    expect(fFar / fNear).toBeCloseTo(0.25, 6);
  });

  it("is independent of the sign of q (q² in the formula)", () => {
    expect(forceOnRealCharge(2, 1)).toBeCloseTo(forceOnRealCharge(-2, 1), 12);
  });
});

/** Midpoint rule. */
const integrate = (f: (x: number) => number, lo: number, hi: number, n = 20000) => {
  const h = (hi - lo) / n;
  let sum = 0;
  for (let i = 0; i < n; i++) sum += f(lo + (i + 0.5) * h);
  return sum * h;
};

describe("induced charge on the plane", () => {
  it("is ε₀ times the field of the charge and its image, which is normal to the plane", () => {
    const [q, d, x] = [20e-9, 0.02, 0.013];
    const e = electricFieldAtPoint([{ q, x: 0, y: d }, { q: -q, x: 0, y: -d }], { x, y: 0 });
    expect(e.x / e.y).toBeCloseTo(0, 10);
    expect(fieldAtPlane(q, d, x) / e.y).toBeCloseTo(1, 9);
    expect(inducedSigmaPlane(q, d, x)).toBeCloseTo((-q * d) / (2 * Math.PI * (x * x + d * d) ** 1.5), 12);
  });

  it("matches the hard problem: −7.96 and −2.81 µC/m² for 20 nC at 2 cm", () => {
    expect(inducedSigmaPlane(20e-9, 0.02, 0) * 1e6).toBeCloseTo(-7.96, 2);
    expect(inducedSigmaPlane(20e-9, 0.02, 0.02) * 1e6).toBeCloseTo(-2.81, 2);
  });

  it("adds up over a disc to the closed form, and over the plane to −q", () => {
    const [q, d, w] = [1e-9, 0.5, 1];
    const sum = integrate((x) => inducedSigmaPlane(q, d, x) * 2 * Math.PI * x, 0, w);
    expect(sum / inducedChargeInDisc(q, d, w)).toBeCloseTo(1, 6);
    expect(inducedChargeInDisc(q, d, 1e6 * d) / -q).toBeCloseTo(1, 5);
    expect(inducedChargeInDisc(q, d, d) / -q).toBeCloseTo(0.2929, 4);
  });
});

describe("work to pull a charge off a grounded plane", () => {
  const [q, d] = [15e-9, 0.02];
  it("is the area under the force", () => {
    expect(integrate((z) => -forceOnRealCharge(q, z), d, 0.08) / workFromPlane(q, d, 0.08)).toBeCloseTo(1, 6);
    expect(integrate((z) => forceFromFixedPartner(q, d, z), d, 0.08) / workFromFixedPartner(q, d, 0.08)).toBeCloseTo(1, 6);
  });
  it("gives the exam problem's numbers, half of a real pair", () => {
    expect(-forceOnRealCharge(q, d) * 1e3).toBeCloseTo(1.26, 2);
    expect(workFromPlane(q, d) * 1e6).toBeCloseTo(25.3, 1);
    expect(workFromFixedPartner(q, d) / workFromPlane(q, d)).toBeCloseTo(2, 12);
  });
  it("starts with the same force and falls behind as (z + d)/2z", () => {
    expect(forceFromFixedPartner(q, d, d)).toBeCloseTo(-forceOnRealCharge(q, d), 15);
    expect(workFromPlane(q, d, 0.08) / workFromFixedPartner(q, d, 0.08)).toBeCloseTo(0.625, 12);
  });
  it("holds an electron at 1 nm with 0.36 eV, and makes image levels of Ry/16", () => {
    expect(workFromPlane(ELEMENTARY_CHARGE, 1e-9) / ELEMENTARY_CHARGE).toBeCloseTo(0.36, 3);
    expect(RYDBERG_ENERGY_EV / 16).toBeCloseTo(0.85, 3);
  });
});

describe("sphere", () => {
  it("holds the whole surface at V = 0", () => {
    const [a, R] = [1.2, 0.5];
    const image = imageChargeForSphere(1, a, R);
    for (const t of [0, 0.7, 1.9, Math.PI]) {
      const [x, y] = [R * Math.cos(t), R * Math.sin(t)];
      expect(1 / Math.hypot(x - a, y) + image.q / Math.hypot(x - image.distance, y)).toBeCloseTo(0, 12);
    }
  });

  it("matches the challenge problem: 20.0 µN at a = 2R", () => {
    expect(forceFromGroundedSphere(10e-9, 0.2, 0.1) * 1e6).toBeCloseTo(-20, 1);
  });

  it("becomes the plane when the charge is close to a large sphere", () => {
    expect(forceFromGroundedSphere(1e-9, 100.01, 100) / forceOnRealCharge(1e-9, 0.01)).toBeCloseTo(1, 3);
  });

  it("carries a surface charge that adds up to the images", () => {
    const [q, a, R] = [1e-9, 1.2, 0.5];
    const total = (centre: number) =>
      integrate((t) => EPSILON_0 * fieldAtSphere(q, a, R, t, centre) * 2 * Math.PI * R * R * Math.sin(t), 0, Math.PI);
    expect(total(0) / imageChargeForSphere(q, a, R).q).toBeCloseTo(1, 5);
    expect(total(centreImageForSphere(q, a, R)) / q).toBeCloseTo(0, 6);
    expect(total(centreImageForSphere(q, a, R, 3 * q)) / q).toBeCloseTo(3, 5);
  });

  it("attracts a charge weakly when insulated and neutral, as 1/a⁵ far away", () => {
    const far = forceFromInsulatedSphere(1e-9, 100, 0.5) / forceFromInsulatedSphere(1e-9, 200, 0.5);
    expect(far).toBeCloseTo(32, 1);
    expect(forceFromInsulatedSphere(1e-9, 1.2, 0.5) / forceFromGroundedSphere(1e-9, 1.2, 0.5)).toBeCloseTo(0.317, 3);
  });

  it("attracts even a like charge q = Q nearer than the golden ratio times R", () => {
    const golden = (1 + Math.sqrt(5)) / 2;
    expect(forceFromInsulatedSphere(1e-9, golden, 1, 1e-9) / 1e-9).toBeCloseTo(0, 9);
    expect(forceFromInsulatedSphere(1e-9, 1.5, 1, 1e-9)).toBeLessThan(0);
    expect(forceFromInsulatedSphere(1e-9, 2, 1, 1e-9)).toBeGreaterThan(0);
  });

  it("sends the far side's lines out where the field points outward, equal flux each", () => {
    const [a, R] = [1.2, 0.5];
    const centre = centreImageForSphere(1, a, R);
    const angles = leavingLineAngles(a, R, 4);
    expect([...angles].sort((p, r) => p - r)).toEqual(angles);
    const flux = (lo: number, hi: number) =>
      integrate((t) => Math.max(0, fieldAtSphere(1, a, R, t, centre)) * Math.sin(t), lo, hi);
    expect(fieldAtSphere(1, a, R, angles[0], centre)).toBeGreaterThan(0);
    expect(flux(angles[1], angles[2]) / flux(angles[0], angles[1])).toBeCloseTo(1, 3);
  });
});
