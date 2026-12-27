import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/what-is-temperature/what-is-temperature-exam-two-blocks-and-a-clock";

describe("what-is-temperature-exam-two-blocks-and-a-clock", () => {
  it("meets at 53.5 °C after passing 6.93 kJ, within 1 K after 80 s", () => {
    const s = solve();
    expect(s.T_f).toBeCloseTo(53.51, 2);
    expect(s.Q).toBeCloseTo(6932.4, 1);
    expect(s.k).toBeCloseTo(0.05409, 5);
    expect(s.t).toBeCloseTo(79.81, 1);
  });
});
