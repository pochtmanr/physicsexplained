import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/classical-mechanics/noethers-theorem/noethers-theorem-hard-puck-pulled-in-on-a-string";

describe("noethers-theorem-hard-puck-pulled-in-on-a-string", () => {
  it("computes L", () => {
    expect(solve().L / 0.36).toBeCloseTo(1, 4);
  });
  it("computes v_2", () => {
    expect(solve().v_2 / 6).toBeCloseTo(1, 4);
  });
  it("computes W", () => {
    expect(solve().W / 5.0625).toBeCloseTo(1, 4);
  });
});
