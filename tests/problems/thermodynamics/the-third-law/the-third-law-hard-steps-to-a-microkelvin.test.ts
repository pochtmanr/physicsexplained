import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-third-law/the-third-law-hard-steps-to-a-microkelvin";

describe("the-third-law-hard-steps-to-a-microkelvin", () => {
  it("gives the stated answers", () => {
    const s = solve();
    expect(s.ratio).toBeCloseTo(0.37935, 4);
    expect(s.third).toBeCloseTo(5.459, 2);
    expect(s.count).toBeCloseTo(11.877, 2);
  });
});
