import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/relativity/einsteins-two-postulates/einsteins-two-postulates-easy-gamma-rays-from-a-fast-pion";

describe("einsteins-two-postulates-easy-gamma-rays-from-a-fast-pion", () => {
  it("computes t_light", () => {
    expect(solve().t_light / 104.9033).toBeCloseTo(1, 5);
  });
  it("computes t_thrown", () => {
    expect(solve().t_thrown / 52.4582).toBeCloseTo(1, 5);
  });
});
