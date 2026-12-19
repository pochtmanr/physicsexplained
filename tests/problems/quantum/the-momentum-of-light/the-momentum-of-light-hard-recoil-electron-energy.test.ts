import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/the-momentum-of-light/the-momentum-of-light-hard-recoil-electron-energy";

describe("the-momentum-of-light-hard-recoil-electron-energy", () => {
  it("computes lambda_prime", () => {
    expect(solve().lambda_prime).toBeCloseTo(73.526, 6);
  });
  it("computes E_in", () => {
    expect(solve().E_in).toBeCloseTo(17.43797, 4);
  });
  it("computes K", () => {
    expect(solve().K).toBeCloseTo(575.368, 2);
  });
});
