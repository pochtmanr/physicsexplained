// USD per million tokens. Micros = USD * 1_000_000 (so rate value = micros per token).
//
// How the token counts relate, per provider:
//   Anthropic: `input_tokens` counts only uncached input. Cache reads
//     (`cache_read_input_tokens`) and cache writes
//     (`cache_creation_input_tokens`) are reported separately and are not part
//     of it, so the three are priced side by side.
//   OpenAI: `prompt_tokens` includes cached tokens; the adapter subtracts them
//     before reporting (lib/ask/provider.ts). OpenAI does not bill cache writes
//     and never reports any.
//
// `cacheWrite` is the 5-minute cache write rate, 1.25x base input: the
// Anthropic adapter sends `cache_control: { type: "ephemeral" }` with no `ttl`,
// which is the 5-minute cache. A 1-hour TTL would cost 2x base input; change
// the rates here if the adapter ever asks for it.
export interface ModelPrice { in: number; out: number; cache: number; cacheWrite: number }

export const MODEL_PRICING: Record<string, ModelPrice> = {
  "claude-opus-5-5":   { in: 4,    out: 20,   cache: 0.2,   cacheWrite: 5 },
  "claude-sonnet-4-6": { in: 3,    out: 15,   cache: 0.3,   cacheWrite: 3.75 },
  "claude-haiku-4-5":  { in: 1,    out: 5,    cache: 0.1,   cacheWrite: 1.25 },
  "claude-opus-4-7":   { in: 15,   out: 75,   cache: 1.5,   cacheWrite: 18.75 },
  "gpt-5":             { in: 2.5,  out: 10,   cache: 0.25,  cacheWrite: 2.5 },
  "gpt-5-mini":        { in: 0.25, out: 2,    cache: 0.025, cacheWrite: 0.25 },
};

export interface CostTokens {
  inputTokens: number;
  outputTokens: number;
  cachedTokens: number;
  /** Tokens written to the prompt cache. Absent means none. */
  cacheWriteTokens?: number;
}

export function computeCostMicros(model: string, t: CostTokens): number {
  const p = MODEL_PRICING[model];
  if (!p) return 0;
  return Math.round(
    t.inputTokens * p.in +
    t.outputTokens * p.out +
    t.cachedTokens * p.cache +
    (t.cacheWriteTokens ?? 0) * p.cacheWrite,
  );
}

/**
 * Brave Search API, called with our own key (BRAVE_SEARCH_API_KEY). Assumed
 * price: $5 per 1,000 queries, i.e. $0.005 a query. Check it against the plan
 * on the Brave account before web search is offered to the model again.
 */
export const BRAVE_SEARCH_COST_MICROS = 5_000;

export function webSearchCostMicros(searches: number): number {
  if (!Number.isFinite(searches) || searches <= 0) return 0;
  return Math.round(searches) * BRAVE_SEARCH_COST_MICROS;
}
