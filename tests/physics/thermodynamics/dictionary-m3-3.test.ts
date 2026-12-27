import { describe, expect, it } from "vitest";
import {
  WHEEL,
  armDirection,
  gapCycle,
  liftLedger,
  mixingEntropyPerMole,
  returnCycle,
  runningSum,
  separationWork,
  wheelLoss,
  wheelMeanTorque,
  wheelTorque,
} from "@/lib/physics/thermodynamics/dictionary-m3-3";

describe("heat lifted from cold to hot", () => {
  it("needs 169 J for 1000 J between 255 and 298 K, a COP of 5.9", () => {
    const l = liftLedger(1000, 255, 298, 0);
    expect(l.leastWork).toBeCloseTo(168.6, 1);
    expect(1000 / l.leastWork).toBeCloseTo(5.93, 2);
    expect(l.allowed).toBe(false);
    expect(l.dsTotal).toBeCloseTo(1000 / 298 - 1000 / 255, 9);
    const best = liftLedger(1000, 255, 298, l.leastWork);
    expect(best.dsTotal).toBeCloseTo(0, 9);
    expect(best.allowed).toBe(true);
  });
  it("asks for no work between equal temperatures", () => {
    expect(liftLedger(1000, 300, 300, 0)).toMatchObject({ leastWork: 0, allowed: true, dsTotal: 0 });
  });
});

describe("a gas that has to come back", () => {
  it("nets nothing at one temperature and half between 600 and 300 K", () => {
    expect(returnCycle(600, 600, 2.5).net).toBe(0);
    const c = returnCycle(600, 300, 2.5);
    expect(c.heatIn).toBeCloseTo(4571, 0);
    expect(c.workBack).toBeCloseTo(2286, 0);
    expect(c.net / c.heatIn).toBeCloseTo(0.5, 12);
    expect(c.share).toBeCloseTo(0.5, 12);
  });
});

describe("overbalanced wheel", () => {
  const average = (n: number, fold: number) => {
    const N = 36000;
    let sum = 0;
    for (let i = 0; i < N; i++) sum += wheelTorque(n, fold, ((i + 0.5) / N) * 2 * Math.PI);
    return sum / N;
  };
  it("holds the arm out going down, lets it hang, then folds it", () => {
    const f = Math.PI / 2;
    expect(armDirection(Math.PI * 0.75, f)).toBeCloseTo(Math.PI * 0.75);
    expect(armDirection(Math.PI * 1.25, f)).toBeCloseTo(Math.PI);
    expect(armDirection(Math.PI * 1.75, f)).toBeCloseTo(Math.PI * 1.25);
  });
  it("has a mean torque that equals the energy of the falls, by integration", () => {
    for (const [n, deg] of [[8, 90], [5, 60], [12, 120], [3, 30]]) {
      const fold = (deg * Math.PI) / 180;
      expect(average(n, fold)).toBeCloseTo(wheelMeanTorque(n, fold), 2);
    }
    expect(wheelLoss(8, Math.PI / 2)).toBeCloseTo(8 * 9.80665 * WHEEL.arm, 1);
  });
  it("balances with stiff arms", () => {
    expect(wheelLoss(8, 0)).toBe(0);
    expect(wheelTorque(8, 0, 0.3)).toBeCloseTo(0, 9);
  });
});

describe("Clausius sum", () => {
  it("is zero for the reversible cycle and minus the entropy made otherwise", () => {
    const ideal = gapCycle(1000, 600, 300, 0);
    expect(ideal.work).toBeCloseTo(500, 9);
    expect(ideal.sumReservoirs).toBeCloseTo(0, 12);
    const c = gapCycle(1000, 600, 300, 50);
    expect(c.rejected).toBeCloseTo(636.36, 2);
    expect(c.sumGas).toBeCloseTo(0, 12);
    expect(c.sumReservoirs).toBeCloseTo(-0.4545, 4);
    expect(c.workLost).toBeCloseTo(500 - c.work, 9);
  });
  it("runs up while heat comes in and down while it leaves", () => {
    const c = gapCycle(1000, 600, 300, 50);
    expect(runningSum(c, 1000, 600, 300, 1000)).toBeCloseTo(1.6667, 4);
    expect(runningSum(c, 1000, 600, 300, 1000 + c.rejected)).toBeCloseTo(c.sumReservoirs, 12);
  });
});

describe("mixing", () => {
  it("gives R ln 2 per mole for equal parts, 11.5 J/K for two moles", () => {
    expect(2 * mixingEntropyPerMole([1, 1])).toBeCloseTo(11.53, 2);
    expect(mixingEntropyPerMole([1, 1, 1, 1, 1])).toBeCloseTo(13.38, 2);
    expect(mixingEntropyPerMole([1])).toBeCloseTo(0, 12);
  });
  it("prices the separation", () => {
    expect(0.5 * separationWork(0.5, 300)).toBeCloseTo(1728.9, 1);
    expect(separationWork(0.01, 300)).toBeCloseTo(13968, -1);
  });
});
