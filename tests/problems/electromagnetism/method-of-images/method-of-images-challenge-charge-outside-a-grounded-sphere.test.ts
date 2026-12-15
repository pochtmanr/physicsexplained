import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/electromagnetism/method-of-images/method-of-images-challenge-charge-outside-a-grounded-sphere";

describe("method-of-images-challenge-charge-outside-a-grounded-sphere", () => {
  it("computes q_img", () => {
    expect(solve().q_img).toBeCloseTo(-5.0, 4);
  });

  it("computes b", () => {
    expect(solve().b).toBeCloseTo(0.05, 4);
  });

  it("computes F", () => {
    expect(solve().F).toBeCloseTo(19.9777777777778, 4);
  });
});
