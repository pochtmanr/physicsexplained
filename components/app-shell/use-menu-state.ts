"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { readMenuCookie, writeMenuCookie, type MenuChoice } from "./menu-cookie";

/** Where the choice was kept before the cookie. */
const OLD_STORAGE_KEY = "app.menuCollapsed";

/** From here up the full menu is the default. Same width in app-shell.module.css. */
const WIDE_QUERY = "(min-width: 1100px)";

const listeners = new Set<() => void>();

// Stands in for the cookie where the browser refuses to keep one.
let unsaved: MenuChoice = null;

function subscribeChoice(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function choose(collapsed: boolean) {
  writeMenuCookie(collapsed);
  unsaved = readMenuCookie() === collapsed ? null : collapsed;
  for (const l of listeners) l();
}

function subscribeWide(listener: () => void) {
  const query = window.matchMedia(WIDE_QUERY);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
}

/** Carries a choice made before the cookie over to it, once. */
function migrateOldChoice() {
  try {
    const old = window.localStorage.getItem(OLD_STORAGE_KEY);
    if (old === null) return;
    window.localStorage.removeItem(OLD_STORAGE_KEY);
    if (readMenuCookie() === null && (old === "0" || old === "1")) choose(old === "1");
  } catch {
    /* storage unavailable: nothing to carry over */
  }
}

/**
 * Whether the side menu is open. `choice` is what the reader picked, if
 * anything; `open` also counts the default for the window's width, which the
 * server cannot know, so it is only certain after mount.
 */
export function useMenuState(initialCollapsed: MenuChoice) {
  const choice = useSyncExternalStore(
    subscribeChoice,
    () => unsaved ?? readMenuCookie() ?? initialCollapsed,
    () => initialCollapsed,
  );
  const wide = useSyncExternalStore(
    subscribeWide,
    () => window.matchMedia(WIDE_QUERY).matches,
    () => true,
  );
  const [toggled, setToggled] = useState(false);

  useEffect(migrateOldChoice, []);

  const open = choice === null ? wide : !choice;
  const toggle = () => {
    setToggled(true);
    choose(open);
  };

  return { choice, open, toggled, toggle };
}
