import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/black-body-radiation/black-body-radiation-easy-peak-of-sirius";

describe("black-body-radiation-easy-peak-of-sirius", () => {
  it("puts the peak in the near ultraviolet, at 291.5 nm", () => {
    expect(solve().lambda_max).toBeCloseTo(291.55, 1);
  });
});
