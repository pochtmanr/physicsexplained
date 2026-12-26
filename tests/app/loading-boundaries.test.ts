import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

/**
 * A `loading.tsx` above a page puts that page behind a streaming boundary:
 * the response starts, with status 200, before the page has run. If the page
 * then calls `notFound()`, the visitor sees the not-found page but search
 * engines and the connector's `fetch` are told the address exists. So no
 * loading file may sit above a page that can answer "not found".
 *
 * The site-wide one (app/[locale]/loading.tsx) had a second cost: it read the
 * locale from the request headers, which made every page under [locale]
 * render on each request instead of being built once.
 */
const LOCALE_ROOT = path.join(process.cwd(), "app", "[locale]");

/**
 * The signed-in area keeps its loader. Its pages need a session (the
 * middleware sends everyone else to /sign-in), so no crawler reaches a
 * missing one.
 */
const SIGNED_IN = path.join(LOCALE_ROOT, "(app)");

function walk(dir: string, visit: (dir: string, files: string[]) => void) {
  const entries = readdirSync(dir);
  visit(dir, entries);
  for (const entry of entries) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, visit);
  }
}

const LOADING = ["loading.tsx", "loading.ts", "loading.jsx", "loading.js"];
const hasLoading = (dir: string) => LOADING.some((name) => existsSync(path.join(dir, name)));

/** The folders from `dir` up to app/[locale], nearest first. */
function ancestors(dir: string): string[] {
  const out: string[] = [];
  for (let d = dir; d.startsWith(LOCALE_ROOT); d = path.dirname(d)) out.push(d);
  return out;
}

describe("loading boundaries", () => {
  it("has none for the whole site", () => {
    expect(hasLoading(LOCALE_ROOT)).toBe(false);
  });

  it("has none above a page that can answer not found", () => {
    const offenders: string[] = [];
    walk(LOCALE_ROOT, (dir, files) => {
      const page = files.find((f) => /^page\.(tsx|ts|mdx)$/.test(f));
      if (!page || dir.startsWith(SIGNED_IN)) return;
      const relative = path.relative(LOCALE_ROOT, dir);
      const takesParams = relative.split(path.sep).some((segment) => segment.startsWith("["));
      const callsNotFound = /\bnotFound\s*\(/.test(readFileSync(path.join(dir, page), "utf8"));
      if (!takesParams && !callsNotFound) return;
      const boundary = ancestors(dir).find(hasLoading);
      if (boundary) offenders.push(`${relative} (loading file in ${path.relative(LOCALE_ROOT, boundary) || "."})`);
    });
    expect(offenders).toEqual([]);
  });

  // `dynamicParams = false` answers an unlisted address before the page runs,
  // with app/not-found.tsx: English, outside the locale layout. A page that
  // has its own notFound() must be reached instead, so that a Hebrew reader
  // gets the Hebrew 404 with the navigation. The embed pages are exempt: they
  // have no navigation to lose.
  it("lets a page that answers not found be reached by an unknown address", () => {
    const offenders: string[] = [];
    walk(LOCALE_ROOT, (dir, files) => {
      const page = files.find((f) => /^page\.(tsx|ts)$/.test(f));
      if (!page) return;
      const relative = path.relative(LOCALE_ROOT, dir);
      if (relative.split(path.sep)[0] === "embed") return;
      const source = readFileSync(path.join(dir, page), "utf8");
      if (/^export const dynamicParams\s*=\s*false/m.test(source)) offenders.push(relative);
    });
    expect(offenders).toEqual([]);
  });
});
