import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/the-momentum-of-light/the-momentum-of-light-easy-x-ray-photon-momentum";

describe("the-momentum-of-light-easy-x-ray-photon-momentum", () => {
  it("computes p", () => {
    expect(solve().p).toBeCloseTo(9.31927, 4);
  });
});
