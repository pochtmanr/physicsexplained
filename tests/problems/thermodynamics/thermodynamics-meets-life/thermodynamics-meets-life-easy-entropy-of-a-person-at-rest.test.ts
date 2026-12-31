import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/thermodynamics-meets-life/thermodynamics-meets-life-easy-entropy-of-a-person-at-rest";

describe("thermodynamics-meets-life-easy-entropy-of-a-person-at-rest", () => {
  it("gives the stated answers", () => {
    const s = solve();
    expect(s.flow / 0.28328).toBeCloseTo(1, 3);
    expect(s.day / 24.475).toBeCloseTo(1, 3);
    expect(s.ice / 20.005).toBeCloseTo(1, 3);
  });
});
