import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/relativity/relative-simultaneity/relative-simultaneity-medium-strikes-seen-from-the-train";

describe("relative-simultaneity-medium-strikes-seen-from-the-train", () => {
  it("computes gamma", () => {
    expect(solve().gamma).toBeCloseTo(1.666667, 5);
  });
  it("computes gap", () => {
    expect(solve().gap).toBeCloseTo(2.001334, 5);
  });
  it("computes L_0", () => {
    expect(solve().L_0).toBeCloseTo(750, 6);
  });
});
