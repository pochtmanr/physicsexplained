import { describe, expect, it } from "vitest";
import {
  EYE_LIMIT_MM,
  VEGA_DECLINATION,
  arcLengthMm,
  finestReadableArcmin,
  finestStep,
  heldQuadrant,
  latitudeFromMeridian,
  meridianAltitude,
  plumbReading,
  scaleMark,
  transversalDots,
} from "@/lib/physics/quadrant";

describe("the plumb line", () => {
  it.each([0, 1, 23.5, 45, 51.5, 89, 90])("reads the tilt of the sights: %s°", (tilt) => {
    const q = heldQuadrant(tilt);
    expect(plumbReading(q)).toBeCloseTo(tilt, 9);
    // The mark for that angle hangs straight below the corner, on the arc.
    const mark = scaleMark(tilt, tilt);
    expect(mark.x).toBeCloseTo(q.corner.x, 12);
    expect(mark.y).toBeCloseTo(q.corner.y - 1, 12);
  });

  it("has 90 at the eye and 0 at the far end of the arc, at a right angle", () => {
    for (const tilt of [0, 30, 72]) {
      const { eye, corner, zeroEnd } = heldQuadrant(tilt);
      expect(scaleMark(tilt, 90).x).toBeCloseTo(eye.x, 12);
      expect(scaleMark(tilt, 90).y).toBeCloseTo(eye.y, 12);
      expect(scaleMark(tilt, 0).x).toBeCloseTo(zeroEnd.x, 12);
      expect(scaleMark(tilt, 0).y).toBeCloseTo(zeroEnd.y, 12);
      const dot =
        (eye.x - corner.x) * (zeroEnd.x - corner.x) + (eye.y - corner.y) * (zeroEnd.y - corner.y);
      expect(dot).toBeCloseTo(0, 12);
    }
  });
});

describe("latitude", () => {
  it("comes back from a meridian altitude on either side of the zenith", () => {
    for (const lat of [10, 30, 38, 40, 52, 70]) {
      for (const dec of [0, VEGA_DECLINATION]) {
        const alt = meridianAltitude(lat, dec);
        expect(latitudeFromMeridian(alt, dec, lat >= dec)).toBeCloseTo(lat, 9);
      }
    }
  });
  it("puts the equinox Sun at 38° in latitude 52° and the pole at the latitude", () => {
    expect(meridianAltitude(52, 0)).toBe(38);
    expect(90 - Math.abs(90 - 52)).toBe(52);
  });
});

describe("the size of an arcminute", () => {
  it("matches the real instruments", () => {
    expect(arcLengthMm(2, 1)).toBeCloseTo(0.58, 2);
    expect(arcLengthMm(0.067, 1)).toBeCloseTo(0.0195, 4);
    expect(arcLengthMm(40, 1)).toBeCloseTo(11.64, 2);
    // Samarkand: the sources give about 70 cm to the degree.
    expect(arcLengthMm(40, 60)).toBeCloseTo(698, 0);
  });
  it("meets the eye's limit at a radius of 25 cm", () => {
    expect(EYE_LIMIT_MM).toBeCloseTo(0.0727, 4);
    expect(finestReadableArcmin(0.25)).toBeCloseTo(1, 9);
    expect(finestReadableArcmin(2) * 60).toBeCloseTo(7.5, 6);
  });
  it("chooses divisions that fit", () => {
    const steps = [60, 10, 1];
    expect(finestStep(0.067, steps, 1)).toBe(60);
    expect(finestStep(2, steps, 1)).toBe(10);
    expect(finestStep(40, steps, 1)).toBe(1);
    expect(finestStep(0.01, steps, 1)).toBe(60);
  });
  it("runs a transversal from one division to the next", () => {
    const dots = transversalDots(10);
    expect(dots[0]).toEqual({ along: 0, down: 0 });
    expect(dots[6]).toEqual({ along: 0.6, down: 0.6 });
    expect(dots[10]).toEqual({ along: 1, down: 1 });
  });
});
