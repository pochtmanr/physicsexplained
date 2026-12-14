import { describe, expect, it } from "vitest";
import { kineticEnergy } from "@/lib/physics/energy";
import {
  DRY_BRAKING,
  WET_BRAKING,
  brakingDistance,
  kineticEnergySeenBy,
  kmhToMs,
  pushState,
  reactionDistance,
  relativisticExcess,
} from "@/lib/physics/kinetic-energy";

describe("stopping a car", () => {
  it("matches the Highway Code's typical stopping distances", () => {
    // mph, thinking distance, braking distance (m), rule 126.
    const code = [[20, 6, 6], [30, 9, 14], [40, 12, 24], [50, 15, 38], [60, 18, 55], [70, 21, 75]];
    for (const [mph, thinking, braking] of code) {
      const v = mph! * 0.44704;
      expect(Math.abs(reactionDistance(v, 0.67) - thinking!)).toBeLessThan(0.7);
      expect(Math.abs(brakingDistance(v, DRY_BRAKING) - braking!)).toBeLessThan(0.7);
    }
  });

  it("quadruples the braking distance but only doubles the reaction distance", () => {
    const v = kmhToMs(50);
    expect(brakingDistance(2 * v, DRY_BRAKING) / brakingDistance(v, DRY_BRAKING)).toBeCloseTo(4, 10);
    expect(reactionDistance(2 * v, 0.7) / reactionDistance(v, 0.7)).toBeCloseTo(2, 10);
    expect(brakingDistance(v, WET_BRAKING) / brakingDistance(v, DRY_BRAKING)).toBeCloseTo(2, 10);
  });

  it("uses up exactly the kinetic energy, whatever the mass", () => {
    for (const mass of [1000, 1500, 2500]) {
      const v = kmhToMs(100);
      expect(mass * DRY_BRAKING * brakingDistance(v, DRY_BRAKING)).toBeCloseTo(kineticEnergy(mass, v), 4);
    }
    expect(kineticEnergy(1500, kmhToMs(100)) / 1000).toBeCloseTo(578.7, 1);
  });
});

describe("a steady push from rest", () => {
  it("does work equal to ½mv²", () => {
    for (const [f, m, t] of [[2, 1, 4], [1.5, 3, 2.3]]) {
      const s = pushState(t!, f!, m!);
      expect(s.energy).toBeCloseTo(kineticEnergy(m!, s.speed), 10);
    }
  });

  it("adds equal speed but 1, 3, 5, 7 parts of distance and energy each second", () => {
    const at = [0, 1, 2, 3, 4].map((t) => pushState(t, 2, 1));
    const steps = (key: "speed" | "distance" | "energy") => at.slice(1).map((s, i) => s[key] - at[i]![key]);
    expect(steps("speed")).toEqual([2, 2, 2, 2]);
    expect(steps("distance")).toEqual([1, 3, 5, 7]);
    expect(steps("energy")).toEqual([2, 6, 10, 14]);
  });
});

describe("different observers", () => {
  const m = 0.145;
  it("disagree about the energy and about the gain", () => {
    const gain = (w: number) => kineticEnergySeenBy(m, 40, w) - kineticEnergySeenBy(m, 20, w);
    expect(kineticEnergySeenBy(m, 20, 0)).toBeCloseTo(29, 10);
    expect(kineticEnergySeenBy(m, 40, 0)).toBeCloseTo(116, 10);
    expect(kineticEnergySeenBy(m, 20, 20)).toBe(0);
    expect(gain(20)).toBeCloseTo(29, 10);
    expect(gain(0)).toBeCloseTo(87, 10);
    // Thrown backwards at the train's speed, the ball stops for the platform.
    expect(kineticEnergySeenBy(m, 0, 0)).toBe(0);
  });

  it("agree on the energy turned to heat in a collision", () => {
    // 1 kg at 4 m/s sticks to 1 kg at rest; both go on at 2 m/s.
    const lost = (w: number) =>
      kineticEnergySeenBy(1, 4, w) + kineticEnergySeenBy(1, 0, w) - kineticEnergySeenBy(2, 2, w);
    for (const w of [0, 2, -7]) expect(lost(w)).toBeCloseTo(4, 10);
  });
});

describe("the limit of ½mv²", () => {
  it("is 1% low near 0.115 c and far off at half the speed of light", () => {
    expect(relativisticExcess(0.115)).toBeCloseTo(1.01, 3);
    expect(1 / relativisticExcess(0.5)).toBeCloseTo(0.808, 3);
  });
});
