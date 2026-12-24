import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/relativity/relative-simultaneity/relative-simultaneity-hard-two-flashes-one-watch";

describe("relative-simultaneity-hard-two-flashes-one-watch", () => {
  it("computes L", () => {
    expect(solve().L).toBeCloseTo(720, 6);
  });
  it("computes t_front", () => {
    expect(solve().t_front).toBeCloseTo(0.7505, 4);
  });
  it("computes t_rear", () => {
    expect(solve().t_rear).toBeCloseTo(3.002, 4);
  });
  it("computes watch", () => {
    expect(solve().watch).toBeCloseTo(1.801201, 5);
  });
});
