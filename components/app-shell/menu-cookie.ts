/**
 * The reader's choice of full menu or icon strip. A cookie, so that the server
 * can draw the menu at the right width (app/[locale]/(app)/layout.tsx). No
 * cookie means no choice: CSS then picks by window width.
 */
export const MENU_COOKIE = "app-menu";

const YEAR_S = 60 * 60 * 24 * 365;

/** `true`: collapsed. `null`: the reader has not chosen. */
export type MenuChoice = boolean | null;

export function parseMenuChoice(value: string | undefined): MenuChoice {
  if (value === "collapsed") return true;
  if (value === "open") return false;
  return null;
}

export function readMenuCookie(): MenuChoice {
  const prefix = `${MENU_COOKIE}=`;
  const entry = document.cookie.split("; ").find((c) => c.startsWith(prefix));
  return parseMenuChoice(entry?.slice(prefix.length));
}

export function writeMenuCookie(collapsed: boolean) {
  const value = collapsed ? "collapsed" : "open";
  document.cookie = `${MENU_COOKIE}=${value}; path=/; max-age=${YEAR_S}; samesite=lax`;
}
