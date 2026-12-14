import { describe, expect, it } from "vitest";
import {
  BLOCKS,
  ZERO_CELSIUS,
  blocksBackwards,
  blocksInContact,
  engineLedger,
} from "@/lib/physics/thermodynamics/entropy-ledger";
import {
  clausiusViolatorImpliesKelvin,
  kelvinViolatorImpliesClausius,
} from "@/lib/physics/thermodynamics/second-law";

const K = (c: number) => c + ZERO_CELSIUS;

describe("two blocks in contact", () => {
  it("start as given and meet at the mean, with energy conserved", () => {
    const start = blocksInContact(K(100), K(0), 0);
    expect(start.left).toBeCloseTo(K(100), 9);
    expect(start.right).toBeCloseTo(K(0), 9);
    expect(start.dsTotal).toBeCloseTo(0, 12);
    for (const t of [0, 20, 100, 300]) {
      const s = blocksInContact(K(100), K(0), t);
      expect(s.left + s.right).toBeCloseTo(K(100) + K(0), 9);
    }
    const end = blocksInContact(K(100), K(0), 1e4);
    expect(end.left).toBeCloseTo(K(50), 6);
    expect(end.heat).toBeCloseTo(385 * 50, 3);
  });

  it("give the textbook entropy changes", () => {
    const end = blocksInContact(K(100), K(0), 1e4);
    // 385 ln(323.15/373.15), 385 ln(323.15/273.15)
    expect(end.dsLeft).toBeCloseTo(-55.39, 1);
    expect(end.dsRight).toBeCloseTo(64.71, 1);
    expect(end.dsTotal).toBeCloseTo(9.33, 1);
  });

  it("pass heat at the rate the temperatures change", () => {
    const dt = 1e-3;
    const a = blocksInContact(K(80), K(10), 30);
    const b = blocksInContact(K(80), K(10), 30 + dt);
    expect((b.heat - a.heat) / dt).toBeCloseTo(a.flow, 1);
    expect((b.dsTotal - a.dsTotal) / dt).toBeCloseTo(a.flow / a.right - a.flow / a.left, 3);
    expect(BLOCKS.capacity * (a.left - b.left)).toBeCloseTo(b.heat - a.heat, 9);
  });

  it("never lower the total, whichever side is hotter, and do nothing when equal", () => {
    for (const [l, r] of [[100, 0], [0, 100], [60, 55], [5, 90]] as const) {
      let last = 0;
      for (let t = 5; t <= 300; t += 5) {
        const s = blocksInContact(K(l), K(r), t);
        expect(s.dsTotal).toBeGreaterThan(last);
        expect(Math.sign(s.flow)).toBe(Math.sign(l - r));
        last = s.dsTotal;
      }
    }
    expect(blocksInContact(K(40), K(40), 100).dsTotal).toBeCloseTo(0, 12);
  });

  it("lower it when the film runs backwards, with the energy still balanced", () => {
    const end = blocksBackwards(K(100), K(0), 300, 300);
    expect(end.left).toBeCloseTo(K(100), 9);
    expect(end.heat).toBeLessThan(0);
    expect(end.dsTotal).toBeCloseTo(-blocksInContact(K(100), K(0), 300).dsTotal, 9);
    const mid = blocksBackwards(K(100), K(0), 200, 300);
    expect(mid.left + mid.right).toBeCloseTo(K(100) + K(0), 9);
    expect(mid.flow).toBeLessThan(0);
  });
});

describe("engine ledger", () => {
  it("balances energy, and entropy is zero exactly at the Carnot limit", () => {
    const limit = engineLedger(1000, K(565), K(25), 0).limit;
    expect(limit).toBeCloseTo(0.644, 3);
    const best = engineLedger(1000, K(565), K(25), limit);
    expect(best.work + best.rejected).toBeCloseTo(1000, 9);
    expect(best.dsTotal).toBeCloseTo(0, 12);
    expect(best.allowed).toBe(true);
    expect(engineLedger(1000, K(565), K(25), limit + 0.01).dsTotal).toBeLessThan(0);
    expect(engineLedger(1000, K(565), K(25), limit + 0.01).allowed).toBe(false);
  });

  it("gives the numbers the article quotes", () => {
    const coal = engineLedger(1000, K(565), K(25), 0.36);
    expect(coal.work).toBeCloseTo(360, 9);
    expect(coal.rejected).toBeCloseTo(640, 9);
    expect(coal.dsHot).toBeCloseTo(-1.19, 2);
    expect(coal.dsCold).toBeCloseTo(2.15, 2);
    expect(coal.dsTotal).toBeCloseTo(0.95, 2);
    expect(engineLedger(1000, K(300), K(25), 0.3).limit).toBeCloseTo(0.48, 2);
    expect(engineLedger(1000, K(250), K(80), 0.16).limit).toBeCloseTo(0.325, 3);
    expect(engineLedger(1000, K(25), K(5), 0).limit).toBeCloseTo(0.067, 3);
    expect(engineLedger(1000, K(565), K(25), 1).dsTotal).toBeCloseTo(-1.19, 2);
    // Fridge at 4 °C in a 25 °C kitchen; heat pump from 0 °C to 35 °C.
    expect(K(4) / 21).toBeCloseTo(13.2, 1);
    expect(K(35) / 35).toBeCloseTo(8.8, 1);
  });
});

describe("the two statements, wired into each other", () => {
  it("lower the total entropy by the same amount as the broken machine alone", () => {
    const [q, h, c] = [100, 400, 300];
    const kc = kelvinViolatorImpliesClausius(q, h, c);
    expect(kc.netColdToHot).toBeCloseTo(300, 9);
    const netHot = kc.hotDelivered - q;
    expect(netHot).toBeCloseTo(kc.coldExtracted, 9);
    expect(netHot / h - kc.coldExtracted / c).toBeCloseTo(-q / h, 9);
    const ck = clausiusViolatorImpliesKelvin(q, h, c);
    expect(ck.netWorkFromHot).toBeCloseTo(25, 9);
    expect(-ck.work / h).toBeCloseTo(ck.coldExtracted / h - ck.coldExtracted / c, 9);
  });
});
