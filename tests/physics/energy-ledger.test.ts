import { describe, expect, it } from "vitest";
import {
  firstImpactTime,
  impactTimes,
  ledgerAt,
  releaseEnergy,
  restTime,
  type BounceSetup,
} from "@/lib/physics/energy-ledger";

const setup = (dropHeight: number, restitution: number): BounceSetup => ({
  dropHeight,
  restitution,
  mass: 0.5,
});
const sum = (t: number, s: BounceSetup) => {
  const l = ledgerAt(t, s);
  return l.potential + l.kinetic + l.heat;
};

describe("energy ledger of a bouncing ball", () => {
  it("adds up to the starting energy at all times, for every slider setting", () => {
    for (const h of [0.5, 1, 2, 3]) {
      for (const e of [0, 0.05, 0.25, 0.5, 0.75, 0.95, 1]) {
        const s = setup(h, e);
        const total = releaseEnergy(s);
        for (let i = 0; i <= 1200; i++) {
          const t = i / 200;
          const l = ledgerAt(t, s);
          expect(Math.abs(sum(t, s) - total), `h=${h} e=${e} t=${t}`).toBeLessThan(1e-5);
          expect(Math.min(l.potential, l.kinetic, l.heat, l.height)).toBeGreaterThanOrEqual(0);
        }
      }
    }
  });

  it("adds up just before, at and just after each bounce", () => {
    const s = setup(2, 0.75);
    for (const t of impactTimes(s, 4)) {
      for (const dt of [-1e-6, 0, 1e-6]) {
        expect(sum(t + dt, s)).toBeCloseTo(releaseEnergy(s), 9);
      }
    }
  });

  it("turns 1 − e² of the energy into heat at each bounce, and heat never falls", () => {
    const s = setup(2, 0.75);
    const [t1, t2] = impactTimes(s, 4);
    const total = releaseEnergy(s);
    expect(ledgerAt(t1! - 1e-6, s).heat).toBe(0);
    expect(ledgerAt(t1! + 1e-6, s).heat).toBeCloseTo(total * (1 - 0.75 ** 2), 9);
    expect(ledgerAt(t2! + 1e-6, s).heat).toBeCloseTo(total * (1 - 0.75 ** 4), 9);
    let last = 0;
    for (let t = 0; t < 6; t += 0.01) {
      const { heat } = ledgerAt(t, s);
      expect(heat).toBeGreaterThanOrEqual(last);
      last = heat;
    }
  });

  it("rebounds to e² of the height", () => {
    const s = setup(2, 0.5);
    const [t1, t2] = impactTimes(s, 4);
    expect(ledgerAt((t1! + t2!) / 2, s).height).toBeCloseTo(0.5, 9);
  });

  it("comes to rest with all the energy as heat", () => {
    const s = setup(2, 0.75);
    expect(restTime(s)).toBeCloseTo(7 * firstImpactTime(s), 9);
    const l = ledgerAt(restTime(s), s);
    expect([l.height, l.kinetic, l.potential]).toEqual([0, 0, 0]);
    expect(l.heat).toBe(releaseEnergy(s));
  });

  it("never rests at e = 1 and never bounces at e = 0", () => {
    const perfect = setup(2, 1);
    expect(restTime(perfect)).toBe(Infinity);
    expect(ledgerAt(100, perfect).heat).toBe(0);
    const dead = setup(2, 0);
    expect(ledgerAt(firstImpactTime(dead), dead).heat).toBe(releaseEnergy(dead));
  });

  it("gives the numbers quoted in the figure's guide", () => {
    const after = (h: number, e: number) => {
      const s = setup(h, e);
      return ledgerAt(firstImpactTime(s) + 0.01, s).heat.toFixed(2);
    };
    expect(releaseEnergy(setup(2, 0.75)).toFixed(2)).toBe("9.81");
    expect(after(2, 0.75)).toBe("4.29");
    expect(after(2, 0.5)).toBe("7.35");
    expect(restTime(setup(2, 0.75))).toBeLessThan(4.5);
  });
});
