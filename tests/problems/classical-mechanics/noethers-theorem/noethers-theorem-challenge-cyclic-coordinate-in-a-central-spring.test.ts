import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/classical-mechanics/noethers-theorem/noethers-theorem-challenge-cyclic-coordinate-in-a-central-spring";

describe("noethers-theorem-challenge-cyclic-coordinate-in-a-central-spring", () => {
  it("computes p_a", () => {
    expect(solve().p_a / 0.36).toBeCloseTo(1, 4);
  });
  it("computes omega_2", () => {
    expect(solve().omega_2 / 4.5).toBeCloseTo(1, 4);
  });
  it("computes E", () => {
    expect(solve().E / 1.8).toBeCloseTo(1, 4);
  });
  it("computes v_r", () => {
    expect(solve().v_r / 1.183216).toBeCloseTo(1, 4);
  });
});
