import "server-only";
import { SITE } from "./config";

/**
 * Tells IndexNow (Bing, Yandex and others) that these pages are new or
 * changed. Nothing is sent without INDEXNOW_KEY, or for a site that is not on
 * the open web. Never throws: a page is published whether or not this works.
 */
export async function submitToIndexNow(urls: readonly string[]): Promise<void> {
  const key = process.env.INDEXNOW_KEY;
  const { hostname, host } = new URL(SITE.baseUrl);
  if (!key || urls.length === 0 || hostname === "localhost" || hostname === "127.0.0.1") return;
  try {
    const res = await fetch("https://api.indexnow.org/IndexNow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host, key, keyLocation: `${SITE.baseUrl}/indexnow-key.txt`, urlList: [...urls] }),
      signal: AbortSignal.timeout(5000),
    });
    // 200: accepted. 202: accepted, the key is still being checked.
    if (!res.ok) console.error("[indexnow] answered", res.status);
  } catch (error) {
    console.error("[indexnow] not sent:", error);
  }
}
