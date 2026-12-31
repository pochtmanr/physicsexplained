import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/thermodynamics-of-the-universe/thermodynamics-of-the-universe-easy-entropy-of-old-light";

describe("thermodynamics-of-the-universe-easy-entropy-of-old-light", () => {
  it("gives the stated answers", () => {
    const s = solve();
    expect(s.density / 2.041).toBeCloseTo(1, 2);
    expect(s.number / 1478000000.0).toBeCloseTo(1, 2);
  });
});
