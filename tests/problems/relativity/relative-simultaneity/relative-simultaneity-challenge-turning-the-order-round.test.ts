import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/relativity/relative-simultaneity/relative-simultaneity-challenge-turning-the-order-round";

describe("relative-simultaneity-challenge-turning-the-order-round", () => {
  it("computes beta_s", () => {
    expect(solve().beta_s).toBeCloseTo(0.666222, 5);
  });
  it("computes dt_prime", () => {
    expect(solve().dt_prime).toBeCloseTo(-0.669335, 5);
  });
  it("computes distance", () => {
    expect(solve().distance).toBeCloseTo(671.1779, 3);
  });
});
