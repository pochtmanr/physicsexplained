# The blog

`/blog` is the site's news and explainer section: physics news with the physics behind it, written around the site's own figures, formulas, dictionary terms and physicists. Posts are written in Business OS and stored in this project's database. English comes first; a post has a Hebrew page only when Hebrew was written for it by hand.

On 2026-12-28 we verified both tables from migration `0036_blog.sql`, connected the production editor with dedicated blog credentials and published the three English launch articles. Their original editor files and illustrations are in [blog-launch](./blog-launch/). Edit the database copies in Business OS. Replaying a file with the same ID overwrites subsequent draft edits.

## Open the editor

Sign in as an owner or admin and open [Business OS → Projects → Physics.explained](https://simnetiq.com/admin?section=project&project=physics#blog). Look for Blog between Requests and Support. The public blog stays empty until the first English post is published. Select a title to edit it or use Preview to open a 30-minute link. Anyone with that link can read the draft. Cover images in the public images bucket are accessible by URL even before publication.

If the card is missing, check the project, role and deployed version. Older builds hide it when credentials are missing. Set both `BLOG_PHYSICS_KEY_ID` and `BLOG_PHYSICS_SECRET` in Business OS and a matching active key in `BOS_BLOG_KEYS` in Physics, with project ID `physics` and environment matching `BOS_ENVIRONMENT`. Restart each affected service after a server configuration change. A successful signed `list` verifies the connection and database read. Applying the table migration alone does not connect the editor.

Comments and the moderation queue are local and disabled pending review. See [the proposed migration and moderation workflow](blog-review/comments.md). Likes, views and sharing, the Trending and For you rows and the "In the news" links from topic pages are not built yet.

For reporting, use [the project journalism skill](../.agents/skills/physics-journalism/SKILL.md) and [the editorial research and review drafts](blog-review/editorial.md).

## Where things are

| Part | Where |
|---|---|
| Tables `blog_posts` (one row per post and language) and `blog_redirects` | `supabase/migrations/0036_blog.sql` |
| Types, categories, limits | `lib/blog/types.ts` |
| Authors (in code, one today) | `lib/blog/authors.ts` |
| Reads for pages, always through the public client and row level security | `lib/blog/queries.ts`, row parsing in `lib/blog/rows.ts` |
| Word count, reading time, links into the site | `lib/blog/text.ts` |
| The publish checklist | `lib/blog/publish-checks.ts` |
| Checking a post sent by the editor | `lib/blog/validate.ts` |
| Related posts, counts per category, branch and tag | `lib/blog/related.ts` |
| RSS and the news sitemap | `lib/blog/feed.ts`, `app/feeds/blog/[locale]/route.ts`, `app/news-sitemap.xml/route.ts` |
| Markdown mirrors (`/blog.md`, `/blog/<slug>.md`) | `lib/blog/markdown.ts`, `app/md/[...path]/route.ts` |
| Pages | `app/[locale]/blog/` (`page.tsx`, `page/[page]`, `[slug]`, `category`, `branch`, `tag`, `author`, `preview/[id]`) |
| Cards, the list page, the post itself | `components/blog/` (`post-view.tsx` is shared by the post page and the preview) |
| Share image | `app/[locale]/blog/[slug]/opengraph-image.tsx`, `lib/seo/og-templates/blog-card.tsx` |
| Structured data | `buildBlogPostingJsonLd`, `buildBlogJsonLd`, `buildProfilePageJsonLd` in `lib/seo/jsonld.ts` |
| The home page strip | `components/sections/blog-section.tsx` |
| Text | `messages/en/blog.json`, `messages/he/blog.json` |
| The endpoint Business OS writes through | `app/api/business-os/blog/route.ts`, `lib/business-os/blog/handler.ts` |
| Preview links | `lib/blog/preview.ts` |
| Sending a post file as a draft | `scripts/blog/draft.ts` (`pnpm blog:draft post.json`) |
| Tests | `tests/blog/`, `tests/business-os/blog.test.ts` |

## A post

The body is `Block[]` (`lib/content/blocks.ts`), the format topic pages use, drawn by `components/content/content-blocks.tsx`. So a post can hold sections, formulas, live figures, callouts, tables, quotes, pictures with a credit, and links to dictionary terms and physicists. There is no HTML in a post and no editor code on the public site.

One row per post and language. Slug, category, branch, tags, author, cover picture, sources and related pages belong to the post, and the save code writes them to every row of it. A list always pages over the English rows and shows the reader's language where a post has it; a card in another language is marked and links to that language's address.

Categories: `news`, `explained`, `history`, `study`, `updates`. `news` posts are marked up as `NewsArticle`, need a source, and appear in `/news-sitemap.xml` for 48 hours.

## Publishing rules

`runPublishChecks` decides. A post is published only when it has: a title; a search title of at most 60 characters; a search description of 105 to 160 characters; a valid slug; a summary; a cover at least 1200 px wide with a description; a description on every picture; a known category, branch (if any) and author; at most 5 tags; a source link if it is news; at least 2 links into the site (links in the text, live figures and related pages all count); at least 300 words. A published post cannot be saved in a state that fails them.

The first publish sets `published_at` and it never changes. Later saves move `updated_at`; the page shows "Updated" once that is a day or more later. Renaming a published post leaves a permanent redirect from the old address. Taking the English post down takes its translations down too.

## The writing endpoint

`POST /api/business-os/blog`, body `{ "op": …, … }`, signed like an account action (`lib/business-os/export/hmac.ts`, same nonce table) with `BOS_BLOG_KEYS`, or `BOS_ACTION_KEYS` when that is not set. Needs `BOS_ENVIRONMENT`. Without keys it answers 503.

| `op` | Arguments | Does |
|---|---|---|
| `options` | | Categories, authors, live branches, locales, the figure list, where pictures are served from |
| `list` | | Every row, drafts included |
| `get` | `id` | Every language of one post, each with its checklist |
| `save` | `id`, `locale`, `post` | Stores one language as it is. The editor makes the id. `INVALID_POST` with the failing paths, `SLUG_TAKEN`, `ENGLISH_FIRST`, `CHECKS_FAILED` for a published post. A save that reaches a published row needs `confirmed: true`, which Business OS sets only after its Telegram confirmation; otherwise `NEEDS_CONFIRM` |
| `publish` | `id`, `locale` | `CHECKS_FAILED` with the failing ids, or publishes |
| `unpublish` | `id`, `locale` | Back to a draft |
| `pin` | `id`, `pinned` | One lead story at a time, published posts only |
| `delete` | `id`, `locale?` | Drafts only |
| `upload` | `contentType`, `data` (base64), `width`, `height` | JPEG, PNG, WebP or AVIF up to 8 MB into the `images` bucket under `blog/` |
| `preview` | `id`, `locale` | A link to `/blog/preview/<id>` that works for 30 minutes |

Publishing, unpublishing and saving a published post call `revalidatePath` for the blog, the home page, the feeds, the sitemaps and the Markdown mirrors, and send the changed addresses to IndexNow (`lib/seo/indexnow.ts`; nothing is sent without `INDEXNOW_KEY`).

`validate.ts` takes nothing on trust: unknown fields are refused, links must be `http(s)` or a path of the site, pictures must be under `blog/` or a file of the site, formulas must be TeX that KaTeX can set, and a live figure must be in `lib/ask/scene-meta.generated.ts`.

The editor is in Business OS (`/Volumes/RomanSSD/simnetiqcom`, `components/business-os/admin/blog/`). `tests/blog/fixtures/editor-post.json` is a post exactly as the editor sends it; Business OS keeps the same file at `contracts/physics-blog/v1/editor-post.json`. Change the two together.

The server in front of the site must let a request body of a few megabytes through to this route, or picture uploads fail. The editor scales pictures to 2000 px wide JPEG first, usually well under 1 MB.

## Search engines

- Each post: title, description, canonical, hreflang only for the languages it has, Open Graph `article` fields, a 1200 × 630 share image, `max-image-preview:large`, and `BlogPosting` or `NewsArticle` plus `BreadcrumbList`.
- `/blog` has `Blog` markup; an author page has `ProfilePage`.
- Posts, list pages and tag pages with 3 or more posts are in `app/sitemap.ts`. A tag page with fewer is `noindex`.
- RSS at `/blog/feed.xml` and `/he/blog/feed.xml` (rewrites in `next.config.mjs`).
- After the first deploy: submit `/news-sitemap.xml` in Search Console and run a post through the Rich Results Test.

## Known gaps

- Structured data lists one cover picture, not the three shapes Google suggests.
- The share image cannot draw an AVIF cover; the editor uploads JPEG, so this only affects a cover added another way.
- Category, branch, tag and author pages show the newest 60 posts and are not paged.
- The editor's changes are not written to an audit table in either project; publishing is logged on the Business OS server.
