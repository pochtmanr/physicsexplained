import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/relativity/einsteins-two-postulates/einsteins-two-postulates-challenge-lose-an-hour-a-day";

describe("einsteins-two-postulates-challenge-lose-an-hour-a-day", () => {
  it("computes gamma", () => {
    expect(solve().gamma / 1.0434783).toBeCloseTo(1, 5);
  });
  it("computes beta", () => {
    expect(solve().beta / 0.2856523).toBeCloseTo(1, 5);
  });
});
