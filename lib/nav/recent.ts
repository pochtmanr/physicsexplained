"use client";

import { useSyncExternalStore } from "react";

/**
 * The reader's recently opened topics, kept in this browser only (no account
 * needed). The navbar uses it for "Continue reading".
 */

export interface RecentTopic {
  branch: string;
  topic: string;
  /** Milliseconds since the epoch. */
  at: number;
}

export const RECENT_STORAGE_KEY = "physics-recent-topics";
export const RECENT_MAX = 6;

const EMPTY: readonly RecentTopic[] = [];

/** Put `entry` first, drop any older visit to the same topic, keep `max`. */
export function pushRecent(
  list: readonly RecentTopic[],
  entry: RecentTopic,
  max: number = RECENT_MAX,
): RecentTopic[] {
  return [
    entry,
    ...list.filter((r) => !(r.branch === entry.branch && r.topic === entry.topic)),
  ].slice(0, max);
}

/** Parse what is in storage, ignoring anything that is not a visit record. */
export function parseRecent(raw: string | null): RecentTopic[] {
  if (!raw) return [];
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    return data
      .filter(
        (r): r is RecentTopic =>
          typeof r === "object" &&
          r !== null &&
          typeof (r as RecentTopic).branch === "string" &&
          typeof (r as RecentTopic).topic === "string" &&
          typeof (r as RecentTopic).at === "number",
      )
      .slice(0, RECENT_MAX);
  } catch {
    return [];
  }
}

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedList: readonly RecentTopic[] = EMPTY;

function readStorage(): string | null {
  try {
    return localStorage.getItem(RECENT_STORAGE_KEY);
  } catch {
    return null; // storage blocked
  }
}

// useSyncExternalStore needs the same array back until the data changes.
function getSnapshot(): readonly RecentTopic[] {
  const raw = readStorage();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedList = parseRecent(raw);
  }
  return cachedList;
}

function subscribe(onChange: () => void): () => void {
  listeners.add(onChange);
  const onStorage = (e: StorageEvent) => {
    if (e.key === RECENT_STORAGE_KEY) onChange();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onStorage);
  };
}

export function recordVisit(branch: string, topic: string): void {
  const current = getSnapshot();
  if (current[0]?.branch === branch && current[0]?.topic === topic) return;
  try {
    localStorage.setItem(
      RECENT_STORAGE_KEY,
      JSON.stringify(pushRecent(current, { branch, topic, at: Date.now() })),
    );
  } catch {
    return; // storage blocked: nothing to remember
  }
  listeners.forEach((notify) => notify());
}

/** Most recent first. Empty on the server and until hydration. */
export function useRecentTopics(): readonly RecentTopic[] {
  return useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
}
