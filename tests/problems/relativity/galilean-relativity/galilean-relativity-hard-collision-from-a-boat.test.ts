import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/relativity/galilean-relativity/galilean-relativity-hard-collision-from-a-boat";

describe("galilean-relativity-hard-collision-from-a-boat", () => {
  it("computes V", () => {
    expect(solve().V).toBeCloseTo(2, 10);
  });
  it("computes u1_boat", () => {
    expect(solve().u1_boat).toBeCloseTo(1, 10);
  });
  it("computes w1", () => {
    expect(solve().w1).toBeCloseTo(1, 10);
  });
  it("computes w2", () => {
    expect(solve().w2).toBeCloseTo(4, 10);
  });
});
