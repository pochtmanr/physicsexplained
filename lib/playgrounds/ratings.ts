import "server-only";
import { unstable_cache } from "next/cache";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { summarise, type RatingSummary } from "./ratings-shared";

/**
 * Ratings of playgrounds: `playground_ratings` (migration 0032), one row per
 * account and playground. A reader's own rows go through their own client, so
 * row level security keeps them to those. The averages come from a database
 * function that returns no user ids.
 */

interface SummaryRow {
  playground_slug: string;
  rating_count: number | string;
  rating_average: number | string;
}

export async function readSummaries(db: SupabaseClient): Promise<Record<string, RatingSummary>> {
  const { data, error } = await db.rpc("playground_rating_summary");
  if (error) throw error;
  return Object.fromEntries(
    ((data ?? []) as SummaryRow[]).map((r) => [
      r.playground_slug,
      summarise(Number(r.rating_average), Number(r.rating_count)),
    ]),
  );
}

export async function readOwn(db: SupabaseClient, userId: string): Promise<Record<string, number>> {
  const { data, error } = await db.from("playground_ratings").select("playground_slug, stars").eq("user_id", userId);
  if (error) throw error;
  return Object.fromEntries(
    ((data ?? []) as { playground_slug: string; stars: number }[]).map((r) => [r.playground_slug, r.stars]),
  );
}

export async function writeRating(db: SupabaseClient, userId: string, slug: string, stars: number): Promise<void> {
  const { error } = await db
    .from("playground_ratings")
    .upsert(
      { user_id: userId, playground_slug: slug, stars, updated_at: new Date().toISOString() },
      { onConflict: "user_id,playground_slug" },
    );
  if (error) throw error;
}

export async function deleteRating(db: SupabaseClient, userId: string, slug: string): Promise<void> {
  const { error } = await db.from("playground_ratings").delete().eq("user_id", userId).eq("playground_slug", slug);
  if (error) throw error;
}

const cachedSummaries = unstable_cache(
  async () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !anon) throw new Error("Missing Supabase env");
    return readSummaries(createClient(url, anon, { auth: { persistSession: false, autoRefreshToken: false } }));
  },
  ["playground-rating-summary"],
  { revalidate: 3600 },
);

/** For the pages themselves: at most an hour old, and empty when ratings cannot be read. */
export async function pageSummaries(): Promise<Record<string, RatingSummary>> {
  try {
    return await cachedSummaries();
  } catch (e) {
    console.warn("[ratings] summary", (e as { message?: string }).message ?? e);
    return {};
  }
}
