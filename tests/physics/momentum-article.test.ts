import { describe, expect, it } from "vitest";
import {
  forceAt,
  meanForce,
  momentumLeft,
  peakForce,
  stopDistance,
  stopImpulse,
  type Stop,
} from "@/lib/physics/momentum-impulse";
import { afterRelease, beforeRelease } from "@/lib/physics/momentum-recoil";
import {
  brakingAt,
  kineticEnergyOf,
  matchedSpeed,
  momentumOf,
  stoppingDistance,
  stoppingTime,
} from "@/lib/physics/momentum-stopping";

describe("stopping pulse", () => {
  const hard: Stop = { mass: 70, speed: 5, duration: 0.02 };
  const soft: Stop = { ...hard, duration: 0.12 };

  it("has an area equal to the momentum, whatever the duration", () => {
    for (const s of [hard, soft]) {
      const n = 10000;
      const dt = s.duration / n;
      let impulse = 0;
      let distance = 0;
      for (let i = 0; i < n; i++) {
        const t = (i + 0.5) * dt;
        impulse += forceAt(t, s) * dt;
        distance += (momentumLeft(t, s) / s.mass) * dt;
      }
      expect(impulse).toBeCloseTo(350, 3);
      expect(distance).toBeCloseTo(stopDistance(s), 6);
    }
  });

  it("takes momentum away at the rate given by the force", () => {
    const h = 1e-6;
    for (const t of [0.005, 0.01, 0.017]) {
      const rate = (momentumLeft(t + h, hard) - momentumLeft(t - h, hard)) / (2 * h);
      expect(-rate).toBeCloseTo(forceAt(t, hard), 1);
    }
    expect(momentumLeft(0, hard)).toBe(350);
    expect(momentumLeft(1, hard)).toBe(0);
  });

  it("gives the numbers quoted in the article", () => {
    expect(peakForce(hard) / 1000).toBeCloseTo(27.5, 1);
    expect(peakForce(soft) / 1000).toBeCloseTo(4.58, 2);
    expect(stopDistance(hard)).toBeCloseTo(0.05, 10);
    expect(stopDistance(soft)).toBeCloseTo(0.3, 10);
    // 62 kg landing at 4.7 m/s in 3.2 ms or 0.23 s (Oregon State problem 50).
    const landing = { mass: 62, speed: 4.7 };
    expect(stopImpulse({ ...landing, duration: 1 })).toBeCloseTo(291.4, 6);
    expect(meanForce({ ...landing, duration: 0.0032 })).toBeCloseTo(91062.5, 1);
    expect(meanForce({ ...landing, duration: 0.23 })).toBeCloseTo(1267, 0);
  });
});

describe("recoil", () => {
  it("keeps the total momentum and adds the spring energy", () => {
    for (const massB of [1, 2.5, 5]) {
      for (const velocity of [0, 0.4, 1]) {
        const s = { massA: 1, massB, velocity, springEnergy: 6 };
        const before = beforeRelease(s);
        const after = afterRelease(s);
        expect(after.total).toBeCloseTo(before.total, 10);
        expect(after.kA + after.kB - before.kA - before.kB).toBeCloseTo(6, 10);
      }
    }
  });

  it("gives the lighter cart the larger share of the energy", () => {
    const after = afterRelease({ massA: 1, massB: 3, velocity: 0, springEnergy: 6 });
    expect([after.vA, after.vB]).toEqual([-3, 1]);
    expect([after.pA, after.pB]).toEqual([-3, 3]);
    expect([after.kA, after.kB]).toEqual([4.5, 1.5]);
    const moving = afterRelease({ massA: 1, massB: 3, velocity: 1, springEnergy: 6 });
    expect([moving.pA, moving.pB, moving.total]).toEqual([-2, 6, 4]);
    expect(moving.kA + moving.kB).toBe(8);
  });
});

describe("braking by a constant force", () => {
  const light = { mass: 1, speed: 6 };

  it("stops equal momenta in equal times", () => {
    const heavy = { mass: 4, speed: matchedSpeed(4, light, "momentum") };
    expect(heavy.speed).toBe(1.5);
    expect(momentumOf(heavy)).toBe(momentumOf(light));
    expect([stoppingTime(light, 3), stoppingTime(heavy, 3)]).toEqual([2, 2]);
    expect([stoppingDistance(light, 3), stoppingDistance(heavy, 3)]).toEqual([6, 1.5]);
  });

  it("stops equal energies in equal distances", () => {
    const heavy = { mass: 4, speed: matchedSpeed(4, light, "energy") };
    expect(kineticEnergyOf(heavy)).toBe(kineticEnergyOf(light));
    expect([stoppingTime(light, 3), stoppingTime(heavy, 3)]).toEqual([2, 4]);
    expect([stoppingDistance(light, 3), stoppingDistance(heavy, 3)]).toEqual([6, 6]);
  });

  it("ends at rest at the stopping distance", () => {
    expect(brakingAt(1, light, 3)).toEqual({ speed: 3, distance: 4.5 });
    for (const t of [2, 10]) expect(brakingAt(t, light, 3)).toEqual({ speed: 0, distance: 6 });
  });
});

describe("numbers in the article", () => {
  const row = (mass: number, speed: number) => [mass * speed, (mass * speed * speed) / 2];

  it("match the table", () => {
    const rows: [number, number, number, number][] = [
      [4.65e-26, 511, 2.4e-23, 6.1e-21], // nitrogen molecule, 20 °C
      [0.00402, 922, 3.7, 1.7e3], // rifle bullet
      [0.145, 47.3, 6.9, 162], // 105.8 mph baseball, 5 to 5¼ oz
      [86, 12.2, 1050, 6.4e3], // Usain Bolt
      [1975, 50 / 3.6, 2.7e4, 1.9e5], // average new US car, 4354 lb, at 50 km/h
      [579.4, 6144.9, 3.56e6, 1.094e10], // DART
      [4.2e5, 7.7e3, 3.2e9, 1.2e13], // space station
      [7.346e22, 1022, 7.51e25, 3.84e28], // Moon
    ];
    for (const [m, v, p, k] of rows) {
      const [p0, k0] = row(m, v);
      expect(Math.abs(p0! / p - 1)).toBeLessThan(0.02);
      expect(Math.abs(k0! / k - 1)).toBeLessThan(0.04); // two significant figures
    }
    expect(4354 * 0.45359237).toBeCloseTo(1975, 0);
    expect(105.8 * 0.44704).toBeCloseTo(47.3, 1);
    const m = (28.0134 * 1.66053907e-27);
    expect(Math.sqrt((3 * 1.380649e-23 * 293.15) / m)).toBeCloseTo(511, 0);
    expect(m * 1e26).toBeCloseTo(4.65, 2);
  });

  it("match the text", () => {
    // Photon of 550 nm light.
    expect(6.62607015e-34 / 550e-9).toBeCloseTo(1.2e-27, 28);
    // A 2 kg and a 1 kg ball of clay: speeds and energy when they stick.
    expect((1 * 3) / 3).toBe(1);
    expect(0.5 * 3 * 1 ** 2 / (0.5 * 1 * 3 ** 2)).toBeCloseTo(1 / 3, 10);
  });
});
