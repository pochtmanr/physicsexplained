import { config } from "dotenv";
config({ path: ".env.local" });
config({ path: ".env" });

import { SITE } from "@/lib/seo/config";

const SITE_URL = SITE.baseUrl;
const KEY = process.env.INDEXNOW_KEY;
if (!KEY) {
  console.error("Missing INDEXNOW_KEY. It is in .env.local here and in .env.production on the server.");
  process.exit(1);
}

// .env.local points NEXT_PUBLIC_SITE_URL at localhost; never submit that.
const host = new URL(SITE_URL).hostname;
if (host === "localhost" || host === "127.0.0.1") {
  console.error(
    `Refusing to submit ${SITE_URL} to IndexNow. Run with NEXT_PUBLIC_SITE_URL=https://physics.it.com`,
  );
  process.exit(1);
}

async function fetchSitemapUrls(): Promise<string[]> {
  const res = await fetch(`${SITE_URL}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap.xml answered ${res.status}`);
  const xml = await res.text();
  return Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) => m[1]);
}

/** Search engines read the key from the site; a wrong or missing file makes them drop the batch. */
async function checkKeyFile(keyLocation: string): Promise<void> {
  const res = await fetch(keyLocation);
  const body = res.ok ? (await res.text()).trim() : "";
  if (body !== KEY) {
    throw new Error(
      `${keyLocation} ${res.ok ? "does not hold this key" : `answered ${res.status}`}. Set INDEXNOW_KEY on the server and restart the app.`,
    );
  }
}

async function main() {
  const keyLocation = `${SITE_URL}/indexnow-key.txt`;
  await checkKeyFile(keyLocation);

  const urls = await fetchSitemapUrls();
  if (urls.length === 0) throw new Error("sitemap.xml lists no URLs");
  console.log(`Submitting ${urls.length} URLs to IndexNow…`);

  const body = {
    host: new URL(SITE_URL).host,
    key: KEY,
    keyLocation,
    urlList: urls,
  };

  const res = await fetch("https://api.indexnow.org/IndexNow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(body),
  });
  console.log(`Status: ${res.status} ${res.statusText}`);
  const text = await res.text();
  if (text) console.log(text);
  // 200: accepted. 202: accepted, the key is still being checked.
  if (!res.ok) process.exit(1);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
