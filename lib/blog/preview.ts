import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { parseExportKeys } from "@/lib/business-os/export/keys";

// A link that shows one draft to whoever holds it, for half an hour. The
// editor in Business OS asks for one; the preview page checks it.

export const PREVIEW_TTL_MS = 30 * 60 * 1000;

/** The keys that sign blog calls: BOS_BLOG_KEYS, or the account-action keys when that is not set. */
export function blogKeys() {
  return parseExportKeys(process.env.BOS_BLOG_KEYS?.trim() ? process.env.BOS_BLOG_KEYS : process.env.BOS_ACTION_KEYS);
}

function previewSecret(): string | null {
  try {
    return blogKeys().find((key) => key.status === "active")?.secret ?? null;
  } catch {
    return null;
  }
}

function sign(secret: string, id: string, locale: string, expires: number): string {
  return createHmac("sha256", secret).update(`blog-preview\n${id}\n${locale}\n${expires}`).digest("hex");
}

/** The query string of a preview link, or null when signing is not set up. */
export function previewQuery(id: string, locale: string, nowMs: number): string | null {
  const secret = previewSecret();
  if (!secret) return null;
  const expires = nowMs + PREVIEW_TTL_MS;
  return `expires=${expires}&token=${sign(secret, id, locale, expires)}`;
}

export function isPreviewAllowed(id: string, locale: string, expires: string | undefined, token: string | undefined, nowMs: number): boolean {
  const secret = previewSecret();
  if (!secret || !expires || !token || !/^\d{13}$/.test(expires) || !/^[0-9a-f]{64}$/.test(token)) return false;
  if (Number(expires) < nowMs || Number(expires) > nowMs + PREVIEW_TTL_MS) return false;
  const bytes = (hex: string) => new Uint8Array(Buffer.from(hex, "hex"));
  return timingSafeEqual(bytes(sign(secret, id, locale, Number(expires))), bytes(token));
}
