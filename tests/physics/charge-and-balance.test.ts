import { describe, expect, it } from "vitest";
import { EARTH_RADIUS_M, ELEMENTARY_CHARGE, G_SI } from "@/lib/physics/constants";
import * as p from "@/lib/physics/charge-and-balance";

describe("moving charge", () => {
  it("keeps the sum fixed while rubbing and touching", () => {
    for (const t of [0, 1, 3, 8]) {
      const [a, b] = p.rubbedCharges(8e-9, t);
      expect(a + b).toBeCloseTo(0, 20);
      const [c, d] = p.sharedCharges(12e-9, -4e-9, t);
      expect(c + d).toBeCloseTo(8e-9, 18);
    }
    for (const q of p.sharedCharges(12e-9, -4e-9, 5)) expect(q).toBeCloseTo(4e-9, 18);
  });
  it("counts and weighs electrons", () => {
    expect(p.chargesIn(1)).toBeCloseTo(6.241509e18, -13);
    expect(p.chargesIn(8e-9)).toBeCloseTo(4.99e10, -8);
    expect(p.electronMassOf(8e-9)).toBeCloseTo(4.55e-20, 22);
  });
});

describe("size of a charge", () => {
  it("gives the force at one metre and back", () => {
    expect(p.forceAtOneMetre(1) / 1e9).toBeCloseTo(8.99, 2);
    expect(p.forceAtOneMetre(1e-6)).toBeCloseTo(8.99e-3, 5);
    expect(p.chargeForForce(p.forceAtOneMetre(3e-6))).toBeCloseTo(3e-6, 12);
  });
  it("charges a battery: the area is the charge", () => {
    const run = p.chargingRun(14400, 2);
    expect(run.bend).toBe(5760);
    expect(p.chargeDelivered(run, 2, run.bend)).toBeCloseTo(11520, 6);
    let area = 0;
    const dt = run.end / 20000;
    for (let i = 0; i < 20000; i++) area += p.chargingCurrent(run, 2, (i + 0.5) * dt) * dt;
    expect(p.chargeDelivered(run, 2, run.end)).toBeCloseTo(area, 0);
    expect(p.chargeDelivered(run, 2, run.end) / 14400).toBeCloseTo(0.99, 6);
  });
});

describe("the unit of charge", () => {
  it("fits Millikan's drop best near e", () => {
    let best = 0;
    for (let u = 1e-19; u < 3e-19; u += 1e-22) if (p.unitMisfit(u) < p.unitMisfit(best || 1e-19)) best = u;
    expect(best / ELEMENTARY_CHARGE).toBeGreaterThan(0.99);
    expect(best / ELEMENTARY_CHARGE).toBeLessThan(1.005);
    expect(p.unitMisfit(best)).toBeLessThan(0.15);
    expect(p.unitMisfit(best / 2)).toBeLessThan(0.3);
    expect(p.unitMisfit(1.3e-19)).toBeGreaterThan(0.7);
  });
  it("is zero for perfect multiples", () => {
    expect(p.unitMisfit(2, [2, 4, 10])).toBe(0);
  });
});

describe("Cavendish's balance", () => {
  it("has his masses and the pull he expected", () => {
    expect(p.CAVENDISH.weight).toBeCloseTo(158.04, 1);
    expect(p.cavendishPull(p.CAVENDISH.weight)).toBeCloseTo(1.52e-7, 9);
    // "not more than 1/50,000,000 of their weight"
    expect(p.pullsInWeight(p.CAVENDISH.weight)).toBeGreaterThan(4.5e7);
    expect(p.pullsInWeight(p.CAVENDISH.weight)).toBeLessThan(5e7);
  });
  it("moves about as far as his arm did", () => {
    const { weight, division } = p.CAVENDISH;
    // Experiment 1: 14.3 and 14.1 divisions with a swing of 14 min 55 s.
    const first = p.cavendishShift(weight, 895) / division;
    expect(first).toBeGreaterThan(12.5);
    expect(first).toBeLessThan(15);
    // Stiffer wire: about 3 divisions with 7 min 4 s.
    const second = p.cavendishShift(weight, 424) / division;
    expect(second).toBeGreaterThan(2.7);
    expect(second).toBeLessThan(3.3);
  });
  it("swings about the new resting place and settles", () => {
    expect(p.ballPlace(10, 900, 0)).toBe(0);
    expect(p.ballPlace(10, 900, 900)).toBeCloseTo(18, 6);
    expect(p.ballPlace(10, 900, 450)).toBeCloseTo(10, 6);
    expect(p.ballPlace(10, 900, 900 * 40)).toBeCloseTo(10, 1);
  });
  it("turns G into the density of the Earth", () => {
    expect(p.densityFromG(G_SI, EARTH_RADIUS_M)).toBeCloseTo(5506, -1);
    // The mean of Cavendish's 29 results.
    const his = [5.5, 5.61, 4.88, 5.07, 5.26, 5.55, 5.36, 5.29, 5.58, 5.65, 5.57, 5.53, 5.62, 5.29, 5.44, 5.34, 5.79, 5.1, 5.27, 5.39, 5.42, 5.47, 5.63, 5.34, 5.46, 5.3, 5.75, 5.68, 5.85];
    expect(his).toHaveLength(29);
    expect(his.reduce((a, b) => a + b) / 29).toBeCloseTo(5.448, 3);
    // With the slip, 5.88 for 4.88, the first six average his 5.48.
    expect((5.5 + 5.61 + 5.88 + 5.07 + 5.26 + 5.55) / 6).toBeCloseTo(5.48, 2);
  });
});

describe("two pulses", () => {
  it("meet in the middle, add there and come out unchanged", () => {
    const mid = p.PULSES.start / p.PULSES.speed;
    const [a, b] = p.pulsePair(2, 1, 0, mid);
    expect(a + b).toBeCloseTo(3, 10);
    const [c, d] = p.pulsePair(2, -2, 0.4, mid);
    expect(c + d).toBeCloseTo(0, 10);
    expect(p.pulsePair(2, 1, 3, p.PULSE_RUN)[0]).toBeCloseTo(2, 6);
    expect(p.pulsePair(2, 1, -3, p.PULSE_RUN)[1]).toBeCloseTo(1, 6);
  });
});
