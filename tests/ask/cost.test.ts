import { describe, it, expect } from "vitest";
import {
  BRAVE_SEARCH_COST_MICROS,
  MODEL_PRICING,
  computeCostMicros,
  webSearchCostMicros,
} from "@/lib/ask/cost";

const none = { inputTokens: 0, outputTokens: 0, cachedTokens: 0 };

describe("computeCostMicros", () => {
  it("prices input, output and cache reads side by side", () => {
    // Opus 5.5: $4 in, $20 out, $0.20 cache read, per million tokens.
    expect(
      computeCostMicros("claude-opus-5-5", { inputTokens: 1000, outputTokens: 500, cachedTokens: 10_000 }),
    ).toBe(4000 + 10_000 + 2000);
  });

  it("prices cache writes at 1.25x the input rate on Anthropic models", () => {
    expect(computeCostMicros("claude-opus-5-5", { ...none, cacheWriteTokens: 1000 })).toBe(5000);
    expect(computeCostMicros("claude-haiku-4-5", { ...none, cacheWriteTokens: 1000 })).toBe(1250);
    for (const [id, p] of Object.entries(MODEL_PRICING)) {
      if (id.startsWith("claude-")) expect(p.cacheWrite).toBeCloseTo(p.in * 1.25, 10);
    }
  });

  it("adds cache writes to the rest, and treats a missing count as none", () => {
    const base = { inputTokens: 200, outputTokens: 300, cachedTokens: 0 };
    const without = computeCostMicros("claude-opus-5-5", base);
    expect(without).toBe(800 + 6000);
    expect(computeCostMicros("claude-opus-5-5", { ...base, cacheWriteTokens: 4000 })).toBe(without + 20_000);
  });

  it("returns 0 for a model it has no price for", () => {
    expect(computeCostMicros("none", { inputTokens: 10, outputTokens: 10, cachedTokens: 0, cacheWriteTokens: 10 })).toBe(0);
  });
});

describe("webSearchCostMicros", () => {
  it("charges half a cent per search", () => {
    expect(BRAVE_SEARCH_COST_MICROS).toBe(5000);
    expect(webSearchCostMicros(3)).toBe(15_000);
  });

  it("charges nothing for no searches", () => {
    expect(webSearchCostMicros(0)).toBe(0);
    expect(webSearchCostMicros(-1)).toBe(0);
    expect(webSearchCostMicros(Number.NaN)).toBe(0);
  });
});

describe("every model on offer has a price", () => {
  // The Ask allowance is metered by cost: a model with no price row would be
  // answered for free.
  it("covers each answerer and its classifier", async () => {
    const { AVAILABLE_MODELS } = await import("@/lib/ask/types");
    const { MODEL_PRICING } = await import("@/lib/ask/cost");
    for (const m of AVAILABLE_MODELS) {
      expect(MODEL_PRICING[m.id], m.id).toBeDefined();
      expect(MODEL_PRICING[m.classifier], m.classifier).toBeDefined();
    }
  });
});
