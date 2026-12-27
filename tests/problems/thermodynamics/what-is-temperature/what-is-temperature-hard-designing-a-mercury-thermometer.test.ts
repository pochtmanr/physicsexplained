import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/what-is-temperature/what-is-temperature-hard-designing-a-mercury-thermometer";

describe("what-is-temperature-hard-designing-a-mercury-thermometer", () => {
  it("needs a bore about 0.18 mm wide", () => {
    const s = solve();
    expect(s.beta_app).toBeCloseTo(1.555e-4, 10);
    expect(s.A).toBeCloseTo(0.02592, 4);
    expect(s.A_formula).toBe(s.A);
    expect(s.d).toBeCloseTo(0.1817, 3);
  });
});
