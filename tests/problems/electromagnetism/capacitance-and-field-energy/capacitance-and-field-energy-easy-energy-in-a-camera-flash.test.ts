import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/electromagnetism/capacitance-and-field-energy/capacitance-and-field-energy-easy-energy-in-a-camera-flash";

describe("capacitance-and-field-energy-easy-energy-in-a-camera-flash", () => {
  it("computes U", () => {
    expect(solve().U).toBeCloseTo(6.75, 4);
  });
});
