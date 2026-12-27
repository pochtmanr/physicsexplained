import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/the-arrow-of-time/the-arrow-of-time-easy-twelve-molecules-in-one-half";

describe("the-arrow-of-time-easy-twelve-molecules-in-one-half", () => {
  it("computes s", () => {
    expect(solve().s).toBeCloseTo(8.31777, 4);
  });
  it("computes P", () => {
    expect(solve().P).toBeCloseTo(0.000244141, 9);
  });
});
