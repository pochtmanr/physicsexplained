import { describe, expect, it } from "vitest";
import {
  AIRY_FIRST_ZERO,
  INSTRUMENTS,
  airy,
  airyArgument,
  besselJ1,
  dipBetween,
  exitPupil,
  exitPupilDistance,
  foldAtFlat,
  lightGain,
  magnification,
  rayleighLimit,
  traceTelescopeRay,
  type RayPoint,
} from "@/lib/physics/telescope";
import { telescope } from "@/lib/content/term-articles/telescope";

const slopeOf = (a: RayPoint, b: RayPoint) => (b.y - a.y) / (b.z - a.z);

describe("light paths", () => {
  const base = { fo: 400, fe: 40, zStart: -50, zEnd: 560 };

  it("sends every ray of a star through one point of the focal plane and out parallel", () => {
    for (const slope of [0, 0.01, -0.02]) {
      for (const y of [-30, 0, 12, 30]) {
        const p = traceTelescopeRay({ ...base, y, slope });
        expect(p[2]!.y).toBeCloseTo(slope * 400, 10);
        expect(slopeOf(p[3]!, p[4]!)).toBeCloseTo(-10 * slope, 10);
      }
    }
  });

  it("makes every beam cross the axis at the exit pupil, narrowed by the magnification", () => {
    const z = 440 + exitPupilDistance(400, 40);
    expect(z).toBeCloseTo(484, 10);
    const at = (y: number, slope: number) => traceTelescopeRay({ ...base, zEnd: z, y, slope })[4]!.y;
    expect(at(0, 0.01)).toBeCloseTo(0, 10);
    expect(Math.abs(at(30, 0.01) - at(-30, 0.01))).toBeCloseTo(exitPupil(60, 400, 40), 10);
    expect(exitPupil(60, 400, 40)).toBe(6);
  });

  it("folds at 45° without breaking or stretching a ray", () => {
    const path = traceTelescopeRay({ ...base, y: 30, slope: 0.01 });
    const folded = foldAtFlat(path, 240);
    expect(folded).toHaveLength(path.length + 1);
    const hit = folded.findIndex((p) => Math.abs(p.z - p.y - 240) < 1e-9);
    expect(hit).toBe(2);
    const length = (ps: RayPoint[]) =>
      ps.slice(1).reduce((sum, p, i) => sum + Math.hypot(p.z - ps[i]!.z, p.y - ps[i]!.y), 0);
    expect(length(folded)).toBeCloseTo(length(path), 9);
    // The focus ends up beside the tube, 160 from the axis.
    expect(foldAtFlat(traceTelescopeRay({ ...base, y: 30, slope: 0 }), 240)[3]).toEqual({ z: 240, y: 160 });
  });

  it("gives the readouts quoted in the guide", () => {
    expect(magnification(400, 20)).toBe(20);
    expect(lightGain(70)).toBeCloseTo(100, 10);
    expect(exitPupil(100, 400, 80)).toBe(20);
  });
});

describe("diffraction", () => {
  it("computes J₁", () => {
    expect(besselJ1(1)).toBeCloseTo(0.4400505857, 9);
    expect(besselJ1(5)).toBeCloseTo(-0.3275791376, 9);
    expect(besselJ1(40)).toBeCloseTo(0.1260383180, 8);
    expect(besselJ1(AIRY_FIRST_ZERO)).toBeCloseTo(0, 9);
  });

  it("has its centre, first dark ring and first bright ring in the right places", () => {
    expect(airy(0)).toBe(1);
    expect(airy(AIRY_FIRST_ZERO)).toBeLessThan(1e-15);
    expect(airy(5.1356)).toBeCloseTo(0.0175, 4);
  });

  it("puts Rayleigh's limit at 1.22 λ/D", () => {
    const rad = rayleighLimit(0.5, 1) / ((180 / Math.PI) * 3600);
    expect(rad / 0.5e-6).toBeCloseTo(1.2197, 4);
    expect(airyArgument(rayleighLimit(2, 6.5), 2, 6.5)).toBeCloseTo(AIRY_FIRST_ZERO, 10);
  });

  it("shows a 26 % dip at Rayleigh's limit and none well inside it", () => {
    expect(dipBetween(1)).toBeCloseTo(0.265, 2);
    expect(dipBetween(0.7)).toBeCloseTo(0, 6);
    expect(dipBetween(2)).toBeGreaterThan(0.9);
  });
});

describe("article table", () => {
  it("quotes the computed diffraction limits", () => {
    const order = ["galileo", "newton", "herschel", "yerkes", "hooker", "hale", "hubble", "keck", "jwst"];
    const cells = telescope.table.rows.map((row) => row[row.length - 1]);
    const expected = order.map((id) => {
      const i = INSTRUMENTS.find((x) => x.id === id)!;
      const limit = rayleighLimit(i.wavelength, i.aperture);
      return `${limit >= 1 ? limit.toFixed(1) : limit >= 0.1 ? limit.toFixed(2) : limit.toFixed(3)}″`;
    });
    expect(cells).toEqual(expected);
  });
});
