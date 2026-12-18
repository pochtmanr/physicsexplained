import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/classical-mechanics/circular-motion/circular-motion-exam-tension-in-a-vertical-circle";

describe("circular-motion-exam-tension-in-a-vertical-circle", () => {
  it("computes F_c", () => {
    expect(solve().F_c / 10).toBeCloseTo(1, 4);
  });
  it("computes T_bottom", () => {
    expect(solve().T_bottom / 14.90332).toBeCloseTo(1, 4);
  });
  it("computes v_min", () => {
    expect(solve().v_min / 2.80095).toBeCloseTo(1, 4);
  });
});
