import { describe, expect, it } from "vitest";
import { EPSILON_0, K_COULOMB } from "@/lib/physics/constants";
import {
  equivalentRadius,
  joinedSpheres,
  sphereBreakdown,
  spherePotential,
  sphereSurfaceField,
  spheroidBreakdownPotential,
  spheroidSurfaceField,
  tipRadius,
} from "@/lib/physics/sharp-conductor";

describe("spheres", () => {
  it("a 15 cm dome holds 7.5 µC at 450 kV", () => {
    const { potential, charge } = sphereBreakdown(0.15);
    expect(potential).toBeCloseTo(450e3, 6);
    expect(charge * 1e6).toBeCloseTo(7.51, 2);
    expect(spherePotential(charge, 0.15)).toBeCloseTo(potential, 6);
  });

  it("joined spheres share a potential; fields go as the inverse radii", () => {
    const s = joinedSpheres(1e-6, 0.1, 0.01);
    expect(s.q1 + s.q2).toBeCloseTo(1e-6, 15);
    expect(s.q1 / s.q2).toBeCloseTo(10, 9);
    expect(s.e2 / s.e1).toBeCloseTo(10, 9);
    expect(s.e1).toBeCloseTo((K_COULOMB * s.q1) / 0.01, 3);
    expect(spherePotential(s.q2, 0.01)).toBeCloseTo(s.potential, 6);
  });
});

describe("prolate spheroid", () => {
  const body = { a: 0.15, b: 0.05 };

  it("is a sphere when a = b, and close to one when nearly so", () => {
    const e = sphereSurfaceField(1e5, 0.15);
    for (const x of [0, 0.07, 0.15]) {
      expect(spheroidSurfaceField({ a: 0.15, b: 0.15 }, 1e5, x) / e).toBeCloseTo(1, 12);
      expect(spheroidSurfaceField({ a: 0.15, b: 0.15 * (1 - 1e-7) }, 1e5, x) / e).toBeCloseTo(1, 5);
    }
  });

  it("the tip has a/b times the field of the middle", () => {
    expect(spheroidSurfaceField(body, 1e5, 0.15) / spheroidSurfaceField(body, 1e5, 0)).toBeCloseTo(3, 12);
    expect(tipRadius(body)).toBeCloseTo(0.05 / 3, 12);
  });

  it("surface charge ε₀E adds up to the charge that gives the potential", () => {
    const V = 1e5;
    const n = 20000;
    let q = 0;
    for (let i = 0; i < n; i++) {
      const angle = (Math.PI * (i + 0.5)) / n;
      const ring = 2 * Math.PI * body.b * Math.sin(angle);
      const ds = Math.hypot(body.a * Math.sin(angle), body.b * Math.cos(angle)) * (Math.PI / n);
      q += EPSILON_0 * spheroidSurfaceField(body, V, body.a * Math.cos(angle)) * ring * ds;
    }
    expect((K_COULOMB * q) / equivalentRadius(body) / V).toBeCloseTo(1, 6);
  });

  it("that charge does put every point of the surface at one potential", () => {
    // Direct sum of kσ dA / distance over the surface, seen from the axis inside the metal.
    const V = 1e5;
    for (const x of [0, 0.06, 0.12]) {
      let v = 0;
      const n = 20000;
      for (let i = 0; i < n; i++) {
        const angle = (Math.PI * (i + 0.5)) / n;
        const px = body.a * Math.cos(angle);
        const rho = body.b * Math.sin(angle);
        const ds = Math.hypot(body.a * Math.sin(angle), body.b * Math.cos(angle)) * (Math.PI / n);
        const sigma = EPSILON_0 * spheroidSurfaceField(body, V, px);
        v += (K_COULOMB * sigma * 2 * Math.PI * rho * ds) / Math.hypot(px - x, rho);
      }
      expect(v / V).toBeCloseTo(1, 5);
    }
  });

  it("gives the numbers quoted on the page", () => {
    const mv = (b: number, V: number, x: number) => spheroidSurfaceField({ a: 0.15, b }, V, x) / 1e6;
    expect(mv(0.15, 1e5, 0.15)).toBeCloseTo(0.67, 2);
    expect(mv(0.05, 1e5, 0.15)).toBeCloseTo(3.21, 2);
    expect(mv(0.05, 1e5, 0)).toBeCloseTo(1.07, 2);
    expect(spheroidBreakdownPotential({ a: 0.15, b: 0.05 }) / 1e3).toBeCloseTo(93.5, 1);
    expect(spheroidBreakdownPotential({ a: 0.15, b: 0.015 }) / 1e3).toBeCloseTo(13.5, 1);
    expect(tipRadius({ a: 0.15, b: 0.015 })).toBeCloseTo(0.0015, 12);
  });
});
