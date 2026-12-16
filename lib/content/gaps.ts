import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { locales, defaultLocale } from "@/i18n/config";
import { BRANCHES } from "./branches";
import { EQUATIONS } from "./equations";
import { GLOSSARY } from "./glossary";
import { PHYSICISTS } from "./physicists";
import { getTermArticle, termArticleSlugs } from "./term-articles";
import { PLAYGROUNDS } from "@/app/[locale]/play/_components/playground-meta";

// Content gaps for Business OS (app/api/internal/business-os/content-gaps):
//   broken_link     a link in the content to a page that does not exist
//   planned_topic   a coming-soon branch or topic, with whatever links to it
//   missing_locale  a page that exists in English but not in `locale`
//
// The scan reads the source files: topic MDX under app/[locale]/(topics), the
// term articles in lib/content/term-articles and the registries. A deploy
// unpacks the whole repository and runs `next start` in it (docs/deploy.md),
// so the MDX files are there at run time; the result is computed once per
// process. It does not read the database. A <Term> whose slug is missing from
// GLOSSARY counts as broken even if a `content_entries` row exists for it,
// because /dictionary/<slug> only serves GLOSSARY slugs. Hebrew topic text
// may live only in the database (scripts/content/translate.ts), so callers
// that can read it pass `existingLocales` to compute missing_locale from it.

export type ContentGapType = "broken_link" | "planned_topic" | "missing_locale";

export interface ContentGap {
  type: ContentGapType;
  /** Site path without a locale prefix, e.g. "/dictionary/capacitance". */
  target: string;
  locale: string | null;
  /** Pages that link to the target, as site paths. */
  referencedBy: string[];
  refCount: number;
}

/** One stored page in one locale, e.g. from `content_entries`. */
export interface StoredPage {
  kind: "topic" | "physicist" | "glossary";
  slug: string;
  locale: string;
}

const TOPICS_DIR = path.join(process.cwd(), "app", "[locale]", "(topics)");
const LOCALE_PAGES_DIR = path.join(process.cwd(), "app", "[locale]");

const MDX_PATTERNS: ReadonlyArray<[RegExp, (m: string) => string]> = [
  [/<Term\s+slug="([^"]+)"/g, (s) => `/dictionary/${s}`],
  [/<PhysicistLink\s+slug="([^"]+)"/g, (s) => `/physicists/${s}`],
  [/<PlaygroundLink\s+slug="([^"]+)"/g, (s) => `/play/${s}`],
  [/href[:=]\s*"(\/[^"]*)"/g, (s) => s],
];
const ARTICLE_PATTERNS: ReadonlyArray<[RegExp, (m: string) => string]> = [
  [/\[\[term:([a-z0-9-]+)\|/g, (s) => `/dictionary/${s}`],
  [/\[\[person:([a-z0-9-]+)\|/g, (s) => `/physicists/${s}`],
  [/\[\[(\/[^|\]]+)\|/g, (s) => s],
];

type Status = "ok" | "broken" | "planned";

const glossary = new Set(GLOSSARY.map((t) => t.slug));
const equations = new Set(EQUATIONS.map((e) => e.slug));
const physicists = new Set(PHYSICISTS.map((p) => p.slug));

function normalize(href: string): string {
  let p = href.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
  const first = p.split("/")[1];
  if ((locales as readonly string[]).includes(first)) p = p.slice(first.length + 1) || "/";
  return p;
}

function statusOf(target: string): Status {
  const [head, tail, extra] = target.split("/").slice(1);
  if (!head) return "ok";
  if (head === "dictionary" && tail) {
    // <Term> also accepts an equation slug and links to /equations/<slug>.
    return glossary.has(tail) || equations.has(tail) ? "ok" : "broken";
  }
  if (head === "physicists" && tail) return physicists.has(tail) ? "ok" : "broken";
  if (head === "equations" && tail) return equations.has(tail) ? "ok" : "broken";
  if (head === "play" && tail) return Object.hasOwn(PLAYGROUNDS, tail) ? "ok" : "broken";
  const branch = BRANCHES.find((b) => b.slug === head);
  if (branch) {
    if (!tail) return branch.status === "coming-soon" ? "planned" : "ok";
    if (extra) return "ok"; // sub-pages such as /<branch>/<topic>/problems
    const topic = branch.topics.find((t) => t.slug === tail);
    if (!topic) return "broken";
    return branch.status === "coming-soon" || topic.status === "coming-soon" ? "planned" : "ok";
  }
  // Any other site section (/about, /library, ...) is fine if its folder exists.
  return existsSync(path.join(LOCALE_PAGES_DIR, head)) ? "ok" : "broken";
}

function listDirs(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith("[") && !d.name.startsWith("_"))
    .map((d) => d.name);
}

/** Each topic folder with the locales it has an MDX file for. */
function topicFolders(): Array<{ path: string; dir: string; locales: string[] }> {
  return listDirs(TOPICS_DIR).flatMap((branch) =>
    listDirs(path.join(TOPICS_DIR, branch)).map((topic) => {
      const dir = path.join(TOPICS_DIR, branch, topic);
      const files = readdirSync(dir);
      return {
        path: `/${branch}/${topic}`,
        dir,
        locales: files.flatMap((f) => f.match(/^content\.([a-z]{2})\.mdx$/)?.[1] ?? []),
      };
    }),
  );
}

/** Every internal link in the content, as [source page, target path]. */
function collectLinks(folders: ReturnType<typeof topicFolders>): Array<[string, string]> {
  const links: Array<[string, string]> = [];
  const scan = (source: string, text: string, patterns: typeof MDX_PATTERNS) => {
    for (const [re, toPath] of patterns) {
      for (const m of text.matchAll(re)) links.push([source, normalize(toPath(m[1]))]);
    }
  };

  for (const folder of folders) {
    for (const locale of folder.locales) {
      scan(folder.path, readFileSync(path.join(folder.dir, `content.${locale}.mdx`), "utf8"), MDX_PATTERNS);
    }
  }
  for (const slug of termArticleSlugs()) {
    scan(`/dictionary/${slug}`, JSON.stringify(getTermArticle(slug)), ARTICLE_PATTERNS);
  }
  for (const t of GLOSSARY) {
    for (const p of t.relatedPhysicists ?? []) links.push([`/dictionary/${t.slug}`, `/physicists/${p}`]);
    for (const r of t.relatedTopics ?? []) links.push([`/dictionary/${t.slug}`, `/${r.branchSlug}/${r.topicSlug}`]);
  }
  for (const p of PHYSICISTS) {
    for (const r of p.relatedTopics) links.push([`/physicists/${p.slug}`, `/${r.branchSlug}/${r.topicSlug}`]);
  }
  return links;
}

function pathOf(page: StoredPage): string {
  if (page.kind === "glossary") return `/dictionary/${page.slug}`;
  if (page.kind === "physicist") return `/physicists/${page.slug}`;
  return `/${page.slug}`;
}

/** Pages in the default locale with no row in another locale. */
export function missingLocales(pages: readonly StoredPage[]): ContentGap[] {
  const have = new Set(pages.map((p) => `${p.kind}|${p.slug}|${p.locale}`));
  return pages
    .filter((p) => p.locale === defaultLocale)
    .flatMap((p) =>
      locales
        .filter((l) => l !== defaultLocale && !have.has(`${p.kind}|${p.slug}|${l}`))
        .map((l): ContentGap => ({ type: "missing_locale", target: pathOf(p), locale: l, referencedBy: [], refCount: 0 })),
    );
}

let cached: ContentGap[] | null = null;

/**
 * Broken links and planned topics, plus missing locales: from `existingLocales`
 * when given, else from which topic MDX files exist.
 */
export function computeContentGaps(existingLocales?: readonly StoredPage[]): ContentGap[] {
  if (!cached) {
    const folders = topicFolders();
    const refs = new Map<string, Set<string>>();
    for (const [source, target] of collectLinks(folders)) {
      if (source === target) continue;
      if (!refs.has(target)) refs.set(target, new Set());
      refs.get(target)!.add(source);
    }

    const gaps: ContentGap[] = [];
    const add = (type: ContentGapType, target: string, locale: string | null = null) => {
      const referencedBy = [...(refs.get(target) ?? [])].sort();
      gaps.push({ type, target, locale, referencedBy, refCount: referencedBy.length });
    };

    for (const target of refs.keys()) if (statusOf(target) === "broken") add("broken_link", target);
    for (const branch of BRANCHES) {
      if (branch.status === "coming-soon") add("planned_topic", `/${branch.slug}`);
      for (const topic of branch.topics) {
        if (branch.status === "coming-soon" || topic.status === "coming-soon") {
          add("planned_topic", `/${branch.slug}/${topic.slug}`);
        }
      }
    }
    const live = new Set(
      BRANCHES.flatMap((b) => b.topics.filter((t) => t.status === "live").map((t) => `/${b.slug}/${t.slug}`)),
    );
    for (const folder of folders) {
      if (!live.has(folder.path) || !folder.locales.includes(defaultLocale)) continue;
      for (const l of locales) if (!folder.locales.includes(l)) add("missing_locale", folder.path, l);
    }
    cached = gaps.sort((a, b) => b.refCount - a.refCount || a.target.localeCompare(b.target));
  }
  if (!existingLocales) return cached;
  return [...cached.filter((g) => g.type !== "missing_locale"), ...missingLocales(existingLocales)];
}
