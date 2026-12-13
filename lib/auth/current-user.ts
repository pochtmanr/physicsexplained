import "server-only";
import { cache } from "react";
import { getSsrClient } from "@/lib/supabase-server";

export interface CurrentUser {
  id: string;
  email: string | null;
  /** Full name from the sign-in provider, when it gave one. */
  name: string | null;
  avatarUrl: string | null;
  /** "google", "apple", "email"… */
  provider: string;
  /** ISO date the account was created. */
  joinedAt: string | null;
}

/**
 * The signed-in reader, or null. Reads the session cookie, so any page that
 * calls it is rendered per request. Cached for the length of one request.
 */
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  const db = await getSsrClient();
  const {
    data: { user },
  } = await db.auth.getUser();
  if (!user) return null;
  const meta = user.user_metadata ?? {};
  const text = (v: unknown) => (typeof v === "string" && v.trim() ? v : null);
  return {
    id: user.id,
    email: user.email ?? null,
    name: text(meta.full_name) ?? text(meta.name),
    avatarUrl: text(meta.avatar_url) ?? text(meta.picture),
    provider: text(user.app_metadata?.provider) ?? "email",
    joinedAt: user.created_at ?? null,
  };
});

/** What to call the reader: first name, else the part of the email before @. */
export function firstNameOf(user: Pick<CurrentUser, "name" | "email">): string | null {
  return user.name?.trim().split(/\s+/)[0] ?? user.email?.split("@")[0] ?? null;
}
