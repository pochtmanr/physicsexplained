import { describe, expect, it } from "vitest";
import { hangingBlock, restingBody } from "@/lib/physics/buoyancy";

const LITRE = 1e-3;

describe("restingBody", () => {
  it("puts 89% of an iceberg under sea water and 92% under fresh water", () => {
    expect(restingBody(917, 1025, 1).fraction).toBeCloseTo(0.895, 3);
    expect(restingBody(917, 1000, 1).fraction).toBeCloseTo(0.917, 3);
  });

  it("floats steel on mercury, 58% under, and sinks gold in it", () => {
    const steel = restingBody(7850, 13546, LITRE);
    expect(steel.outcome).toBe("floats");
    expect(steel.fraction).toBeCloseTo(0.58, 2);
    expect(restingBody(19320, 13546, LITRE).outcome).toBe("sinks");
  });

  it("balances the weight in every case", () => {
    for (const body of [240, 917, 1000, 2700, 7850]) {
      const s = restingBody(body, 1000, LITRE);
      expect(s.upthrust + s.support).toBeCloseTo(s.weight, 9);
      expect(s.support).toBeGreaterThanOrEqual(0);
    }
  });

  it("gives a sunken litre the weight of a litre of water", () => {
    const s = restingBody(7850, 1000, LITRE);
    expect(s.weight).toBeCloseTo(76.98, 2);
    expect(s.upthrust).toBeCloseTo(9.807, 3);
    expect(s.support).toBeCloseTo(67.18, 2);
  });

  it("lets a body of the fluid's own density hover", () => {
    expect(restingBody(1000, 1000, LITRE)).toMatchObject({ outcome: "hovers", fraction: 1, support: 0 });
  });
});

describe("hangingBlock", () => {
  const block = { body: 2700, fluid: 1000, edge: 0.1 };

  it("reads the full weight in air", () => {
    expect(hangingBlock(-0.05, block)).toMatchObject({ bottomPush: 0, topPush: 0, upthrust: 0 });
    expect(hangingBlock(-0.05, block).reading).toBeCloseTo(26.48, 2);
  });

  it("has half the upthrust when half under", () => {
    const s = hangingBlock(0.05, block);
    expect(s.topPush).toBe(0);
    expect(s.upthrust).toBeCloseTo(4.903, 3);
  });

  it("stops changing once covered, while both pushes keep growing", () => {
    const a = hangingBlock(0.1, block);
    const b = hangingBlock(0.3, block);
    expect(a.upthrust).toBeCloseTo(9.807, 3);
    expect(b.upthrust).toBeCloseTo(a.upthrust, 9);
    expect(b.reading).toBeCloseTo(16.67, 2);
    expect(b.bottomPush).toBeCloseTo(29.42, 2);
    expect(b.topPush).toBeCloseTo(19.61, 2);
  });

  it("gives every material the same upthrust, and a denser fluid more", () => {
    expect(hangingBlock(0.2, { ...block, body: 1300 }).upthrust).toBeCloseTo(9.807, 3);
    expect(hangingBlock(0.2, { ...block, fluid: 1240 }).upthrust).toBeCloseTo(12.16, 2);
  });
});
