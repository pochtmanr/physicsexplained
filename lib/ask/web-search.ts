const BRAVE_URL = "https://api.search.brave.com/res/v1/web/search";

const ALLOWLIST = [
  /(^|\.)wikipedia\.org$/,
  /(^|\.)arxiv\.org$/,
  /(^|\.)nist\.gov$/,
  /\.edu$/,
];

export async function braveSearch(
  q: string,
  limit = 5,
): Promise<Array<{ url: string; title: string; snippet: string }>> {
  const key = process.env.BRAVE_SEARCH_API_KEY;
  if (!key) return []; // graceful: feature disabled when key missing
  const url = `${BRAVE_URL}?q=${encodeURIComponent(q)}&count=${limit}&safesearch=strict`;
  const res = await fetch(url, {
    headers: { "X-Subscription-Token": key, Accept: "application/json" },
  });
  if (!res.ok) return [];
  const body = (await res.json()) as {
    web?: { results?: Array<{ url: string; title: string; description: string }> };
  };
  return (body.web?.results ?? [])
    .slice(0, limit)
    .map((r) => ({ url: r.url, title: r.title, snippet: r.description }));
}

const FETCH_TIMEOUT_MS = 8000;
const MAX_REDIRECTS = 3;
const MAX_BYTES = 64 * 1024;

/** https on an allowlisted host; throws otherwise. Applied to every hop. */
export function assertAllowlisted(url: string): URL {
  const parsed = new URL(url);
  if (parsed.protocol !== "https:") throw new Error(`URL must be https: ${parsed.protocol}`);
  if (!ALLOWLIST.some((re) => re.test(parsed.hostname))) {
    throw new Error(`URL not in allowlist: ${parsed.hostname}`);
  }
  return parsed;
}

/** Read at most `limit` bytes of a response body as text. */
async function readCapped(res: Response, limit: number): Promise<string> {
  const reader = res.body?.getReader();
  if (!reader) return "";
  const chunks: Uint8Array[] = [];
  let total = 0;
  while (total < limit) {
    const { done, value } = await reader.read();
    if (done || !value) break;
    chunks.push(value);
    total += value.byteLength;
  }
  await reader.cancel().catch(() => {});
  return Buffer.concat(chunks).subarray(0, limit).toString("utf8");
}

export async function fetchAllowlistedUrl(
  url: string,
): Promise<{ title: string; text_excerpt: string }> {
  // Redirects are followed by hand so each hop is checked: an allowlisted
  // page must not be able to bounce the server to an internal address.
  let parsed = assertAllowlisted(url);
  let res: Response | null = null;
  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    res = await fetch(parsed, { redirect: "manual", signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
    if (res.status < 300 || res.status >= 400) break;
    const location = res.headers.get("location");
    if (!location) throw new Error(`fetchUrl ${res.status}`);
    parsed = assertAllowlisted(new URL(location, parsed).toString());
    res = null;
  }
  if (!res) throw new Error("fetchUrl: too many redirects");
  if (!res.ok) throw new Error(`fetchUrl ${res.status}`);
  const text = (await readCapped(res, MAX_BYTES)).slice(0, 8192);
  const title = /<title>(.*?)<\/title>/i.exec(text)?.[1]?.trim() ?? parsed.hostname;
  const excerpt = text
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .slice(0, 1500);
  return { title, text_excerpt: excerpt };
}
