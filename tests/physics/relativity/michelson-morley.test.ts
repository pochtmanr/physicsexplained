import { describe, expect, it } from "vitest";
import { SPEED_OF_LIGHT } from "@/lib/physics/constants";
import {
  ANGLES_1887,
  EARTH_ORBITAL_SPEED,
  FINAL_MEAN_1887,
  FRINGE_PER_DIVISION,
  JULY_1887,
  MICHELSON_1887_ARM_LENGTH,
  MICHELSON_1887_WAVELENGTH,
  RUNS_1887,
  acrossLightAt,
  alongLightAt,
  change1887,
  contractedArm,
  delayInFringes,
  fittedChange1887,
  foldRun,
  points1887,
  predictedFringeShift,
  predictedFringeShiftAtAngle,
  predictionAtMark,
  roundTripAcross,
  roundTripAlong,
  speedThroughAether,
  windFromFringeChange,
  type SeriesId,
} from "@/lib/physics/relativity/michelson-morley";

const SERIES: readonly SeriesId[] = ["noon", "evening"];

describe("the two round trips", () => {
  it("gives 2L/c for both arms at rest", () => {
    expect(roundTripAlong(1, 0, 1)).toBe(2);
    expect(roundTripAcross(1, 0, 1)).toBe(2);
  });
  it("matches a hand calculation at v = 0.6c: 3.125 and 2.5 arm times", () => {
    expect(roundTripAlong(1, 0.6, 1)).toBeCloseTo(3.125, 12);
    expect(roundTripAcross(1, 0.6, 1)).toBeCloseTo(2.5, 12);
  });
  it("is equal once the along-arm is contracted", () => {
    for (const beta of [1e-4, 0.3, 0.6, 0.95]) {
      expect(roundTripAlong(contractedArm(1, beta), beta, 1)).toBeCloseTo(roundTripAcross(1, beta, 1), 10);
    }
  });
  it("refuses speeds of c and above", () => {
    expect(() => roundTripAlong(1, 1)).toThrow(RangeError);
    expect(() => roundTripAcross(1, -1)).toThrow(RangeError);
  });
  it("turns the difference into fringes", () => {
    const exact = (SPEED_OF_LIGHT * (roundTripAlong(11, 0.5) - roundTripAcross(11, 0.5))) / 5.5e-7;
    expect(delayInFringes(11, 5.5e-7, 0.5) / exact).toBeCloseTo(1, 9);
    // At the Earth's speed: half of the change on turning.
    const beta = EARTH_ORBITAL_SPEED / SPEED_OF_LIGHT;
    expect(delayInFringes(11, 5.5e-7, beta)).toBeCloseTo(change1887() / 2, 6);
  });
});

describe("light paths in the aether's frame", () => {
  it("move at speed 1 and come home to the splitter", () => {
    for (const beta of [0, 0.3, 0.6]) {
      for (const [at, home] of [
        [(t: number) => alongLightAt(t, beta), roundTripAlong(1, beta, 1)],
        [(t: number) => acrossLightAt(t, beta), roundTripAcross(1, beta, 1)],
      ] as const) {
        const a = at(0.2);
        const b = at(0.3);
        expect(Math.hypot(b.x - a.x, b.y - a.y)).toBeCloseTo(0.1, 12);
        expect(at(home).x).toBeCloseTo(beta * home, 12);
        expect(at(home).y).toBeCloseTo(0, 12);
        expect(at(home + 5)).toEqual(at(home));
      }
    }
  });
  it("reaches the mirrors where the mirrors are", () => {
    expect(alongLightAt(1 / 0.4, 0.6).x).toBeCloseTo(1 + 0.6 * 2.5, 12);
    expect(acrossLightAt(1.25, 0.6)).toEqual({ x: 0.75, y: expect.closeTo(1, 12) });
  });
});

describe("the expected fringe shift", () => {
  it("is the paper's 0.4 fringe for 11 m, and its 0.04 for the 1881 instrument", () => {
    expect(MICHELSON_1887_WAVELENGTH).toBeCloseTo(5.5e-7, 12);
    expect(change1887()).toBeCloseTo(0.3947, 4);
    expect(predictedFringeShift(1.2, 6e-7, EARTH_ORBITAL_SPEED)).toBeCloseTo(0.0395, 4);
  });
  it("grows with L and v² and falls with λ", () => {
    const one = predictedFringeShift(11, 5.5e-7, 3e4);
    expect(predictedFringeShift(22, 5.5e-7, 3e4) / one).toBeCloseTo(2, 12);
    expect(predictedFringeShift(11, 11e-7, 3e4) / one).toBeCloseTo(0.5, 12);
    expect(predictedFringeShift(11, 5.5e-7, 1.5e4) / one).toBeCloseTo(0.25, 12);
    expect(predictedFringeShift(11, 5.5e-7, 0)).toBe(0);
  });
  it("swings by the whole change over 90°, so its amplitude is half of it", () => {
    const at = (deg: number) => predictedFringeShiftAtAngle(11, 5.5e-7, 3e4, (deg * Math.PI) / 180);
    const change = predictedFringeShift(11, 5.5e-7, 3e4);
    expect(at(0)).toBeCloseTo(change / 2, 12);
    expect(at(0) - at(90)).toBeCloseTo(change, 12);
    expect(at(45)).toBeCloseTo(0, 12);
    expect(at(200)).toBeCloseTo(at(20), 12);
    expect(predictionAtMark(45, 3e4) - predictionAtMark(135, 3e4)).toBeCloseTo(change, 12);
  });
  it("inverts: the authors' limits are a quarter and a sixth of the orbital speed", () => {
    const wind = (part: number) =>
      windFromFringeChange(part * change1887(), MICHELSON_1887_ARM_LENGTH, MICHELSON_1887_WAVELENGTH) /
      EARTH_ORBITAL_SPEED;
    expect(wind(1)).toBeCloseTo(1, 12);
    expect(wind(1 / 20)).toBeLessThan(1 / 4);
    expect(wind(1 / 40)).toBeLessThan(1 / 6);
  });
  it("rejects impossible instruments", () => {
    expect(() => predictedFringeShift(0, 5.5e-7, 3e4)).toThrow(RangeError);
    expect(() => predictedFringeShift(11, 0, 3e4)).toThrow(RangeError);
    expect(() => windFromFringeChange(-1, 11, 5.5e-7)).toThrow(RangeError);
  });
});

describe("the readings of July 1887", () => {
  it.each(SERIES)("has 17 marks a run and reproduces the paper's final means (%s)", (series) => {
    for (const run of RUNS_1887[series]) expect(run.readings).toHaveLength(17);
    const folded = RUNS_1887[series].map(foldRun);
    ANGLES_1887.forEach((_, i) => {
      const mean = folded.reduce((s, f) => s + f[i], 0) / folded.length;
      // The paper rounds twice on the way.
      expect(Math.abs(mean - FINAL_MEAN_1887[series][i])).toBeLessThan(0.0015);
    });
    expect(FRINGE_PER_DIVISION).toBe(0.02);
  });
  it.each(SERIES)("leaves points far below the prediction once the drift is out (%s)", (series) => {
    const points = points1887(series);
    expect(points[0].shift).toBeCloseTo(0, 12);
    expect(points[8].shift).toBeCloseTo(0, 12);
    expect(Math.max(...points.map((p) => Math.abs(p.shift)))).toBeLessThan(0.025);
  });
  it("fits waves of 0.023 and 0.013 fringe, against the 0.39 expected", () => {
    expect(fittedChange1887("noon")).toBeCloseTo(0.0229, 4);
    expect(fittedChange1887("evening")).toBeCloseTo(0.0129, 4);
  });
});

describe("a year in the wind", () => {
  const speed = (part: number, drift: number) => {
    const v = speedThroughAether(part, drift);
    return Math.hypot(v.x, v.y);
  };
  it("is the orbital speed all year when the Sun is at rest", () => {
    for (const part of [0, 0.3, 0.8]) expect(speed(part, 0)).toBeCloseTo(EARTH_ORBITAL_SPEED, 6);
  });
  it("can vanish in July and is then doubled in January", () => {
    expect(speed(JULY_1887, EARTH_ORBITAL_SPEED)).toBeCloseTo(0, 6);
    expect(speed(JULY_1887 + 0.5, EARTH_ORBITAL_SPEED)).toBeCloseTo(2 * EARTH_ORBITAL_SPEED, 6);
  });
});
