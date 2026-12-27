import { MIN_RATINGS } from "@/lib/content/playgrounds";

export interface RatingSummary {
  /** One decimal; null until there are `MIN_RATINGS`. */
  average: number | null;
  count: number;
}

export const NO_RATINGS: RatingSummary = { average: null, count: 0 };

/** What readers see: a few ratings are counted, not averaged. */
export function summarise(average: number, count: number): RatingSummary {
  return { average: count >= MIN_RATINGS ? Math.round(average * 10) / 10 : null, count };
}
