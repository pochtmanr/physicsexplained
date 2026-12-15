/**
 * Sharing a link: the device's own share sheet where there is one (phones,
 * Safari), otherwise a copy to the clipboard.
 */

export type ShareResult = "shared" | "copied" | "cancelled" | "failed";

/** The parts of `navigator` sharing uses; a parameter so tests can stand in. */
export interface ShareNavigator {
  share?: (data: ShareData) => Promise<void>;
  canShare?: (data: ShareData) => boolean;
  clipboard?: { writeText: (text: string) => Promise<void> };
}

/**
 * The address of a place on the page being read: its own path (with the
 * locale, as the reader sees it) and `anchor` as the fragment. No query.
 */
export function linkTo(location: Pick<Location, "origin" | "pathname">, anchor?: string | null): string {
  const hash = anchor ? `#${anchor}` : "";
  return `${location.origin}${location.pathname}${hash}`;
}

export async function shareLink(
  data: { url: string; title?: string },
  nav: ShareNavigator = navigator,
): Promise<ShareResult> {
  const payload: ShareData = { url: data.url, title: data.title };
  if (typeof nav.share === "function" && (nav.canShare?.(payload) ?? true)) {
    try {
      await nav.share(payload);
      return "shared";
    } catch (e) {
      // Closing the share sheet is a choice, not a failure.
      if (e instanceof Error && e.name === "AbortError") return "cancelled";
      // Otherwise (no permission, no user gesture) the clipboard may still work.
    }
  }
  try {
    if (!nav.clipboard) return "failed";
    await nav.clipboard.writeText(data.url);
    return "copied";
  } catch {
    return "failed";
  }
}
