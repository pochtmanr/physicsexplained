import { getPost } from "@/lib/blog/queries";
import { BLOG_SLUG } from "@/lib/blog/types";
import { figureImageUrl } from "@/lib/storage-url";
import { SITE } from "@/lib/seo/config";
import { renderCard } from "./shared";

/** The image formats the renderer can draw. A cover in another format (AVIF) is left out. */
const DRAWABLE: Readonly<Record<string, string>> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
};

async function pictureData(src: string): Promise<string | undefined> {
  const type = DRAWABLE[src.split("?")[0].split(".").pop()?.toLowerCase() ?? ""];
  if (!type) return undefined;
  const address = figureImageUrl(src);
  try {
    const response = await fetch(address.startsWith("/") ? SITE.buildUrl(address) : address);
    if (!response.ok) throw new Error(String(response.status));
    return `data:${type};base64,${Buffer.from(await response.arrayBuffer()).toString("base64")}`;
  } catch (err) {
    // The card is still drawn, on the plain background.
    console.error("[og] blog cover not loaded:", src, err);
    return undefined;
  }
}

/** A post's share image: its title over its cover picture. */
export async function blogOgImage({ slug, locale, eyebrow }: { slug: string; locale: string; eyebrow: string }) {
  const page = BLOG_SLUG.test(slug) ? await getPost(slug, locale) : null;
  if (!page) return renderCard({ locale, eyebrow: "physics", title: "physics" });
  const { post } = page;
  return renderCard({
    locale,
    eyebrow,
    title: post.title,
    picture: post.cover ? await pictureData(post.cover.src) : undefined,
  });
}
