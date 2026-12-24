import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/relativity/galilean-relativity/galilean-relativity-easy-stone-from-the-mast";

describe("galilean-relativity-easy-stone-from-the-mast", () => {
  it("computes T", () => {
    expect(solve().T).toBeCloseTo(2.019275, 5);
  });
  it("computes x", () => {
    expect(solve().x).toBeCloseTo(10.096376, 5);
  });
});
