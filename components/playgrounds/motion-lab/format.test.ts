import { describe, expect, it } from "vitest";
import { TRAVEL } from "./controls";
import { angleText, lengthText, massText, niceBelow, numberText } from "./format";

describe("numbers as text", () => {
  it("keep about three figures and a true minus", () => {
    expect([0, -0.001, 1.4055, -12.34, 105.54].map(numberText)).toEqual(["0.00", "0.00", "1.41", "−12.3", "106"]);
    expect([0, 0.004, 0.074, 1.6, 1000].map(lengthText)).toEqual(["0.00 m", "4 mm", "7.4 cm", "1.60 m", "1000 m"]);
    expect([0.003, 0.145, 85].map(massText)).toEqual(["3 g", "145 g", "85 kg"]);
    expect(angleText(-30.2)).toBe("−30°");
  });

  it("finds a round length for a scale bar", () => {
    expect([1.9, 2, 7, 45, 0.03, 834].map(niceBelow)).toEqual([1, 2, 5, 20, 0.02, 500]);
    expect(niceBelow(0)).toBe(1);
  });
});

describe("slider travel", () => {
  it("moves at every step, so the arrow keys never stick", () => {
    for (const travel of Object.values(TRAVEL)) {
      for (let p = 0; p <= travel.steps; p++) expect(travel.toPosition(travel.toValue(p))).toBe(p);
    }
  });

  it("covers the whole range", () => {
    expect(TRAVEL.height.toValue(0)).toBe(0);
    expect(TRAVEL.height.toValue(TRAVEL.height.steps)).toBe(1000);
    expect(TRAVEL.mass.toValue(0)).toBe(0.003);
    expect(TRAVEL.mass.toValue(TRAVEL.mass.steps)).toBe(200);
  });
});
