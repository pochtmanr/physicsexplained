import { describe, expect, it } from "vitest";
import {
  galileanBoost,
  galileanBoost4,
  galileanBoostCompose,
  galileanBoostInverse,
  galileanVelocityAdd,
  galileanWaveSpeed,
  galileanAccelerationTransform,
  boatOnRiverShoreSpeed,
  cabinFallTime,
  cabinMiss,
  cabinPlumbTilt,
  cabinShipTravel,
  cabinStoneHeight,
  cabinStoneOffset,
  cabinStoneTravel,
  carriagePendulumAngle,
  carriagePendulumPeriod,
  elasticCollisionByFrame,
  galileanSumExcess,
  galileanWaveSpeeds,
  momentumInMovingFrame,
} from "@/lib/physics/relativity/galilean";
import { SPEED_OF_LIGHT } from "@/lib/physics/constants";

describe("galileanBoost", () => {
  it("is the identity at v = 0", () => {
    const out = galileanBoost(1.5, 7.0, 0);
    expect(out.t).toBeCloseTo(1.5, 12);
    expect(out.x).toBeCloseTo(7.0, 12);
  });

  it("leaves t unchanged for any v (Newtonian absolute time)", () => {
    const out = galileanBoost(2.5, 0, 100);
    expect(out.t).toBe(2.5);
  });

  it("subtracts v·t from x — a body at rest in the moving frame retreats backward in the lab frame", () => {
    // body at x' = 0 in moving frame is at x = v t in lab frame; here we
    // are doing the inverse direction: lab event (t, x) seen from a frame
    // moving at +v has x' = x − v t. Take t = 1 s, x = 0 m, v = 5 m/s:
    // x' = -5.
    const out = galileanBoost(1.0, 0.0, 5.0);
    expect(out.x).toBeCloseTo(-5.0, 12);
  });
});

describe("galileanBoost4", () => {
  it("preserves ct exactly (time is absolute)", () => {
    const out = galileanBoost4([42.0, 7.0, 1.0, -3.0], 100, SPEED_OF_LIGHT);
    expect(out[0]).toBe(42.0);
  });

  it("shifts x by −v t for a 4-event", () => {
    // ct = c · 1 ⇒ t = 1 s; v = 10 m/s, x = 100 m ⇒ x' = 90 m.
    const ct = SPEED_OF_LIGHT * 1.0;
    const out = galileanBoost4([ct, 100, 0, 0], 10, SPEED_OF_LIGHT);
    expect(out[1]).toBeCloseTo(90, 8);
  });

  it("leaves y and z untouched", () => {
    const out = galileanBoost4([1.0, 0, 7.0, -11.0], 100, SPEED_OF_LIGHT);
    expect(out[2]).toBe(7.0);
    expect(out[3]).toBe(-11.0);
  });
});

describe("galileanVelocityAdd", () => {
  it("adds linearly: 5 + 3 = 8", () => {
    expect(galileanVelocityAdd(5, 3)).toBe(8);
  });

  it("takes velocities downstream as positive: 5 m/s upstream in a 3 m/s current", () => {
    expect(boatOnRiverShoreSpeed(5, 3)).toBe(8);
    expect(boatOnRiverShoreSpeed(-5, 3)).toBe(-2);
  });

  it("is commutative", () => {
    expect(galileanVelocityAdd(11, 7)).toBe(galileanVelocityAdd(7, 11));
  });
});

describe("galileanWaveSpeed (the prediction that fails for light)", () => {
  it("returns c − v: a frame moving alongside the wave sees it slower by v", () => {
    expect(galileanWaveSpeed(SPEED_OF_LIGHT, 1e6)).toBeCloseTo(
      SPEED_OF_LIGHT - 1e6,
      6,
    );
  });

  it("predicts a wave at rest for a frame that keeps up with it", () => {
    const speed = galileanWaveSpeed(SPEED_OF_LIGHT, SPEED_OF_LIGHT);
    expect(speed).toBe(0);
  });

  it("returns c at v = 0 (lab frame agrees with itself)", () => {
    expect(galileanWaveSpeed(SPEED_OF_LIGHT, 0)).toBe(SPEED_OF_LIGHT);
  });
});

describe("galileanBoostInverse / galileanBoostCompose", () => {
  it("forward boost composed with inverse boost is the identity", () => {
    const t = 2.5;
    const x = 100;
    const v = 17.0;
    const fwd = galileanBoost(t, x, v);
    const back = galileanBoostInverse(fwd.t, fwd.x, v);
    expect(back.t).toBeCloseTo(t, 12);
    expect(back.x).toBeCloseTo(x, 12);
  });

  it("composing two Galilean boosts = adding their velocities", () => {
    expect(galileanBoostCompose(3, 5)).toBe(8);
    expect(galileanBoostCompose(-3, 5)).toBe(2);
  });
});

describe("galileanAccelerationTransform", () => {
  it("is the identity — accelerations are Galilean-invariant", () => {
    expect(galileanAccelerationTransform(9.81)).toBe(9.81);
    expect(galileanAccelerationTransform(-3.5)).toBe(-3.5);
    expect(galileanAccelerationTransform(0)).toBe(0);
  });
});

describe("a stone dropped in a cabin", () => {
  const steady = { height: 2, speed: 4, acceleration: 0 };
  const speedingUp = { height: 2, speed: 4, acceleration: 1 };

  it("takes √(2h/g), whatever the ship does", () => {
    expect(cabinFallTime(steady)).toBeCloseTo(0.63866, 4);
    expect(cabinFallTime(speedingUp)).toBe(cabinFallTime(steady));
    expect(cabinStoneHeight(steady, cabinFallTime(steady))).toBeCloseTo(0, 10);
  });

  it("falls straight down in the cabin at steady speed and along y = h − gx²/2v² from the shore", () => {
    for (const t of [0.1, 0.3, 0.6]) {
      expect(cabinStoneOffset(steady, t)).toBeCloseTo(0, 12);
      const x = cabinStoneTravel(steady, t);
      expect(cabinStoneHeight(steady, t)).toBeCloseTo(2 - (9.80665 * x * x) / (2 * 16), 10);
    }
    expect(cabinStoneTravel(steady, cabinFallTime(steady))).toBeCloseTo(2.5546, 3);
  });

  it("misses by (a/g)h towards the stern when the ship speeds up, along the plumb line", () => {
    const end = cabinFallTime(speedingUp);
    expect(cabinMiss(speedingUp)).toBeCloseTo(-0.20394, 4);
    expect(cabinStoneOffset(speedingUp, end)).toBeCloseTo(cabinMiss(speedingUp), 10);
    expect(cabinShipTravel(speedingUp, end) - cabinStoneTravel(speedingUp, end)).toBeCloseTo(0.20394, 4);
    expect(cabinPlumbTilt(speedingUp)).toBeCloseTo(5.822, 2);
    const t = 0.4;
    const fallen = 2 - cabinStoneHeight(speedingUp, t);
    expect(-cabinStoneOffset(speedingUp, t) / fallen).toBeCloseTo(Math.tan((cabinPlumbTilt(speedingUp) * Math.PI) / 180), 10);
  });

  it("lands ahead when the ship slows down", () => {
    expect(cabinMiss({ ...steady, acceleration: -1 })).toBeCloseTo(0.20394, 4);
  });
});

describe("momentum and collisions", () => {
  it("shifts the total momentum by a constant", () => {
    expect(momentumInMovingFrame(0.6, 0.3, 2)).toBeCloseTo(0, 12);
  });

  it("solves an elastic collision by changing the frame", () => {
    const r = elasticCollisionByFrame(0.2, 0.1, 3, 0);
    expect(r).toEqual({ frame: expect.closeTo(2, 12), v1: expect.closeTo(1, 12), v2: expect.closeTo(4, 12) });
    // Momentum and kinetic energy before and after.
    expect(0.2 * r.v1 + 0.1 * r.v2).toBeCloseTo(0.6, 12);
    expect(0.5 * 0.2 * r.v1 ** 2 + 0.5 * 0.1 * r.v2 ** 2).toBeCloseTo(0.9, 12);
  });

  it("makes equal bodies exchange their velocities", () => {
    const r = elasticCollisionByFrame(1, 1, 5, -2);
    expect(r.v1).toBeCloseTo(-2, 12);
    expect(r.v2).toBeCloseTo(5, 12);
  });
});

describe("waves, small corrections, pendulum", () => {
  it("gives c − v one way and c + v the other", () => {
    expect(galileanWaveSpeeds(343, 43)).toEqual({ along: 300, against: 386 });
  });

  it("is off by u′v/c²: one part in 10¹⁴ for two cars at 30 m/s", () => {
    expect(galileanSumExcess(30, 30)).toBeCloseTo(1.0014e-14, 17);
  });

  it("swings a 1 m pendulum in 2.006 s", () => {
    expect(carriagePendulumPeriod(1)).toBeCloseTo(2.0064, 3);
    expect(carriagePendulumAngle(20, 1, carriagePendulumPeriod(1) / 2)).toBeCloseTo(-20, 10);
  });
});
