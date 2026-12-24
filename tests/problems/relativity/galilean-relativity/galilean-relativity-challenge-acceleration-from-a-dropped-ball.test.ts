import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/relativity/galilean-relativity/galilean-relativity-challenge-acceleration-from-a-dropped-ball";

describe("galilean-relativity-challenge-acceleration-from-a-dropped-ball", () => {
  it("computes T", () => {
    expect(solve().T).toBeCloseTo(0.605783, 5);
  });
  it("computes a", () => {
    expect(solve().a).toBeCloseTo(1.199, 6);
  });
  it("computes s", () => {
    expect(solve().s).toBeCloseTo(7.48939, 4);
  });
});
