import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/electromagnetism/method-of-images/method-of-images-hard-induced-charge-under-the-point";

describe("method-of-images-hard-induced-charge-under-the-point", () => {
  it("computes E_0", () => {
    expect(solve().E_0).toBeCloseTo(899000.0, 4);
  });

  it("computes sigma_0", () => {
    expect(solve().sigma_0).toBeCloseTo(-7.95774715459477, 4);
  });

  it("computes sigma_d", () => {
    expect(solve().sigma_d).toBeCloseTo(-2.81348848799096, 4);
  });
});
