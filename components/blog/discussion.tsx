"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { buttonVariants } from "@/components/ui/button";
import { COMMENT_LIMIT, discussionLogin, type Discussion } from "@/lib/blog/discussion";
import { formatBlogDate } from "@/lib/blog/format";

type Props = { post: string; slug: string; locale: string };
const endpoint = "/api/blog/comments";

export function BlogDiscussion({ post, slug, locale }: Props) {
  const t = useTranslations("blog.comments");
  const [data, setData] = useState<Discussion>();
  const [text, setText] = useState("");
  const [request, setRequest] = useState({ offset: 0 });
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [posting, setPosting] = useState(false);
  const [notice, setNotice] = useState<"duplicate" | "limited" | "failed" | "invalid" | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ post, locale, offset: String(request.offset) });
    async function read() {
      try {
        const response = await fetch(`${endpoint}?${params}`, { signal: controller.signal, cache: "no-store" });
        if (!response.ok) throw new Error();
        const page: Discussion = await response.json();
        if (!controller.signal.aborted) {
          setData(previous => ({
            ...page,
            comments: request.offset ? [...(previous?.comments ?? []), ...page.comments] : page.comments,
          }));
        }
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    void read();
    return () => controller.abort();
  }, [post, locale, request]);

  function load(offset: number) {
    setFailed(false);
    setLoading(true);
    setRequest({ offset });
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (posting || !text.trim() || !data?.signedIn) return;
    setPosting(true);
    setNotice(null);
    try {
      const response = await fetch(endpoint, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ post, locale, body: text }),
      });
      if (response.status === 202) {
        setData({ ...data, pending: true });
        setText("");
      } else if (response.status === 401) {
        setData({ ...data, signedIn: false, pending: false });
      } else {
        setNotice(response.status === 429 ? "limited" : response.status === 409 ? "duplicate" : response.status === 400 ? "invalid" : "failed");
      }
    } catch {
      setNotice("failed");
    } finally {
      setPosting(false);
    }
  }

  const secondary = buttonVariants({ variant: "ghost", size: "sm" });
  return (
    <section id="comments" aria-labelledby="discussion-heading" className="mb-14 scroll-mt-24 text-[var(--color-fg-1)] md:mb-20">
      <h2 id="discussion-heading" className="text-2xl tracking-tight text-[var(--color-fg-0)]">{t("title")}</h2>
      {data && !data.comments.length ? <p className="mt-3">{t("empty")}</p> : null}
      {data?.comments.length ? (
        <ol className="mt-3 divide-y divide-[var(--color-fg-4)]">
          {data.comments.map((item, index) => (
            <li className="py-4" key={`${item.createdAt}-${index}`}>
              <div className="flex flex-wrap gap-3 text-sm">
                <span>{t("reader")} <bdi dir="ltr">{item.alias}</bdi></span>
                <time dateTime={item.createdAt}>{formatBlogDate(item.createdAt, locale)}</time>
              </div>
              <p dir="auto" className="mt-2 whitespace-pre-wrap text-start text-[var(--color-fg-0)] [overflow-wrap:anywhere]">{item.body}</p>
            </li>
          ))}
        </ol>
      ) : null}
      <div role="status" className="mt-3 text-sm">
        {loading ? t("loading") : failed ? (
          <>{t("failed")} <button className={secondary} onClick={() => load(request.offset)}>{t("retry")}</button></>
        ) : data?.more ? <button className={secondary} disabled={posting} onClick={() => load(data.comments.length)}>{t("more")}</button> : null}
        {data?.pending ? <p className="mt-2">{t("pending")}</p> : null}
      </div>
      {data?.signedIn ? (
        <form className="mt-4" onSubmit={submit}>
          <label htmlFor="comment-text" className="text-sm">{t("label")}</label>
          <textarea id="comment-text" dir="auto" value={text} onChange={event => setText(event.target.value)}
            required disabled={posting} maxLength={COMMENT_LIMIT} rows={3} aria-describedby="comment-hint"
            className="mt-2 block w-full resize-y rounded-[var(--radius-tray)] border border-[var(--color-fg-4)] bg-[var(--color-surface-1)] p-3 text-start text-[var(--color-fg-0)] focus-visible:outline-[var(--color-cyan)]" />
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <p id="comment-hint" className="max-w-[52ch] text-sm">{t("hint", { limit: COMMENT_LIMIT })}</p>
            <button type="submit" className={buttonVariants({ variant: "primary", size: "sm" })} disabled={loading || posting || !text.trim()}>
              {posting ? t("posting") : notice === "failed" ? t("retry") : t("post")}
            </button>
          </div>
          {notice ? <p role="alert" className="mt-2 text-sm">{t(notice)}</p> : null}
        </form>
      ) : data ? <a className={secondary} href={discussionLogin(slug, locale)}>{t("signIn")}</a> : null}
    </section>
  );
}
