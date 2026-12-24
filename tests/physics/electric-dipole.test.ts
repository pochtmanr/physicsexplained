import { describe, expect, it } from "vitest";
import { K_COULOMB } from "@/lib/physics/constants";
import { electricFieldAtPoint } from "@/lib/physics/electric-field";
import { dipoleAxisField, dipoleBisectorField, dipoleFarField, dipoleMoment, electricDipoleTorque } from "@/lib/physics/electric-dipole";
import { solve } from "@/lib/problems/electromagnetism/the-electric-field/the-electric-field-challenge-dipole-on-its-bisector";

const q = 1e-9;
const d = 0.6;
const sources = [{ q, x: d / 2, y: 0 }, { q: -q, x: -d / 2, y: 0 }]; // p along +x

describe("electric dipole", () => {
  it("agrees with adding the two charges, direction included", () => {
    const axis = electricFieldAtPoint(sources, { x: 2, y: 0 });
    expect(axis.x).toBeCloseTo(dipoleAxisField(q, d, 2), 10); // along p
    const side = electricFieldAtPoint(sources, { x: 0, y: 2 });
    expect(side.x).toBeCloseTo(-dipoleBisectorField(q, d, 2), 10); // against p
    expect(side.y).toBeCloseTo(0, 12);
  });

  it("tends to 2kp/r³ and kp/r³", () => {
    const p = dipoleMoment(q, d);
    const far = dipoleFarField(p, 100);
    expect(dipoleAxisField(q, d, 100) / far.axis).toBeCloseTo(1, 4);
    expect(dipoleBisectorField(q, d, 100) / far.bisector).toBeCloseTo(1, 4);
    expect(2 * K_COULOMB * p).toBeCloseTo(10.8, 1);
  });

  it("gives the challenge problem's answer", () => {
    expect(dipoleBisectorField(3e-9, 0.04, 0.1, 8.99e9)).toBeCloseTo(solve().E_P, 6);
  });

  it("is twisted hardest across the field and not at all along it", () => {
    expect(electricDipoleTorque(6.2e-30, 1e6, Math.PI / 2)).toBeCloseTo(6.2e-24, 30);
    expect(electricDipoleTorque(6.2e-30, 1e6, 0)).toBe(0);
  });
});
