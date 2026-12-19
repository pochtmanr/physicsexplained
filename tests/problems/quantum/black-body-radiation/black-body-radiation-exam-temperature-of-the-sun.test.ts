import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/black-body-radiation/black-body-radiation-exam-temperature-of-the-sun";

describe("black-body-radiation-exam-temperature-of-the-sun", () => {
  it("gives a luminosity of 3.83 × 10²⁶ W", () => {
    expect(solve().L / 1e26).toBeCloseTo(3.8276, 3);
  });

  it("gives a surface temperature of about 5772 K", () => {
    expect(solve().T).toBeCloseTo(5772.0, 0);
  });

  it("puts the peak at 502 nm", () => {
    expect(solve().lambda_max).toBeCloseTo(502.08, 1);
  });
});
