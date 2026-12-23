import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/quantum/de-broglie-matter-waves/de-broglie-matter-waves-challenge-three-hundred-kev-electron";

describe("de-broglie-matter-waves-challenge-three-hundred-kev-electron", () => {
  it("computes pc", () => {
    expect(solve().pc).toBeCloseTo(629.7619, 3);
  });
  it("computes lambda", () => {
    expect(solve().lambda).toBeCloseTo(1.96874, 4);
  });
  it("computes excess", () => {
    expect(solve().excess).toBeCloseTo(13.7342, 2);
  });
});
