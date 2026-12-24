import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/relativity/einsteins-two-postulates/einsteins-two-postulates-medium-light-clock-on-a-train";

describe("einsteins-two-postulates-medium-light-clock-on-a-train", () => {
  it("computes tau", () => {
    expect(solve().tau / 2.001334).toBeCloseTo(1, 5);
  });
  it("computes t", () => {
    expect(solve().t / 2.501668).toBeCloseTo(1, 5);
  });
  it("computes x", () => {
    expect(solve().x / 0.45).toBeCloseTo(1, 5);
  });
});
