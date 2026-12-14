import { describe, expect, it } from "vitest";
import {
  collisionsToSlow,
  glancingOutcome,
  headOnOutcome,
  logEnergyDecrement,
  maxNeutronLoss,
} from "@/lib/physics/elastic-scattering";
import { elasticCollision as article } from "@/lib/content/term-articles/elastic-collision";

const RATIOS = [0.01, 0.23, 0.25, 0.5, 1, 2, 4, 12, 100];
const OFFSETS = Array.from({ length: 20 }, (_, i) => i * 0.05);

describe("head-on elastic collision", () => {
  it("conserves momentum and energy, and the share is what the target carries", () => {
    for (const r of RATIOS) {
      const { projectile, target, share } = headOnOutcome(r);
      expect(projectile + r * target).toBeCloseTo(1, 12);
      expect(projectile ** 2 + r * target ** 2).toBeCloseTo(1, 12);
      expect(r * target ** 2).toBeCloseTo(share, 12);
      expect(target - projectile).toBeCloseTo(1, 12);
      expect(share).toBeCloseTo(headOnOutcome(1 / r).share, 12);
    }
  });

  it("gives the numbers quoted in the guide and the article", () => {
    expect(headOnOutcome(1)).toEqual({ projectile: 0, target: 1, share: 1 });
    expect(headOnOutcome(0.23).target).toBeCloseTo(1.63, 2);
    expect(headOnOutcome(12).projectile).toBeCloseTo(-0.85, 2);
    expect(headOnOutcome(12).share).toBeCloseTo(0.284, 3);
    expect(headOnOutcome(100).share).toBeCloseTo(0.039, 3);
    expect(headOnOutcome(100).projectile).toBeCloseTo(-0.98, 2);
    expect(headOnOutcome(0.01).projectile).toBeCloseTo(0.98, 2);
  });
});

describe("glancing elastic collision", () => {
  it("conserves both components of momentum and the kinetic energy", () => {
    for (const r of RATIOS) {
      for (const b of OFFSETS) {
        const { projectile: p, target: q } = glancingOutcome(r, b);
        expect(p.x + r * q.x).toBeCloseTo(1, 12);
        expect(p.y + r * q.y).toBeCloseTo(0, 12);
        expect(p.x ** 2 + p.y ** 2 + r * (q.x ** 2 + q.y ** 2)).toBeCloseTo(1, 12);
      }
    }
  });

  it("parts equal masses at 90°, except head-on", () => {
    for (const b of OFFSETS.slice(1)) expect(glancingOutcome(1, b).opening).toBeCloseTo(90, 9);
    expect(glancingOutcome(1, 0).opening).toBeNull();
    expect(glancingOutcome(1, 0).projectileAngle).toBeNull();
  });

  it("opens wider than 90° for a heavier target and less for a lighter one", () => {
    for (const b of OFFSETS.slice(1)) {
      expect(glancingOutcome(4, b).opening).toBeGreaterThan(90);
      expect(glancingOutcome(0.25, b).opening).toBeLessThan(90);
    }
    expect(glancingOutcome(4, 0.5).opening).toBeCloseTo(136.1, 1);
    expect(glancingOutcome(4, 0.5).projectileAngle).toBeCloseTo(106.1, 1);
    expect(glancingOutcome(0.25, 0.5).opening).toBeCloseTo(43.9, 1);
  });

  it("is the head-on result at zero offset and leaves everything alone at a bare touch", () => {
    const { projectile, target } = glancingOutcome(4, 0);
    expect(projectile.x).toBeCloseTo(headOnOutcome(4).projectile, 12);
    expect(target.x).toBeCloseTo(headOnOutcome(4).target, 12);
    expect(glancingOutcome(4, 1).projectile.x).toBeCloseTo(1, 12);
  });
});

describe("slowing neutrons", () => {
  it("matches the textbook values from 2 MeV to 0.025 eV", () => {
    expect(logEnergyDecrement(1)).toBe(1);
    expect(logEnergyDecrement(2)).toBeCloseTo(0.725, 3);
    expect(logEnergyDecrement(12)).toBeCloseTo(0.158, 3);
    expect(logEnergyDecrement(238)).toBeCloseTo(0.0084, 4);
    expect(Math.round(collisionsToSlow(1))).toBe(18);
    expect(Math.round(collisionsToSlow(2))).toBe(25);
    expect(Math.round(collisionsToSlow(12))).toBe(115);
    expect(Math.round(collisionsToSlow(238))).toBe(2172);
  });

  it("has the average loss that isotropic scattering gives", () => {
    // Mean of ln(E/E') with E'/E spread evenly between α and 1.
    const alpha = (11 / 13) ** 2;
    const n = 100_000;
    let total = 0;
    for (let i = 0; i < n; i++) total -= Math.log(alpha + ((i + 0.5) / n) * (1 - alpha));
    expect(total / n).toBeCloseTo(logEnergyDecrement(12), 8);
  });

  it("is what the article's table prints", () => {
    expect(article.table.rows.length).toBe(6);
    for (const row of article.table.rows) {
      const A = Number(row[1]);
      const loss = maxNeutronLoss(A) * 100;
      expect(row[2]).toBe(`${loss === 100 ? "100" : loss.toFixed(1)}%`);
      expect(row[3]).toBe(logEnergyDecrement(A).toFixed(3));
      expect(row[4]).toBe(String(Math.round(collisionsToSlow(A))));
    }
  });
});
