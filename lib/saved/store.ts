/**
 * Reads and writes a user's saved items. Topics live in `topic_favorites`
 * (shared with the iOS app); every other kind lives in `saved_items`. Callers
 * see one list of keys and never the split.
 *
 * Pass an RLS-scoped client: every query then runs as the signed-in user.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { makeKey, parseKey, SAVED_KINDS, type SavedKind } from "./keys";

export interface SavedEntry {
  key: string;
  kind: SavedKind;
  id: string;
  createdAt: string;
}

/** More than anyone will save by hand; keeps one request bounded. */
const LIST_LIMIT = 500;

export async function listSaved(db: SupabaseClient): Promise<SavedEntry[]> {
  const [topics, others] = await Promise.all([
    db
      .from("topic_favorites")
      .select("branch_slug, slug, created_at")
      .order("created_at", { ascending: false })
      .limit(LIST_LIMIT),
    db
      .from("saved_items")
      .select("kind, item_key, created_at")
      .order("created_at", { ascending: false })
      .limit(LIST_LIMIT),
  ]);
  if (topics.error) throw new Error(topics.error.message);
  if (others.error) throw new Error(others.error.message);

  const entries: SavedEntry[] = [];
  for (const row of topics.data ?? []) {
    const id = `${row.branch_slug}/${row.slug}`;
    entries.push({ key: makeKey("topic", id), kind: "topic", id, createdAt: row.created_at });
  }
  for (const row of others.data ?? []) {
    const key = makeKey(row.kind as SavedKind, row.item_key);
    // A row written by an older build with a shape we no longer read is skipped.
    if (!parseKey(key)) continue;
    entries.push({ key, kind: row.kind as SavedKind, id: row.item_key, createdAt: row.created_at });
  }
  return entries.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function saveItem(db: SupabaseClient, userId: string, key: string): Promise<void> {
  const parsed = parseKey(key);
  if (!parsed) throw new Error(`bad saved key: ${key}`);
  if (parsed.kind === "topic") {
    const [branch_slug, slug] = parsed.id.split("/");
    const { error } = await db
      .from("topic_favorites")
      .upsert({ user_id: userId, branch_slug, slug }, { onConflict: "user_id,branch_slug,slug", ignoreDuplicates: true });
    if (error) throw new Error(error.message);
    return;
  }
  const { error } = await db
    .from("saved_items")
    .upsert(
      { user_id: userId, kind: parsed.kind, item_key: parsed.id },
      { onConflict: "user_id,kind,item_key", ignoreDuplicates: true },
    );
  if (error) throw new Error(error.message);
}

export async function unsaveItem(db: SupabaseClient, userId: string, key: string): Promise<void> {
  const parsed = parseKey(key);
  if (!parsed) throw new Error(`bad saved key: ${key}`);
  if (parsed.kind === "topic") {
    const [branch_slug, slug] = parsed.id.split("/");
    const { error } = await db
      .from("topic_favorites")
      .delete()
      .eq("user_id", userId)
      .eq("branch_slug", branch_slug)
      .eq("slug", slug);
    if (error) throw new Error(error.message);
    return;
  }
  const { error } = await db
    .from("saved_items")
    .delete()
    .eq("user_id", userId)
    .eq("kind", parsed.kind)
    .eq("item_key", parsed.id);
  if (error) throw new Error(error.message);
}

export function countByKind(entries: readonly SavedEntry[]): Record<SavedKind, number> {
  const counts = Object.fromEntries(SAVED_KINDS.map((k) => [k, 0])) as Record<SavedKind, number>;
  for (const e of entries) counts[e.kind] += 1;
  return counts;
}
