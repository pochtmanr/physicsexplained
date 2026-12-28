import { describe, expect, it } from "vitest";
import {
  buildBlogJsonLd,
  buildBlogPostingJsonLd,
  buildProfilePageJsonLd,
  type BlogPostingParams,
} from "@/lib/seo/jsonld";

const params: BlogPostingParams = {
  url: "https://physics.it.com/blog/light-bends",
  news: true,
  headline: "Light bends twice",
  description: "A new measurement.",
  locale: "en",
  images: ["https://cdn.example/cover.jpg"],
  datePublished: "2026-12-01T10:00:00.000Z",
  dateModified: "2026-12-02T10:00:00.000Z",
  author: { name: "Roman Pochtman", url: "https://physics.it.com/blog/author/roman-pochtman", sameAs: ["https://x.com/RPochtman"] },
  section: "News",
  keywords: ["black holes", "gravity"],
  wordCount: 640,
  citations: [{ name: "The paper", url: "https://arxiv.org/abs/1" }],
  about: [
    { type: "DefinedTerm", name: "Black hole", url: "https://physics.it.com/dictionary/black-hole" },
    { type: "Person", name: "Albert Einstein", url: "https://physics.it.com/physicists/albert-einstein" },
  ],
};

describe("blog structured data", () => {
  it("marks news as NewsArticle and the rest as BlogPosting", () => {
    expect(buildBlogPostingJsonLd(params)["@type"]).toBe("NewsArticle");
    expect(buildBlogPostingJsonLd({ ...params, news: false })["@type"]).toBe("BlogPosting");
  });

  it("carries what Google asks of an article", () => {
    const out = buildBlogPostingJsonLd(params);
    expect(out.headline).toBe("Light bends twice");
    expect(out.image).toEqual(["https://cdn.example/cover.jpg"]);
    expect(out.datePublished).toBe("2026-12-01T10:00:00.000Z");
    expect(out.dateModified).toBe("2026-12-02T10:00:00.000Z");
    expect(out.author).toEqual({
      "@type": "Person",
      name: "Roman Pochtman",
      url: "https://physics.it.com/blog/author/roman-pochtman",
      sameAs: ["https://x.com/RPochtman"],
    });
    expect(out.publisher["@type"]).toBe("Organization");
    expect(out.mainEntityOfPage).toEqual({ "@type": "WebPage", "@id": params.url });
    expect(out.keywords).toBe("black holes, gravity");
    expect(out.citation).toEqual([{ "@type": "CreativeWork", name: "The paper", url: "https://arxiv.org/abs/1" }]);
  });

  it("puts terms under about and people under mentions", () => {
    const out = buildBlogPostingJsonLd(params);
    expect(out.about).toEqual([
      { "@type": "DefinedTerm", name: "Black hole", url: "https://physics.it.com/dictionary/black-hole" },
    ]);
    expect(out.mentions).toEqual([
      { "@type": "Person", name: "Albert Einstein", url: "https://physics.it.com/physicists/albert-einstein" },
    ]);
  });

  it("leaves counts out until a post has them", () => {
    expect(buildBlogPostingJsonLd(params)).not.toHaveProperty("interactionStatistic");
    const out = buildBlogPostingJsonLd({ ...params, likeCount: 12, commentCount: 3 });
    expect(out.commentCount).toBe(3);
    expect(out.interactionStatistic).toEqual([
      { "@type": "InteractionCounter", interactionType: "https://schema.org/LikeAction", userInteractionCount: 12 },
      { "@type": "InteractionCounter", interactionType: "https://schema.org/CommentAction", userInteractionCount: 3 },
    ]);
  });

  it("describes the blog and an author's page", () => {
    const blog = buildBlogJsonLd({
      url: "https://physics.it.com/blog",
      name: "Blog",
      description: "About",
      locale: "en",
      posts: [{ headline: "A", url: "https://physics.it.com/blog/a", datePublished: "2026-12-01T10:00:00.000Z" }],
    });
    expect(blog["@type"]).toBe("Blog");
    expect(blog.blogPost).toHaveLength(1);

    const profile = buildProfilePageJsonLd({
      url: "https://physics.it.com/blog/author/roman-pochtman",
      name: "Roman Pochtman",
      description: "Bio",
      jobTitle: "Editor",
      sameAs: [],
    });
    expect(profile["@type"]).toBe("ProfilePage");
    expect(profile.mainEntity["@type"]).toBe("Person");
    expect(profile.mainEntity).not.toHaveProperty("sameAs");
  });
});
