# Proposed discussion rollout · awaiting approval

[Migration 0038](../../supabase/migrations/0038_blog_comments.sql) has been exercised in a disposable local PostgreSQL instance only. It grants no reader access when applied. The article release can ship independently.

## What readers see

A thread belongs to the composite key (post UUID, locale). A new slug keeps the discussion. English and Hebrew have separate threads. Unpublishing hides the thread immediately on the next read, including from the author. Deleting a language or account cascades to its comments. No comments appear in preview. An in-page sign-in link carries the localized URL and encoded #comments through the normal safe redirect.

The article shell stays cacheable. The discussion loads separately with private, no-store responses. Guests can read 20 approved messages at a time. Authors see a pending receipt for their own submissions. Everyone sees only plain text, timestamp and a random eight-character alias scoped to one account in that thread. No profile lookup. Reader-written text may itself disclose personal data, so the form warns against it and an editor checks it.

## Moderation

1. A verified account submits up to 1,500 characters. The database derives the owner from the JWT, serializes submissions per account and refuses a repeat on the same thread within ten minutes. Five submissions across all posts per ten minutes are allowed, including rejected ones. Anonymous users cannot submit. No role has direct reader access to the table.
2. In Business OS → Physics → Blog, a writer loads the oldest 50 pending comments on currently published language versions. The signed queue supplies post title, language, date, comment key and text. It omits account identifiers and email. No AI, messaging or third-party comment platform receives the text.
3. Approve a relevant question, correction or good-faith disagreement, including a mistaken argument worth discussing. Reject spam, threats, harassment, private details and unsafe links. Hold ambiguous cases for another editor. Investigate proposed article corrections separately. Never silently rewrite a reader’s words.
4. Approval and rejection require an owner or admin with a confirmed browser through the existing Telegram step-up. Business OS strips any supplied confirmation and signs its own decision. Only pending rows can transition. A second decision fails. Reload after a conflict. The signed action stores decision time and status. Business OS logs the action and staff identity without the body. Public reads show approved rows on refresh. Rejected rows are retained until account or post deletion. There is no self-edit or appeal UI in this version.

[Remark42](https://remark42.com/docs/configuration/premoderation/) offers a useful premoderation model but would add storage, authentication integration and a second administration surface. [giscus](https://giscus.app/) puts identity and discussion on GitHub. Here the existing signed editor, Supabase accounts and a single protected table cover the requested workflow.

## Approval and activation

- Review retention, privacy copy and moderation staffing. Approve schema application separately from public launch. No production application or grant has been made.
- Once approved, apply 0038 manually and verify the table, RLS, functions, grants and cascades. Enable BLOG_MODERATION_ENABLED=1 on both servers with the queue code deployed and test signed access. The public UI and API remain off.
- Only upon separate approval for readers, grant the two RPCs below and enable BLOG_COMMENTS_ENABLED=1 in Physics. Rebuild or invalidate affected article pages. Test a guest, two separate signed-in readers and a moderator.

```sql
grant execute on function public.blog_discussion(uuid,text,int) to anon, authenticated;
grant execute on function public.submit_blog_comment(uuid,text,text) to authenticated;
```

To stop submissions or close access, revoke the corresponding grants as well as disabling the flag. Application flags alone cannot close PostgREST. Keep the table and review records intact.

```sql
revoke execute on function public.submit_blog_comment(uuid,text,text) from authenticated;
revoke execute on function public.blog_discussion(uuid,text,int) from anon, authenticated;
```

## Local verification

From the Physics root, use a temporary directory with @electric-sql/pglite 0.6.4 installed. Copy tests/blog/comments-postgres.mjs there and run the copy with Node from the Physics root. It creates an in-memory database with synthetic roles, two accounts and auth.uid(), applies 0036 and 0038 there, checks default closure, simulates grants, and exercises access, visibility, limits and deletion. It takes no database URL. Vitest covers HTTP status, private responses, rendering, login return, preview isolation and signed decisions. An end-to-end live Supabase and Telegram test remains outside the local approval.
