import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/classical-mechanics/non-inertial-frames/non-inertial-frames-challenge-foucault-pendulum-in-paris";

describe("non-inertial-frames-challenge-foucault-pendulum-in-paris", () => {
  it("computes T_F", () => {
    expect(solve().T_F / 31.77981).toBeCloseTo(1, 4);
  });
  it("computes rate", () => {
    expect(solve().rate / 11.32795).toBeCloseTo(1, 4);
  });
});
