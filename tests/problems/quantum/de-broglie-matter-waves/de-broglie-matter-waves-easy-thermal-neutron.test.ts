import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/quantum/de-broglie-matter-waves/de-broglie-matter-waves-easy-thermal-neutron";

describe("de-broglie-matter-waves-easy-thermal-neutron", () => {
  it("computes p", () => {
    expect(solve().p).toBeCloseTo(3.685, 6);
  });
  it("computes lambda", () => {
    expect(solve().lambda).toBeCloseTo(0.17981, 5);
  });
});
