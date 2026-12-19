import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/black-body-radiation/black-body-radiation-medium-filament-power";

describe("black-body-radiation-medium-filament-power", () => {
  it("gives 174 W for a perfect black body of the same size", () => {
    expect(solve().P_black).toBeCloseTo(174.255, 2);
  });

  it("gives about 61 W for the real filament", () => {
    expect(solve().P).toBeCloseTo(60.989, 2);
  });
});
