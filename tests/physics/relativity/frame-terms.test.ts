import { describe, expect, it } from "vitest";
import { SPEED_OF_LIGHT } from "@/lib/physics/constants";
import { galileanBoost, galileanVelocityAdd } from "@/lib/physics/relativity/galilean";
import {
  LIGHT_MEASUREMENTS,
  LIGHT_TARGETS,
  armTime,
  cartsInFrame,
  collisionLoss,
  deviationFromC,
  flashPosition,
  imageShift,
  lagPerDay,
  lightTime,
  nowLine,
  pairKineticEnergy,
  pairMomentum,
  speedForLag,
  speedFromShift,
  travellerTime,
  velocitiesAfter,
  type TwoCarts,
} from "@/lib/physics/relativity/frame-terms";

describe("one collision in two frames", () => {
  const sticky: TwoCarts = { m1: 1, m2: 1, u1: 2, u2: 0, restitution: 0 };

  it("matches the hand calculation on the track", () => {
    expect(velocitiesAfter(sticky)).toEqual([1, 1]);
    expect(pairKineticEnergy(sticky, [2, 0])).toBe(2);
    expect(collisionLoss(sticky)).toBe(1);
    // Equal masses that bounce exchange their velocities.
    expect(velocitiesAfter({ ...sticky, restitution: 1 })).toEqual([0, 2]);
  });

  it("conserves momentum and loses the same energy in every frame", () => {
    for (const restitution of [0, 0.5, 1]) {
      for (const frame of [-2, 0, 0.7, 1, 3]) {
        const c = cartsInFrame({ m1: 1, m2: 2, u1: 2, u2: -0.5, restitution }, frame);
        const before = [c.u1, c.u2] as const;
        const after = velocitiesAfter(c);
        expect(pairMomentum(c, after)).toBeCloseTo(pairMomentum(c, before), 12);
        const lost = pairKineticEnergy(c, before) - pairKineticEnergy(c, after);
        expect(lost).toBeCloseTo(collisionLoss(c), 12);
      }
    }
  });

  it("gives the same after-velocities whether the frame is changed before or after", () => {
    const c: TwoCarts = { m1: 1, m2: 2, u1: 2, u2: 0, restitution: 1 };
    const inTrain = velocitiesAfter(cartsInFrame(c, 1));
    velocitiesAfter(c).forEach((v, i) => expect(galileanVelocityAdd(inTrain[i], 1)).toBeCloseTo(v, 12));
  });
});

describe("the Galilean rule used by the rulers", () => {
  it("shifts the place and leaves the time", () => {
    expect(galileanBoost(2, 70, 20)).toEqual({ t: 2, x: 30 });
  });
});

describe("now", () => {
  it("is shared for Newton and tilted for Einstein", () => {
    expect(travellerTime("newton", 0.6, 1, 4)).toBe(1);
    // γ = 1.25 at 0.6 c: t′ = −1.25 × 0.6 × 4 = −3 s; the event ahead is earlier.
    expect(travellerTime("einstein", 0.6, 0, 4)).toBeCloseTo(-3, 12);
    expect(travellerTime("einstein", 0.6, 0, -4)).toBeCloseTo(3, 12);
    expect(travellerTime("einstein", 0, 1.5, 4)).toBe(1.5);
  });

  it("draws the line on which the traveller's clocks agree", () => {
    for (const x of [-4, 0, 3]) {
      expect(travellerTime("einstein", 0.6, nowLine("einstein", 0.6, 2, x), x)).toBeCloseTo(2, 12);
    }
  });
});

describe("a moving clock", () => {
  it("lags by the known amounts", () => {
    // GPS satellite, 3.874 km/s: 7.2 µs a day.
    expect(lagPerDay(3874) * 1e6).toBeCloseTo(7.2, 1);
    // Airliner, 250 m/s: 30 ns a day.
    expect(lagPerDay(250) * 1e9).toBeCloseTo(30.0, 1);
    // γ = 2 at 0.866 c: a whole day.
    expect(lagPerDay(SPEED_OF_LIGHT * Math.sqrt(0.75))).toBeCloseTo(86400, 4);
  });

  it("does not lose the effect to rounding at walking speed", () => {
    const b2 = (1.4 / SPEED_OF_LIGHT) ** 2;
    expect(lagPerDay(1.4) / (43200 * b2)).toBeCloseTo(1, 9);
  });

  it("inverts", () => {
    for (const v of [30, 3000, 2e8]) expect(speedForLag(lagPerDay(v)) / v).toBeCloseTo(1, 9);
  });
});

describe("light travel times", () => {
  it("matches the known values", () => {
    expect(lightTime(LIGHT_TARGETS.moon.distance)).toBeCloseTo(1.282, 3);
    expect(lightTime(LIGHT_TARGETS.sun.distance)).toBeCloseTo(499.0, 1);
    expect(lightTime(LIGHT_TARGETS.satellite.distance)).toBeCloseTo(0.1194, 4);
  });
});

describe("measured values of c", () => {
  it("are in order of time and close in on today's value", () => {
    const years = LIGHT_MEASUREMENTS.map((m) => m.year);
    expect(years).toEqual([...years].sort((a, b) => a - b));
    const by = (id: string) => LIGHT_MEASUREMENTS.find((m) => m.id === id)!;
    expect(deviationFromC(by("foucault"))).toBeCloseTo(-1792.458, 3);
    expect(deviationFromC(by("evenson")) * 1e6).toBeCloseTo(-1800, 0); // mm/s
    expect(Math.abs(deviationFromC(by("michelson1879")))).toBeGreaterThan(by("michelson1879").error!);
  });
});

describe("Foucault's mirror", () => {
  it("gives the shifts he printed for 500 turns a second in 1850", () => {
    // His numbers imply 310 000 km/s, with n = 4/3: 0.375 mm in air and 0.469 mm in water.
    const old = SPEED_OF_LIGHT / 3.1e8;
    expect(imageShift(500, armTime("air", "waves")) * old * 1e3).toBeCloseTo(0.375, 2);
    expect(imageShift(500, armTime("water", "waves")) * old * 1e3).toBeCloseTo(0.469, 2);
    expect(armTime("water", "waves") / armTime("air", "waves")).toBeCloseTo(1.25, 3);
  });

  it("reverses the order in the particle theory", () => {
    expect(armTime("water", "particles")).toBeLessThan(armTime("air", "particles"));
  });

  it("sends a flash to the far mirror and back", () => {
    for (const [path, theory] of [["air", "waves"], ["water", "waves"], ["water", "particles"]] as const) {
      const total = armTime(path, theory);
      expect(flashPosition(path, theory, total / 2)).toBeCloseTo(4, 9);
      expect(flashPosition(path, theory, total)).toBe(0);
      expect(flashPosition(path, theory, total * 0.3)).toBeCloseTo(flashPosition(path, theory, total * 0.7), 9);
    }
  });

  it("gives back his value of 1862 from his own numbers", () => {
    // 400 turns/s, 20.24 m, r = 1.0267 m, shift 0.7 mm.
    expect(speedFromShift(400, 20.24, 1.0267, 0.7e-3) / 1e6).toBeCloseTo(298.4, 1);
  });

  it("agrees with Michelson's log of 5 June 1879", () => {
    // 257.36 turns/s, 1986.23 ft one way, r = 28.672 ft, 114.55 mm: near 299 850 km/s in air.
    const ft = 0.3048;
    const v = speedFromShift(257.36, 1986.23 * ft, 28.672 * ft, 0.11455);
    expect(v / 1e6).toBeGreaterThan(298.5);
    expect(v / 1e6).toBeLessThan(300.5);
  });
});
