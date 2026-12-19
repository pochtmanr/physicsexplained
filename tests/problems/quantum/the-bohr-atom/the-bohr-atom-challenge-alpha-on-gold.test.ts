import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/the-bohr-atom/the-bohr-atom-challenge-alpha-on-gold";

describe("the-bohr-atom-challenge-alpha-on-gold", () => {
  it("gives d ≈ 29.5 fm and b ≈ 25.6 fm for 60°", () => {
    const s = solve();
    expect(s.d).toBeCloseTo(29.548, 2);
    expect(s.b).toBeCloseTo(25.589, 2);
  });
});
