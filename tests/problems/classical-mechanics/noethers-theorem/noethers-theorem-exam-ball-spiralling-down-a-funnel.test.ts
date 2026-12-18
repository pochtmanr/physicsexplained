import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/classical-mechanics/noethers-theorem/noethers-theorem-exam-ball-spiralling-down-a-funnel";

describe("noethers-theorem-exam-ball-spiralling-down-a-funnel", () => {
  it("computes v_c", () => {
    expect(solve().v_c / 2).toBeCloseTo(1, 4);
  });
  it("computes v_2", () => {
    expect(solve().v_2 / 2.623736).toBeCloseTo(1, 4);
  });
  it("computes v_s", () => {
    expect(solve().v_s / 1.698231).toBeCloseTo(1, 4);
  });
});
