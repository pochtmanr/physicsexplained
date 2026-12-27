import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/what-is-temperature/what-is-temperature-medium-a-rail-in-summer";

describe("what-is-temperature-medium-a-rail-in-summer", () => {
  it("lengthens the rail by 15 mm over 50 K", () => {
    const s = solve();
    expect(s.dT).toBe(50);
    expect(s.dL).toBeCloseTo(15, 9);
  });
});
