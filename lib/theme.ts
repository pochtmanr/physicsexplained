"use client";

import { useSyncExternalStore } from "react";

/**
 * The site theme: one place that reads it, applies it and remembers it.
 * `data-theme` on <html> is the source of truth (set before hydration by the
 * no-flash script in app/html-shell.tsx, which must stay in step with the
 * storage key and colours below).
 */
export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "physics-theme";

/** Browser chrome colour per theme — the page background. */
export const THEME_CHROME_COLOR: Record<Theme, string> = {
  dark: "#131315",
  light: "#FAFBFD",
};

export function readTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.getAttribute("data-theme") === "light"
    ? "light"
    : "dark";
}

export function applyTheme(next: Theme): void {
  document.documentElement.setAttribute("data-theme", next);
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", THEME_CHROME_COLOR[next]);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
    // storage blocked — theme still applies for this session
  }
}

function subscribe(onChange: () => void): () => void {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

/** The current theme, kept in step across every control that shows it. */
export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, readTheme, () => "dark");
}
