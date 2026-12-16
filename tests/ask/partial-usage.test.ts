import { describe, it, expect } from "vitest";
import { usageForInterruptedStream } from "@/lib/ask/partial-usage";
import { MODEL_PRICING } from "@/lib/ask/cost";

const MODEL = Object.keys(MODEL_PRICING)[0];

describe("usageForInterruptedStream", () => {
  it("charges nothing when nothing was generated or reported", () => {
    expect(usageForInterruptedStream({ model: MODEL, reported: null, assistantText: "", promptChars: 400 })).toBeNull();
  });

  it("prices streamed text when the provider reported no usage yet", () => {
    const u = usageForInterruptedStream({ model: MODEL, reported: null, assistantText: "x".repeat(400), promptChars: 800 });
    expect(u).toMatchObject({ model: MODEL, inputTokens: 200, outputTokens: 100, cachedTokens: 0 });
    expect(u!.costMicros).toBeGreaterThan(0);
  });

  it("keeps reported input and takes the larger output figure", () => {
    const reported = { model: MODEL, inputTokens: 5000, outputTokens: 3, cachedTokens: 1000, costMicros: 0 };
    const u = usageForInterruptedStream({ model: MODEL, reported, assistantText: "x".repeat(400), promptChars: 10 });
    expect(u).toMatchObject({ inputTokens: 5000, outputTokens: 100, cachedTokens: 1000 });
  });

  it("carries reported cache writes into the cost", () => {
    const base = { model: MODEL, inputTokens: 100, outputTokens: 50, cachedTokens: 0, costMicros: 0 };
    const plain = usageForInterruptedStream({ model: MODEL, reported: base, assistantText: "", promptChars: 0 });
    const wrote = usageForInterruptedStream({
      model: MODEL, reported: { ...base, cacheWriteTokens: 4000 }, assistantText: "", promptChars: 0,
    });
    expect(wrote!.cacheWriteTokens).toBe(4000);
    expect(wrote!.costMicros).toBe(plain!.costMicros + 4000 * MODEL_PRICING[MODEL].cacheWrite);
  });

  it("charges for a stream that only wrote the cache before it was cut", () => {
    const reported = { model: MODEL, inputTokens: 0, outputTokens: 0, cachedTokens: 0, cacheWriteTokens: 3000, costMicros: 0 };
    const u = usageForInterruptedStream({ model: MODEL, reported, assistantText: "", promptChars: 400 });
    expect(u).not.toBeNull();
    expect(u!.inputTokens).toBe(0);
    expect(u!.costMicros).toBe(3000 * MODEL_PRICING[MODEL].cacheWrite);
  });

  it("adds text streamed after the last report to the reported output", () => {
    // Hop 1 finished and was reported (500 output tokens, 1,000 characters);
    // hop 2 streamed 2,000 more characters before the stream was cut.
    const reported = { model: MODEL, inputTokens: 5000, outputTokens: 500, cachedTokens: 0, costMicros: 0 };
    const u = usageForInterruptedStream({
      model: MODEL, reported, assistantText: "x".repeat(3000), promptChars: 10, reportedTextChars: 1000,
    });
    expect(u!.outputTokens).toBe(1000);
  });
});
