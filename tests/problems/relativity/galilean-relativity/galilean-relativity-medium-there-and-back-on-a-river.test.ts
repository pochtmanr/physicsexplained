import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/relativity/galilean-relativity/galilean-relativity-medium-there-and-back-on-a-river";

describe("galilean-relativity-medium-there-and-back-on-a-river", () => {
  it("computes u_down", () => {
    expect(solve().u_down).toBeCloseTo(8, 10);
  });
  it("computes u_up", () => {
    expect(solve().u_up).toBeCloseTo(2, 10);
  });
  it("computes t_total", () => {
    expect(solve().t_total).toBeCloseTo(1000, 8);
  });
});
