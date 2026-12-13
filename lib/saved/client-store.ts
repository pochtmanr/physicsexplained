"use client";

/**
 * The signed-in reader's saved keys, held once for the whole page so every
 * save button agrees. Nothing is fetched for a signed-out reader: pages stay
 * static and the list loads in the browser, only when a session cookie exists.
 */
import { useEffect, useSyncExternalStore } from "react";
import { hasSessionCookie } from "@/lib/auth/session-cookie";

export type SavedStatus = "idle" | "loading" | "ready" | "signed-out";
export type ToggleResult = "saved" | "removed" | "signed-out" | "error";

interface State {
  status: SavedStatus;
  keys: ReadonlySet<string>;
}

/** A save a signed-out reader asked for; finished after they sign in. */
export const PENDING_SAVE_KEY = "physics-pending-save";

const INITIAL: State = { status: "idle", keys: new Set() };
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

function withKey(keys: ReadonlySet<string>, key: string, present: boolean): Set<string> {
  const next = new Set(keys);
  if (present) next.add(key);
  else next.delete(key);
  return next;
}

async function send(method: "POST" | "DELETE", key: string): Promise<number> {
  try {
    const res = await fetch("/api/saved", {
      method,
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ key }),
    });
    return res.status;
  } catch {
    return 0;
  }
}

function takePending(): string | null {
  try {
    const key = sessionStorage.getItem(PENDING_SAVE_KEY);
    if (key) sessionStorage.removeItem(PENDING_SAVE_KEY);
    return key;
  } catch {
    return null;
  }
}

async function load() {
  set({ status: "loading", keys: state.keys });
  try {
    const res = await fetch("/api/saved", { cache: "no-store" });
    if (res.status === 401) return set({ status: "signed-out", keys: new Set() });
    if (!res.ok) throw new Error(String(res.status));
    const body = (await res.json()) as { items: { key: string }[] };
    let keys = new Set(body.items.map((i) => i.key));
    const pending = takePending();
    if (pending && !keys.has(pending) && (await send("POST", pending)) === 200) {
      keys = withKey(keys, pending, true);
    }
    set({ status: "ready", keys });
  } catch {
    // The list could not be read; buttons show "not saved" and still work.
    set({ status: "ready", keys: state.keys });
  }
}

/** Load the list if it is not loaded and the reader may be signed in. */
export function ensureSavedLoaded() {
  const cookie = hasSessionCookie();
  if (!cookie) {
    if (state.status !== "signed-out") set({ status: "signed-out", keys: new Set() });
    return;
  }
  if (state.status === "idle" || state.status === "signed-out") void load();
}

/**
 * Save or remove `key`. The button changes at once and goes back if the
 * server says no. A signed-out reader's save is remembered for after sign-in.
 */
export async function toggleSaved(key: string): Promise<ToggleResult> {
  if (!hasSessionCookie()) {
    try {
      sessionStorage.setItem(PENDING_SAVE_KEY, key);
    } catch {
      // Private mode: they sign in and press the button again.
    }
    set({ status: "signed-out", keys: new Set() });
    return "signed-out";
  }
  const wasSaved = state.keys.has(key);
  set({ status: state.status, keys: withKey(state.keys, key, !wasSaved) });
  const status = await send(wasSaved ? "DELETE" : "POST", key);
  if (status === 200) return wasSaved ? "removed" : "saved";
  set({ status: state.status, keys: withKey(state.keys, key, wasSaved) });
  if (status === 401) {
    set({ status: "signed-out", keys: new Set() });
    return "signed-out";
  }
  return "error";
}

/** For pages that already know the list from the server (the dashboard). */
export function primeSaved(keys: readonly string[]) {
  set({ status: "ready", keys: new Set(keys) });
}

export function useSaved(): State {
  const snapshot = useSyncExternalStore(subscribe, () => state, () => INITIAL);
  useEffect(() => ensureSavedLoaded(), []);
  return snapshot;
}

/** Test seam. */
export function _resetSavedStore() {
  state = INITIAL;
  listeners.clear();
}
