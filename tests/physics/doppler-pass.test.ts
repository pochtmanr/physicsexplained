import { describe, expect, it } from "vitest";
import { C_LIGHT_SI, C_SOUND_SI, machConeAngle } from "@/lib/physics/doppler";
import {
  coneReach,
  echoShift,
  heardSound,
  lightRatio,
  listenerMovesRatio,
  semitones,
  sourceMovesRatio,
} from "@/lib/physics/doppler-pass";

const C = C_SOUND_SI;
const kmh = (v: number) => v / 3.6;

describe("a source driving past", () => {
  it("accounts for the sound's travel time", () => {
    for (const t of [-3, -0.4, 0, 0.1, 2.5]) {
      const h = heardSound(t, 30, 12);
      expect(h.sentAt).toBeLessThan(t);
      expect(h.sentAt + h.delay).toBeCloseTo(t, 12);
      expect(Math.hypot(12, h.sentFrom) / C).toBeCloseTo(h.delay, 12);
    }
  });

  it("has the pitch that the arrival rate of crests gives", () => {
    const e = 1e-5;
    for (const t of [-2, -0.1, 0, 0.3, 2]) {
      const rate = (heardSound(t + e, 33, 8).sentAt - heardSound(t - e, 33, 8).sentAt) / (2 * e);
      expect(heardSound(t, 33, 8).ratio).toBeCloseTo(rate, 7);
    }
  });

  it("only ever falls, between the two head-on values", () => {
    for (const miss of [5, 40]) {
      let last = Infinity;
      for (let t = -5; t <= 5; t += 0.05) {
        const { ratio } = heardSound(t, kmh(100), miss);
        expect(ratio).toBeLessThan(last);
        expect(ratio).toBeLessThan(sourceMovesRatio(kmh(100) / C));
        expect(ratio).toBeGreaterThan(sourceMovesRatio(-kmh(100) / C));
        last = ratio;
      }
    }
    expect(heardSound(-1e4, 30, 5).ratio).toBeCloseTo(C / (C - 30), 6);
    expect(heardSound(1e4, 30, 5).ratio).toBeCloseTo(C / (C + 30), 6);
  });

  it("is still a little high when the source is beside the listener", () => {
    const v = kmh(100);
    expect(heardSound(0, v, 10).ratio).toBeCloseTo(1 / (1 - (v / C) ** 2), 12);
    // The true pitch arrives a moment later, after crossing the gap.
    expect(heardSound(10 / C, v, 10).ratio).toBeCloseTo(1, 12);
    expect(heardSound(10 / C, v, 10).sentAt).toBeCloseTo(0, 12);
  });

  it("slides faster when it passes closer", () => {
    const slide = (miss: number) =>
      heardSound(-0.5, 28, miss).ratio - heardSound(0.5, 28, miss).ratio;
    expect(slide(5)).toBeGreaterThan(slide(40));
  });
});

describe("who moves", () => {
  it("matches OpenStax example 17.4, a 150 Hz horn at 35 m/s", () => {
    expect(150 * sourceMovesRatio(35 / 340)).toBeCloseTo(167, 0);
    expect(150 * sourceMovesRatio(-35 / 340)).toBeCloseTo(136, 0);
  });

  it("gives light the geometric mean of the two sound rules", () => {
    for (const m of [-0.8, -0.1, 0, 0.3, 0.9]) {
      const mean = Math.sqrt(sourceMovesRatio(m) * listenerMovesRatio(m));
      expect(lightRatio(m)).toBeCloseTo(mean, 12);
    }
  });

  it("agrees at small speeds and parts at large ones", () => {
    expect(sourceMovesRatio(0.5)).toBe(2);
    expect(listenerMovesRatio(0.5)).toBe(1.5);
    expect(lightRatio(0.5)).toBeCloseTo(1.73, 2);
    expect(sourceMovesRatio(0.01) - listenerMovesRatio(0.01)).toBeLessThan(2e-4);
    expect(sourceMovesRatio(-1)).toBe(0.5);
    expect(listenerMovesRatio(-1)).toBe(0);
  });
});

describe("shock cone", () => {
  it("touches the oldest wavefront at the Mach angle", () => {
    for (const m of [1.2, 2]) {
      const age = 3;
      const { back, side } = coneReach(m, age);
      // The oldest wavefront is centred m·age behind the source.
      expect(Math.hypot(m * age - back, side)).toBeCloseTo(age, 12);
      expect(Math.atan2(side, back)).toBeCloseTo(machConeAngle(m, 1), 12);
      // Radius and cone meet at a right angle.
      expect((back - m * age) * back + side * side).toBeCloseTo(0, 9);
    }
  });
});

describe("numbers quoted in the article and the guides", () => {
  const siren = (v: number) => 700 * sourceMovesRatio(v / C);
  const interval = (v: number) => semitones(siren(v) / siren(-v));

  it("siren at road and rail speeds", () => {
    expect(siren(kmh(50))).toBeCloseTo(730, 0);
    expect(siren(-kmh(50))).toBeCloseTo(673, 0);
    expect(interval(kmh(50))).toBeCloseTo(1.4, 1);
    expect(siren(kmh(100))).toBeCloseTo(762, 0);
    expect(siren(-kmh(100))).toBeCloseTo(648, 0);
    expect(interval(kmh(100))).toBeCloseTo(2.8, 1);
    expect(siren(kmh(300))).toBeCloseTo(925, 0);
    expect(siren(-kmh(300))).toBeCloseTo(563, 0);
    expect(interval(kmh(300))).toBeCloseTo(8.6, 1);
    expect(700 * listenerMovesRatio(kmh(100) / C)).toBeCloseTo(757, 0);
  });

  it("guide of the passing siren", () => {
    expect(700 * heardSound(0, kmh(100), 10).ratio).toBeCloseTo(705, 0);
    expect(siren(kmh(120))).toBeCloseTo(775, 0);
    expect(siren(-kmh(120))).toBeCloseTo(638, 0);
    expect(siren(kmh(30))).toBeCloseTo(717, 0);
    expect(siren(-kmh(30))).toBeCloseTo(683, 0);
  });

  it("a half-tone up or down takes a train at about 70 km/h", () => {
    const step = 2 ** (1 / 12);
    expect(3.6 * C * (1 - 1 / step)).toBeCloseTo(69, 0);
    expect(3.6 * C * (step - 1)).toBeCloseTo(73, 0);
  });

  it("echoes: blood, a car and the Sun's wobble", () => {
    expect(echoShift(2.5e6, 0.2, 1540)).toBeCloseTo(649, 0); // OpenStax example 17.8
    expect(echoShift(24.15e9, 30, C_LIGHT_SI) / 1000).toBeCloseTo(4.83, 2);
    expect(12.4 / 550e-9 / 1e6).toBeCloseTo(22.5, 1);
    expect((12.4 / C_LIGHT_SI) * 1e8).toBeCloseTo(4.1, 1);
  });
});
