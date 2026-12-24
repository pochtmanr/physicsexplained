import { describe, expect, it } from "vitest";
import { parseProse } from "@/lib/ask/prose";
import cases from "./fixtures/ask-prose.json";

// The iOS app runs the same file (PXAskTests/Fixtures/ask-prose.json).
describe("parseProse", () => {
  it.each(cases)("$name", ({ input, live, blocks }) => {
    const got = parseProse(input, live).map((b) =>
      "runs" in b ? { ...b, runs: b.runs.map((r) => [r.kind, r.value]) } : b,
    );
    expect(got).toEqual(blocks);
  });

  it("never shows a delimiter while an answer streams in", () => {
    const answer =
      "The period is $T = 2\\pi\\sqrt{L/g}$, so **length** matters.\n\n$$T^2 = \\frac{4\\pi^2 L}{g}$$\n\nDone.";
    for (let i = 1; i <= answer.length; i++) {
      const text = parseProse(answer.slice(0, i), true)
        .flatMap((b) => ("runs" in b ? b.runs : []))
        .filter((r) => r.kind !== "math")
        .map((r) => r.value)
        .join("");
      expect(text, answer.slice(0, i)).not.toMatch(/[$\\*]/);
    }
  });
});
