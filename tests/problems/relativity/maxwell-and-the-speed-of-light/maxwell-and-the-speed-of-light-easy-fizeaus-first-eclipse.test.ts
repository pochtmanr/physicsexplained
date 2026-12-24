import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/relativity/maxwell-and-the-speed-of-light/maxwell-and-the-speed-of-light-easy-fizeaus-first-eclipse";

describe("maxwell-and-the-speed-of-light-easy-fizeaus-first-eclipse", () => {
  it("computes t", () => {
    expect(solve().t).toBeCloseTo(55.1146, 3);
  });
  it("computes c", () => {
    expect(solve().c).toBeCloseTo(313274.304, 2);
  });
});
