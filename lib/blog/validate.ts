// A post as the editor sends it, checked before it is stored. The body is
// rendered on the server for every reader, so nothing is taken on trust: the
// blocks must have the shape in lib/content/blocks.ts, links must be web
// addresses or pages of the site, formulas must be TeX that KaTeX can set, and
// a live figure must be one the site has.

import katex from "katex";
import { z } from "zod";
import { GENERATED_SCENE_IDS } from "@/lib/ask/scene-meta.generated";
import type { Block, Inline } from "@/lib/content/blocks";
import type { PostDraft } from "./publish-checks";
import { isInternalHref } from "./text";
import { BLOG_SLUG } from "./types";

/** Segments under /blog that are pages of their own; a post cannot take one as its slug. */
export const RESERVED_SLUGS: ReadonlySet<string> = new Set([
  "page",
  "category",
  "branch",
  "tag",
  "author",
  "preview",
  "feed",
]);

const SCENES: ReadonlySet<string> = new Set(GENERATED_SCENE_IDS);

const slug = z.string().max(80).regex(BLOG_SLUG);
const line = (max: number) => z.string().trim().min(1).max(max);
const href = z
  .string()
  .max(2000)
  .refine((value) => isInternalHref(value) || /^https?:\/\/[^\s]+$/.test(value), "href");
const tex = z
  .string()
  .max(4000)
  .refine((value) => {
    try {
      katex.renderToString(value, { throwOnError: true, displayMode: true });
      return true;
    } catch {
      return false;
    }
  }, "tex");

const inline: z.ZodType<Inline> = z.lazy(() =>
  z.union([
    z.string().max(20000),
    z.strictObject({ kind: z.literal("em"), inlines: z.array(inline).max(200) }),
    z.strictObject({ kind: z.literal("strong"), inlines: z.array(inline).max(200) }),
    z.strictObject({ kind: z.literal("code"), text: z.string().max(2000) }),
    z.strictObject({ kind: z.literal("formula"), tex }),
    z.strictObject({ kind: z.literal("link"), href, text: line(500) }),
    z.strictObject({ kind: z.literal("term"), slug, text: z.string().max(200).optional() }),
    z.strictObject({ kind: z.literal("physicist"), slug, text: z.string().max(200).optional() }),
  ]),
);
const inlines = z.array(inline).max(400);

/** A picture: a file under blog/ in the images bucket, or a file of the site. Never another host, never "..". */
const imageSrc = z
  .string()
  .min(1)
  .max(500)
  .regex(/^(blog\/|\/(?!\/))[A-Za-z0-9._/-]+$/)
  .refine((value) => !value.includes(".."), "src");

const figure = z.union([
  z.strictObject({
    kind: z.literal("image"),
    src: imageSrc,
    // May be empty in a draft; a post is not published until every picture has one.
    alt: z.string().max(300),
    credit: z.string().max(200).optional(),
    width: z.number().int().positive().max(20000).optional(),
    height: z.number().int().positive().max(20000).optional(),
  }),
  z.strictObject({
    kind: z.literal("simulation"),
    component: z.string().refine((name) => SCENES.has(name), "component"),
    props: z.record(z.string(), z.unknown()).optional(),
  }),
]);

/** Blocks that can sit inside a section or a callout: everything but a section. */
const inner: z.ZodType<Block> = z.lazy(() =>
  z.union([
    z.strictObject({ type: z.literal("heading"), level: z.union([z.literal(3), z.literal(4)]), text: line(200) }),
    z.strictObject({ type: z.literal("paragraph"), inlines }),
    z.strictObject({ type: z.literal("equation"), id: z.string().max(40).optional(), tex, prose: z.string().max(1000).optional() }),
    z.strictObject({ type: z.literal("figure"), caption: z.string().max(600).optional(), content: figure }),
    z.strictObject({
      type: z.literal("callout"),
      variant: z.enum(["intuition", "math", "warning", "info", "note"]),
      children: z.array(inner).max(40),
    }),
    z.strictObject({ type: z.literal("list"), ordered: z.boolean(), items: z.array(inlines).min(1).max(100) }),
    z.strictObject({ type: z.literal("quote"), inlines, cite: z.string().max(200).optional() }),
    z.strictObject({
      type: z.literal("table"),
      header: z.array(inlines).max(12).optional(),
      rows: z.array(z.array(inlines).max(12)).min(1).max(100),
    }),
  ]),
);

const block: z.ZodType<Block> = z.union([
  z.strictObject({
    type: z.literal("section"),
    index: z.number().int().min(1).max(99),
    title: line(160),
    children: z.array(inner).max(200),
  }),
  inner,
]);

const cover = z.strictObject({
  src: imageSrc,
  alt: z.string().max(300),
  credit: z.string().max(200).optional(),
  width: z.number().int().positive().max(20000),
  height: z.number().int().positive().max(20000),
});

const slugs = (max: number) => z.array(slug).max(max);

/** What the editor sends for one post in one language. */
export const postInput = z.strictObject({
  slug: slug.refine((value) => !RESERVED_SLUGS.has(value), "reserved"),
  title: line(160),
  seoTitle: z.string().trim().max(60).nullable(),
  seoDescription: z.string().trim().max(160).nullable(),
  summary: z.string().trim().max(320).nullable(),
  blocks: z.array(block).max(400),
  cover: cover.nullable(),
  category: z.string().max(40),
  branch: slug.nullable(),
  tags: z.array(slug).max(5),
  sources: z
    .array(
      z.strictObject({
        title: line(300),
        url: z.string().max(2000).regex(/^https?:\/\/[^\s]+$/),
        publisher: z.string().max(120).optional(),
      }),
    )
    .max(30),
  related: z.strictObject({
    topics: z.array(z.string().max(160).regex(/^[a-z0-9-]+\/[a-z0-9-]+$/)).max(12),
    terms: slugs(12),
    physicists: slugs(12),
    playgrounds: slugs(6),
  }),
  author: slug,
  correction: z.string().trim().max(600).nullable(),
});

export type PostInput = z.infer<typeof postInput> & PostDraft;

export type ParsedPost =
  | { ok: true; post: PostInput }
  | { ok: false; /** Where the first problems are, e.g. "blocks.3.inlines.1.href". */ issues: string[] };

export function parsePostInput(value: unknown): ParsedPost {
  const result = postInput.safeParse(value);
  if (result.success) return { ok: true, post: result.data as PostInput };
  return { ok: false, issues: result.error.issues.slice(0, 10).map((issue) => issue.path.join(".") || "post") };
}
