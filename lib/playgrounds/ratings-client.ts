"use client";

/**
 * Playground ratings in the browser: every playground's average and the
 * signed-in reader's own stars, fetched once for the page and shared by all
 * that show them. Pages stay static. When the server has no ratings to give
 * (the table is missing, the request failed) nothing about ratings is shown.
 */
import { useEffect, useSyncExternalStore } from "react";
import { hasSessionCookie } from "@/lib/auth/session-cookie";
import type { RatingSummary } from "./ratings-shared";

interface State {
  status: "idle" | "loading" | "ready" | "off";
  ratings: Readonly<Record<string, RatingSummary>>;
  mine: Readonly<Record<string, number>>;
}

export type RateResult = "saved" | "signed-out" | "error";

/** A rating a signed-out reader gave; finished after they sign in. */
export const PENDING_RATING_KEY = "physics-pending-rating";

const INITIAL: State = { status: "idle", ratings: {}, mine: {} };
let state: State = INITIAL;
const listeners = new Set<() => void>();

function set(next: State) {
  state = next;
  for (const l of listeners) l();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function withMine(slug: string, stars: number | null): State["mine"] {
  const { [slug]: _old, ...rest } = state.mine;
  return stars === null ? rest : { ...rest, [slug]: stars };
}

/** The new average of that playground on success, or the HTTP status. */
async function send(slug: string, stars: number | null): Promise<RatingSummary | number> {
  try {
    const res = await fetch("/api/playgrounds/ratings", {
      method: stars === null ? "DELETE" : "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(stars === null ? { slug } : { slug, stars }),
    });
    if (!res.ok) return res.status;
    return ((await res.json()) as { rating: RatingSummary }).rating;
  } catch {
    return 0;
  }
}

function takePending(): { slug: string; stars: number } | null {
  try {
    const raw = sessionStorage.getItem(PENDING_RATING_KEY);
    if (!raw) return null;
    sessionStorage.removeItem(PENDING_RATING_KEY);
    const value = JSON.parse(raw) as { slug?: unknown; stars?: unknown };
    return typeof value.slug === "string" && typeof value.stars === "number"
      ? { slug: value.slug, stars: value.stars }
      : null;
  } catch {
    return null;
  }
}

async function load() {
  set({ ...state, status: "loading" });
  try {
    const res = await fetch("/api/playgrounds/ratings", { cache: "no-store" });
    if (!res.ok) throw new Error(String(res.status));
    const body = (await res.json()) as Pick<State, "ratings" | "mine">;
    set({ status: "ready", ratings: body.ratings, mine: body.mine });
  } catch {
    set({ ...state, status: "off" });
    return;
  }
  if (!hasSessionCookie()) return;
  const pending = takePending();
  if (pending) await rate(pending.slug, pending.stars);
}

/**
 * Gives a playground `stars`, or takes the rating back with null. The stars
 * change at once and go back if the server says no. A signed-out reader's
 * rating is remembered for after sign-in.
 */
export async function rate(slug: string, stars: number | null): Promise<RateResult> {
  const signedOut = (): RateResult => {
    try {
      if (stars !== null) sessionStorage.setItem(PENDING_RATING_KEY, JSON.stringify({ slug, stars }));
    } catch {
      // Private mode: they sign in and rate again.
    }
    return "signed-out";
  };
  if (!hasSessionCookie()) return signedOut();
  const before = state.mine[slug] ?? null;
  set({ ...state, mine: withMine(slug, stars) });
  const answer = await send(slug, stars);
  if (typeof answer === "object") {
    set({ ...state, ratings: { ...state.ratings, [slug]: answer } });
    return "saved";
  }
  set({ ...state, mine: withMine(slug, before) });
  return answer === 401 ? signedOut() : "error";
}

export function useRatings(): State {
  const snapshot = useSyncExternalStore(subscribe, () => state, () => INITIAL);
  useEffect(() => {
    if (state.status === "idle") void load();
  }, []);
  return snapshot;
}

/** Test seam. */
export function _resetRatings() {
  state = INITIAL;
  listeners.clear();
}
