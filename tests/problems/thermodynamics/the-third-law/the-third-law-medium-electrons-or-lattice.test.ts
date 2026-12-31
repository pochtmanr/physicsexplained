import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-third-law/the-third-law-medium-electrons-or-lattice";

describe("the-third-law-medium-electrons-or-lattice", () => {
  it("gives the stated answers", () => {
    const s = solve();
    expect(s.electrons).toBeCloseTo(1.39, 6);
    expect(s.lattice).toBeCloseTo(0.3853, 3);
    expect(s.equal).toBeCloseTo(3.798, 2);
  });
});
