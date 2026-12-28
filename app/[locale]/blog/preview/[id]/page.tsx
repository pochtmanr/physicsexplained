import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/config";
import { PostView } from "@/components/blog/post-view";
import { isPreviewAllowed } from "@/lib/blog/preview";
import { POST_COLUMNS, toPost, type Row } from "@/lib/blog/rows";
import { getServiceClient } from "@/lib/supabase-server";

// A draft, shown to whoever holds a link the editor in Business OS made
// (lib/blog/preview.ts). Never cached and never indexed.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Preview",
  robots: { index: false, follow: false },
};

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default async function BlogPreviewPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: Locale; id: string }>;
  searchParams: Promise<{ expires?: string; token?: string }>;
}) {
  const [{ locale, id }, { expires, token }] = await Promise.all([params, searchParams]);
  setRequestLocale(locale);
  if (!UUID.test(id) || !isPreviewAllowed(id, locale, expires, token, Date.now())) notFound();

  // The link was checked above; the draft is read past row level security.
  const { data, error } = await getServiceClient()
    .from("blog_posts")
    .select(POST_COLUMNS)
    .eq("id", id)
    .eq("locale", locale)
    .maybeSingle();
  if (error) {
    console.error("[blog] preview read failed:", error.message);
    notFound();
  }
  if (!data) notFound();
  const row = data as unknown as Row;
  // A draft has no publish date yet; it is shown with today's.
  const post = toPost({ ...row, published_at: row.published_at ?? new Date().toISOString() });
  if (!post) notFound();

  return <PostView post={post} locale={locale} preview />;
}
