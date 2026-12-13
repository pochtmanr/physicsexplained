import { describe, expect, it } from "vitest";
import { bodiesSignature, shouldAdopt } from "./live-sync";

const list = (...ids: string[]) =>
  bodiesSignature(ids.map((id) => ({ id, mass: 1, x: 0, y: 0, vx: 0, vy: 0 })));

describe("shouldAdopt", () => {
  it("takes a genuinely new list", () => {
    expect(shouldAdopt(list("x", "y"), list("a", "b"), new Set())).toBe(true);
  });

  it("ignores the list already running, in any order", () => {
    expect(shouldAdopt(list("b", "a"), list("a", "b"), new Set())).toBe(false);
  });

  it("ignores a late URL copy of an earlier collision", () => {
    const reported = new Set([list("a", "b", "c"), list("a", "b")]);
    expect(shouldAdopt(list("a", "b", "c"), list("a", "b"), reported)).toBe(false);
  });
});
