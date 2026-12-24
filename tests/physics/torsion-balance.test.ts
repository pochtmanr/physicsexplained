import { describe, expect, it } from "vitest";
import {
  BALANCE_ARM,
  COULOMB_TRIALS,
  TRIAL_CHARGE,
  ballDistance,
  chargeFromReading,
  equalBallsFactor,
  exponentFromTrials,
  forceFromTwist,
  innerGlobeSharePerExponentError,
  restingAngle,
  totalTwist,
  twistAtAngle,
  twistIfAngleWereDistance,
} from "@/lib/physics/torsion-balance";

describe("Coulomb's readings", () => {
  it("have the published total twists", () => {
    expect(COULOMB_TRIALS.map(totalTwist)).toEqual([36, 144, 575.5]);
  });

  it("match the metric values the 1884 editors give for the first trial", () => {
    expect(ballDistance(36) * 100).toBeCloseTo(6.69, 1); // cm
    expect(forceFromTwist(36, 36) / 9.80665e-6).toBeCloseTo(0.016, 3); // mg weight
    expect((TRIAL_CHARGE * 2.99792458e9)).toBeCloseTo(0.84, 1); // electrostatic units; editors: 0.8
  });

  it("give exponents near 2 once chord and lever arm are used", () => {
    const [a, b, c] = COULOMB_TRIALS;
    expect(exponentFromTrials(a, b)).toBeCloseTo(1.98, 2);
    expect(exponentFromTrials(a, c)).toBeCloseTo(1.91, 2);
  });

  it("imply nearly the same charge each time", () => {
    const q = COULOMB_TRIALS.map((t) => chargeFromReading(totalTwist(t), t.angle) * 1e9);
    expect(q[0]).toBeCloseTo(0.28, 2);
    expect(q[1]).toBeCloseTo(0.28, 2);
    expect(q[2]).toBeCloseTo(0.26, 2);
  });
});

describe("the balance under an inverse-square force", () => {
  it("rests where wire and repulsion balance", () => {
    for (const m of [0, 60, 300, 600]) {
      const angle = restingAngle(m);
      expect(twistAtAngle(angle)).toBeCloseTo(angle + m, 6);
    }
    expect(restingAngle(0)).toBeCloseTo(36, 6);
    expect(restingAngle(126)).toBeCloseTo(18.11, 2);
    expect(restingAngle(567)).toBeCloseTo(9.07, 2);
  });

  it("differs from the plain reading of angles by under 2 percent", () => {
    for (let a = 8; a <= 36; a++) {
      expect(Math.abs(twistAtAngle(a) / twistIfAngleWereDistance(a) - 1)).toBeLessThan(0.02);
    }
    expect(ballDistance(180)).toBeCloseTo(2 * BALANCE_ARM, 12);
  });
});

/**
 * Two equal conducting balls at one potential, by images: each charge in one
 * ball is mirrored in the other. Returns F / (k Q² / r²).
 */
function ballsByImages(a: number, r: number): number {
  // Ball centred at 0; its partner, a mirror copy, at r. Unit potential.
  const charges: { q: number; x: number }[] = [{ q: a, x: 0 }];
  for (let i = 0; i < 40; i++) {
    const last = charges[charges.length - 1];
    const distance = r - last.x;
    charges.push({ q: (-last.q * a) / distance, x: (a * a) / distance });
  }
  const total = charges.reduce((s, c) => s + c.q, 0);
  let force = 0;
  for (const p of charges) for (const s of charges) force += (p.q * s.q) / (r - p.x - s.x) ** 2;
  return (force * r * r) / (total * total);
}

describe("corrections", () => {
  it("weakens the push between close conducting balls as the image series does", () => {
    for (const r of [6, 8, 12]) {
      expect(Math.abs(equalBallsFactor(1, r) - ballsByImages(1, r))).toBeLessThan(0.002);
    }
    expect(equalBallsFactor(1, 10)).toBeCloseTo(0.996, 3);
  });

  it("gives Cavendish's inner globe about as much charge as the error in the exponent", () => {
    const outer = 13.3 / 2;
    const inner = 12.1 / 2;
    const share = innerGlobeSharePerExponentError(inner, outer);
    expect(share).toBeCloseTo(1.06, 2);

    // Direct sum over the distance s from the field point to the shell's rings,
    // for a point force 1/r^(2+δ), whose potential is s^-(1+δ)/(1+δ).
    const d = 1e-4;
    const shell = (r: number) => {
      const n = 20000;
      const step = (2 * r) / n;
      let sum = 0;
      for (let i = 0; i < n; i++) sum += (outer - r + (i + 0.5) * step) ** -d * step;
      return sum / (2 * outer * r * (1 + d));
    };
    const share2 = (shell(outer) - shell(inner)) / (1 / inner - 1 / outer) / d;
    expect(Math.abs(share2 / share - 1)).toBeLessThan(0.02);
  });
});
