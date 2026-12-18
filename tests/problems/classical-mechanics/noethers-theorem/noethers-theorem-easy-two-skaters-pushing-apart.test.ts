import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/classical-mechanics/noethers-theorem/noethers-theorem-easy-two-skaters-pushing-apart";

describe("noethers-theorem-easy-two-skaters-pushing-apart", () => {
  it("computes p_1", () => {
    expect(solve().p_1 / 150).toBeCloseTo(1, 4);
  });
  it("computes v_2", () => {
    expect(solve().v_2 / 2).toBeCloseTo(1, 4);
  });
});
