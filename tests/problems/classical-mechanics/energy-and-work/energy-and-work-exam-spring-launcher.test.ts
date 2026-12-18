import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/classical-mechanics/energy-and-work/energy-and-work-exam-spring-launcher";

describe("energy-and-work-exam-spring-launcher", () => {
  it("computes PE_s", () => {
    expect(solve().PE_s / 4).toBeCloseTo(1, 4);
  });
  it("computes v", () => {
    expect(solve().v / 12.64911).toBeCloseTo(1, 4);
  });
  it("computes h", () => {
    expect(solve().h / 8.15773).toBeCloseTo(1, 4);
  });
});
