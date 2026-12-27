import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-second-law/the-second-law-easy-a-ship-that-cools-the-sea";

describe("the-second-law-easy-a-ship-that-cools-the-sea", () => {
  it("computes E", () => {
    expect(solve().E).toBeCloseTo(1.728e12, 0);
  });
  it("computes m", () => {
    expect(solve().m).toBeCloseTo(412804587, -3);
  });
});
