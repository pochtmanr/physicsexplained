import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/relativity/einsteins-two-postulates/einsteins-two-postulates-hard-gps-clock-speed-loss";

describe("einsteins-two-postulates-hard-gps-clock-speed-loss", () => {
  it("computes excess", () => {
    expect(solve().excess / 8.348837).toBeCloseTo(1, 5);
  });
  it("computes loss", () => {
    expect(solve().loss / 7.213395).toBeCloseTo(1, 5);
  });
  it("computes range", () => {
    expect(solve().range / 2.162576).toBeCloseTo(1, 5);
  });
});
