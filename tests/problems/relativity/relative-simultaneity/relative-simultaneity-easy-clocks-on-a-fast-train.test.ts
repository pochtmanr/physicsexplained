import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/relativity/relative-simultaneity/relative-simultaneity-easy-clocks-on-a-fast-train";

describe("relative-simultaneity-easy-clocks-on-a-fast-train", () => {
  it("computes v", () => {
    expect(solve().v).toBeCloseTo(88.8889, 3);
  });
  it("computes offset", () => {
    expect(solve().offset).toBeCloseTo(0.197794, 5);
  });
});
