import { describe, expect, it } from "vitest";
import { slideFromHash, stepForKey } from "@/lib/present/deck-keys";

const free = { rtl: false, inControl: false, onButton: false };

describe("stepForKey", () => {
  it("moves with arrows, space and the keys a clicker sends", () => {
    expect(stepForKey("ArrowRight", free)).toBe(1);
    expect(stepForKey("ArrowLeft", free)).toBe(-1);
    expect(stepForKey("PageDown", free)).toBe(1);
    expect(stepForKey("PageUp", free)).toBe(-1);
    expect(stepForKey(" ", free)).toBe(1);
  });

  it("mirrors the side arrows on a right-to-left page", () => {
    expect(stepForKey("ArrowLeft", { ...free, rtl: true })).toBe(1);
    expect(stepForKey("ArrowRight", { ...free, rtl: true })).toBe(-1);
    expect(stepForKey("PageDown", { ...free, rtl: true })).toBe(1);
  });

  it("leaves the keys to a slider or a field", () => {
    expect(stepForKey("ArrowRight", { ...free, inControl: true })).toBeNull();
    expect(stepForKey("f", { ...free, inControl: true })).toBeNull();
  });

  it("lets space and enter press a focused button", () => {
    expect(stepForKey(" ", { ...free, onButton: true })).toBeNull();
    expect(stepForKey("Enter", { ...free, onButton: true })).toBeNull();
    expect(stepForKey("ArrowRight", { ...free, onButton: true })).toBe(1);
  });

  it("jumps, toggles full screen and ignores the rest", () => {
    expect(stepForKey("Home", free)).toBe("first");
    expect(stepForKey("End", free)).toBe("last");
    expect(stepForKey("F", free)).toBe("fullscreen");
    expect(stepForKey("x", free)).toBeNull();
  });
});

describe("slideFromHash", () => {
  it("reads a slide number inside the deck", () => {
    expect(slideFromHash("#1", 10)).toBe(0);
    expect(slideFromHash("#10", 10)).toBe(9);
  });

  it("ignores anything else", () => {
    expect(slideFromHash("", 10)).toBeNull();
    expect(slideFromHash("#0", 10)).toBeNull();
    expect(slideFromHash("#11", 10)).toBeNull();
    expect(slideFromHash("#fig-02", 10)).toBeNull();
  });
});
