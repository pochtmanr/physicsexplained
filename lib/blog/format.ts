/** A date as a reader of `locale` writes it, e.g. "28 December 2026". Always UTC, so a page reads the same wherever it is built. */
export function formatBlogDate(iso: string, locale: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(locale === "he" ? "he-IL" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

/** True when a post was changed a day or more after it was published. */
export function wasUpdated(publishedAt: string, updatedAt: string): boolean {
  const published = new Date(publishedAt).getTime();
  const updated = new Date(updatedAt).getTime();
  return Number.isFinite(published) && Number.isFinite(updated) && updated - published >= 24 * 60 * 60 * 1000;
}
