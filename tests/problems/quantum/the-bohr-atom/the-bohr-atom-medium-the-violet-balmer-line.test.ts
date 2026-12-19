import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/the-bohr-atom/the-bohr-atom-medium-the-violet-balmer-line";

describe("the-bohr-atom-medium-the-violet-balmer-line", () => {
  it("gives Hγ at 434.2 nm (vacuum)", () => {
    const s = solve();
    expect(s.inv_lambda).toBeCloseTo(2.30328e6, 0);
    expect(s.lambda).toBeCloseTo(434.164, 2);
  });
});
