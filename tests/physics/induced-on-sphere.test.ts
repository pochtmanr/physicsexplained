import { describe, expect, it } from "vitest";
import { K_COULOMB } from "@/lib/physics/constants";
import { forceOnRealCharge } from "@/lib/physics/method-of-images";
import {
  axisImages, ballPotential, ballSurfaceCharge, conductorPotential, forceBetweenChargeAndBall, forceFromImages,
  groundedBallCharge, imagePotential, inductionState,
} from "@/lib/physics/induced-on-sphere";

const Q = -50e-9;
const R = 0.05;
const a = 0.1;

/** Total of the surface charge, added up in rings. */
function total(net: number) {
  const n = 4000;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const th = (Math.PI * (i + 0.5)) / n;
    sum += ballSurfaceCharge(th, net, Q, a, R) * 2 * Math.PI * R * R * Math.sin(th) * (Math.PI / n);
  }
  return sum;
}

describe("charge induced on a metal ball", () => {
  it("draws −QR/a from the ground and brings the ball to zero potential", () => {
    expect(groundedBallCharge(Q, a, R)).toBeCloseTo(25e-9, 15);
    expect(ballPotential(groundedBallCharge(Q, a, R), Q, a, R)).toBeCloseTo(0, 6);
  });
  it("has a surface charge that adds up to the charge on the ball", () => {
    for (const net of [0, 25e-9, -10e-9]) expect(total(net) * 1e9).toBeCloseTo(net * 1e9, 4);
    expect(ballSurfaceCharge(0, 0, Q, a, R)).toBeGreaterThan(0);
    expect(ballSurfaceCharge(Math.PI, 0, Q, a, R)).toBeLessThan(0);
  });
  it("pulls a neutral ball, and falls with the fifth power of a large distance", () => {
    expect(forceBetweenChargeAndBall(0, Q, a, R)).toBeLessThan(0);
    expect(forceBetweenChargeAndBall(0, Q, 5, R) / forceBetweenChargeAndBall(0, Q, 10, R)).toBeCloseTo(32, 1);
  });
  it("leaves the opposite charge only if the finger goes first", () => {
    expect(inductionState(4, "right", Q, a, R)).toEqual({ rodNear: false, touched: false, net: 25e-9 });
    expect(inductionState(4, "wrong", Q, a, R).net).toBe(0);
    expect(inductionState(1, "right", Q, a, R).net).toBe(0);
  });
});

describe("image charges along the axis", () => {
  const q = 1e-9;
  it("give the potential of the conductor at both ends of a ball and on a plane", () => {
    for (const kind of ["plane", "groundedBall", "insulatedBall"] as const) {
      const images = axisImages(kind, q, 0.7, 0.5);
      const v = conductorPotential(kind, q, 0.7, 0.5);
      expect(imagePotential(0, q, 0.7, images)).toBeCloseTo(v, 8);
      if (kind !== "plane") expect(imagePotential(-1, q, 0.7, images)).toBeCloseTo(v, 8);
    }
    expect(conductorPotential("insulatedBall", q, 0.7, 0.5)).toBeCloseTo((K_COULOMB * q) / 1.2, 9);
  });
  it("give the known forces", () => {
    expect(forceFromImages(q, 0.5, axisImages("plane", q, 0.5, 0.5))).toBeCloseTo(forceOnRealCharge(q, 0.5), 18);
    expect(forceFromImages(q, 0.7, axisImages("groundedBall", q, 0.7, 0.5)) * 1e9).toBeCloseTo(-3.81, 2);
    expect(forceFromImages(q, 0.7, axisImages("insulatedBall", q, 0.7, 0.5)))
      .toBeCloseTo(forceBetweenChargeAndBall(0, q, 1.2, 0.5), 18);
  });
});
