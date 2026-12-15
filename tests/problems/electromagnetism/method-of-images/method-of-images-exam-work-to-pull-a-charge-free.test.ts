import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/electromagnetism/method-of-images/method-of-images-exam-work-to-pull-a-charge-free";

describe("method-of-images-exam-work-to-pull-a-charge-free", () => {
  it("computes F", () => {
    expect(solve().F).toBeCloseTo(1.26421875, 4);
  });

  it("computes W", () => {
    expect(solve().W).toBeCloseTo(25.284375, 4);
  });
});
