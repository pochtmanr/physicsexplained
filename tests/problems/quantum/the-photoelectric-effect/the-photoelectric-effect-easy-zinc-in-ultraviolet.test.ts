import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/the-photoelectric-effect/the-photoelectric-effect-easy-zinc-in-ultraviolet";

describe("the-photoelectric-effect-easy-zinc-in-ultraviolet", () => {
  it("E_ph = 1239.84/250 = 4.959 eV", () => expect(solve().E_ph).toBeCloseTo(4.95936, 4));
  it("K_max = 4.959 − 3.63 = 1.329 eV", () => expect(solve().K_max).toBeCloseTo(1.32936, 4));
});
