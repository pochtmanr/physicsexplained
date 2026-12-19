import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/the-bohr-atom/the-bohr-atom-easy-photon-from-four-to-two";

describe("the-bohr-atom-easy-photon-from-four-to-two", () => {
  it("finds the two levels and a 2.55 eV photon", () => {
    const s = solve();
    expect(s.E_u).toBeCloseTo(-0.85, 6);
    expect(s.E_l).toBeCloseTo(-3.4, 6);
    expect(s.dE).toBeCloseTo(2.55, 6);
  });
});
