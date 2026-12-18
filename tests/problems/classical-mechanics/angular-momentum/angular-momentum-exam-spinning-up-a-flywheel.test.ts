import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/classical-mechanics/angular-momentum/angular-momentum-exam-spinning-up-a-flywheel";

describe("angular-momentum-exam-spinning-up-a-flywheel", () => {
  it("computes L", () => {
    expect(solve().L / 60).toBeCloseTo(1, 4);
  });
  it("computes omega", () => {
    expect(solve().omega / 24).toBeCloseTo(1, 4);
  });
  it("computes KE", () => {
    expect(solve().KE / 720).toBeCloseTo(1, 4);
  });
});
