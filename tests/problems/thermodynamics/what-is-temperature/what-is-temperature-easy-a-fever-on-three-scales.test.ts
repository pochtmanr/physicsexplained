import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/what-is-temperature/what-is-temperature-easy-a-fever-on-three-scales";

describe("what-is-temperature-easy-a-fever-on-three-scales", () => {
  it("turns 104 °F into 40 °C and 313.15 K", () => {
    const s = solve();
    expect(s.T_C).toBeCloseTo(40, 9);
    expect(s.T_K).toBeCloseTo(313.15, 9);
  });
});
