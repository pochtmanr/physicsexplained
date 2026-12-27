import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/what-is-temperature/what-is-temperature-challenge-the-zero-of-a-gas-thermometer";

describe("what-is-temperature-challenge-the-zero-of-a-gas-thermometer", () => {
  it("puts the zero near −273 °C and the bath at −63 °C", () => {
    const s = solve();
    expect(s.slope).toBeCloseTo(0.333, 6);
    expect(s.T_zero).toBeCloseTo(-273.27, 2);
    expect(s.T_x).toBeCloseTo(-63.06, 2);
  });
});
