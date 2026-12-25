import { describe, it, expect } from "vitest";
import { getLiveBranches } from "@/lib/content/branches";
import { TOPIC_SEO, getTopicSeo } from "@/lib/content/topic-seo";
import { TERM_SEO } from "@/lib/content/term-seo";
import { getTermArticle } from "@/lib/content/term-articles";
import {
  MAX_TITLE_LENGTH,
  buildBranchTitle,
  buildEquationTitle,
  buildPhysicistTitle,
  buildTermTitle,
} from "@/lib/seo/title";

// Google shows about 60 characters of a title and about 160 of a description.
const MAX_DESCRIPTION = 160;
const MIN_DESCRIPTION = 105;

function strings(seo: { title: object; description: object }) {
  return {
    titles: Object.values(seo.title) as string[],
    descriptions: Object.values(seo.description) as string[],
  };
}

describe("hand-written topic search snippets", () => {
  const live = getLiveBranches().flatMap((b) =>
    b.topics.filter((t) => t.status === "live").map((t) => `${b.slug}/${t.slug}`),
  );

  it("every live topic has an English title and description", () => {
    const missing = live.filter((slug) => {
      const seo = getTopicSeo(slug, "en");
      return !seo.seoTitle || !seo.seoDescription;
    });
    expect(missing).toEqual([]);
  });

  it("every entry belongs to a topic in the registry", () => {
    const known = new Set(
      getLiveBranches().flatMap((b) => b.topics.map((t) => `${b.slug}/${t.slug}`)),
    );
    const stray = Object.entries(TOPIC_SEO).flatMap(([branch, topics]) =>
      Object.keys(topics)
        .map((topic) => `${branch}/${topic}`)
        .filter((slug) => !known.has(slug)),
    );
    expect(stray).toEqual([]);
  });

  it("titles and descriptions fit what search results show", () => {
    const bad: string[] = [];
    for (const [branch, topics] of Object.entries(TOPIC_SEO)) {
      for (const [topic, seo] of Object.entries(topics)) {
        const { titles, descriptions } = strings(seo);
        for (const t of titles) if (t.length > MAX_TITLE_LENGTH) bad.push(`${branch}/${topic} title ${t.length}`);
        for (const d of descriptions) {
          if (d.length > MAX_DESCRIPTION || d.length < MIN_DESCRIPTION) {
            bad.push(`${branch}/${topic} description ${d.length}`);
          }
        }
      }
    }
    expect(bad).toEqual([]);
  });

  it("no two topics share an English title", () => {
    const titles = Object.values(TOPIC_SEO).flatMap((topics) =>
      Object.values(topics).map((seo) => seo.title.en),
    );
    expect(new Set(titles).size).toBe(titles.length);
  });

  it("a language with a title also has a description", () => {
    const uneven = Object.entries(TOPIC_SEO).flatMap(([branch, topics]) =>
      Object.entries(topics)
        .filter(([, seo]) => Object.keys(seo.title).sort().join() !== Object.keys(seo.description).sort().join())
        .map(([topic]) => `${branch}/${topic}`),
    );
    expect(uneven).toEqual([]);
  });
});

describe("hand-written dictionary search snippets", () => {
  it("no entry is shadowed by a full article", () => {
    // A term with a full article takes its title from the article; an entry
    // here would never be read. (Not every slug is in the glossary registry:
    // a few pages, such as bethe-heitler-formula, exist only as database rows.)
    const shadowed = Object.keys(TERM_SEO).filter((slug) => getTermArticle(slug)?.seo);
    expect(shadowed).toEqual([]);
  });

  it("titles and descriptions fit what search results show", () => {
    const bad: string[] = [];
    for (const [slug, seo] of Object.entries(TERM_SEO)) {
      const { titles, descriptions } = strings(seo);
      for (const t of titles) if (t.length > MAX_TITLE_LENGTH) bad.push(`${slug} title ${t.length}`);
      for (const d of descriptions) {
        if (d.length > MAX_DESCRIPTION || d.length < MIN_DESCRIPTION) bad.push(`${slug} description ${d.length}`);
      }
    }
    expect(bad).toEqual([]);
  });
});

describe("automatic title patterns", () => {
  it("a dictionary term says it is a definition", () => {
    expect(buildTermTitle("generalised coordinates", "en")).toBe(
      "Generalised coordinates: Definition and Meaning in Physics",
    );
    expect(buildTermTitle("אנטרופיה", "he")).toBe("אנטרופיה: הגדרה ומשמעות בפיזיקה");
  });

  it("a long term drops to a shorter pattern, then to the bare name", () => {
    const long = "Relativistic velocity addition for collinear motion";
    expect(buildTermTitle(long, "en")).toBe(long);
    expect(buildTermTitle("Total internal reflection of light", "en")).toBe(
      "Total internal reflection of light: Physics Definition",
    );
  });

  it("an equation is called a formula unless its name already says so", () => {
    expect(buildEquationTitle("Instantaneous Velocity", "en")).toBe(
      "Instantaneous Velocity Formula: Meaning and When to Use It",
    );
    expect(buildEquationTitle("Coulomb's Law", "en")).toBe(
      "Coulomb's Law: Meaning, Derivation and When to Use It",
    );
  });

  it("a physicist's title carries the years", () => {
    expect(buildPhysicistTitle("Isaac Newton", "1642", "1727", "en")).toBe(
      "Isaac Newton (1642–1727): Life, Work and Discoveries",
    );
    expect(buildPhysicistTitle("Roger Penrose", "1931", "—", "en")).toBe(
      "Roger Penrose (born 1931): Life, Work and Discoveries",
    );
  });

  it("a branch title says what the page offers", () => {
    expect(buildBranchTitle("Classical Mechanics", "en")).toBe(
      "Classical Mechanics: Lessons, Simulations and Problems",
    );
  });

  it("never exceeds the limit when a shorter pattern exists", () => {
    for (const name of ["Entropy", "Electromagnetic field tensor", "Magnetic vector potential"]) {
      expect(buildTermTitle(name, "en").length).toBeLessThanOrEqual(MAX_TITLE_LENGTH);
    }
  });
});
