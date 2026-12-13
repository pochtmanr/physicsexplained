import { describe, expect, it } from "vitest";
import {
  fold,
  matchEntry,
  prepareEntries,
  SCORE,
  search,
  splitHighlight,
  tokenize,
  type SearchCategory,
  type SearchEntry,
} from "@/lib/search/match";

const entry = (
  title: string,
  subtitle = "",
  category: SearchCategory = "topic",
  extra: Partial<SearchEntry> = {},
): SearchEntry => ({
  id: `${category}:${title}`,
  category,
  title,
  subtitle,
  href: `/${title.toLowerCase().replace(/\s+/g, "-")}`,
  ...extra,
});

const titles = (query: string, entries: SearchEntry[], limit = 50) =>
  search(prepareEntries(entries), query, { limit }).groups.flatMap((g) =>
    g.hits.map((h) => h.entry.title),
  );

const marked = (query: string, title: string) => {
  const hit = matchEntry(prepareEntries([entry(title)])[0], tokenize(query));
  return hit
    ? splitHighlight(title, hit.ranges)
        .filter((s) => s.match)
        .map((s) => s.text)
    : null;
};

describe("fold and tokenize", () => {
  it("ignores case and diacritics", () => {
    expect(fold("Schrödinger")).toBe("schrodinger");
    expect(fold("ÉTIENNE")).toBe("etienne");
    // Decomposed input folds the same as precomposed.
    expect(fold("é")).toBe("e");
  });

  it("removes Hebrew vowel points", () => {
    expect(fold("מְטֻטֶּלֶת")).toBe("מטטלת");
  });

  it("splits on spaces and punctuation and drops repeats", () => {
    expect(tokenize("  Simple-Pendulum, simple ")).toEqual(["simple", "pendulum"]);
    expect(tokenize(" \t ")).toEqual([]);
  });
});

describe("matchEntry", () => {
  it("needs every word, in the title or the subtitle", () => {
    const [p] = prepareEntries([entry("The Simple Pendulum", "Classical Mechanics Oscillations")]);
    expect(matchEntry(p, tokenize("pendulum simple"))).not.toBeNull();
    expect(matchEntry(p, tokenize("pendulum mechanics"))).not.toBeNull();
    expect(matchEntry(p, tokenize("pendulum optics"))).toBeNull();
    expect(matchEntry(p, [])).toBeNull();
  });

  it("matches keywords that are never shown", () => {
    const [p] = prepareEntries([
      entry("המטוטלת הפשוטה", "מכניקה קלאסית", "topic", { keywords: "THE SIMPLE PENDULUM" }),
    ]);
    expect(matchEntry(p, tokenize("pendulum"))?.ranges).toEqual([]);
    expect(matchEntry(p, tokenize("מטוטלת"))?.ranges).toEqual([[1, 7]]);
  });

  it("scores title prefix > word start > inside the title > subtitle", () => {
    const score = (title: string, subtitle = "") =>
      matchEntry(prepareEntries([entry(title, subtitle)])[0], ["wave"])!.score;
    const prefix = score("Wavelength");
    const word = score("Standing Waves");
    const inside = score("Microwaves");
    const sub = score("Interference", "Waves");
    expect(prefix).toBeGreaterThan(word);
    expect(word).toBeGreaterThan(inside);
    expect(inside).toBeGreaterThan(sub);
    expect(sub).toBeGreaterThan(0);
  });

  it("prefers a later word start to an earlier match inside a word", () => {
    const [p] = prepareEntries([entry("Microwave Wave")]);
    const hit = matchEntry(p, ["wave"])!;
    expect(hit.score).toBe(SCORE.titleWord);
    expect(hit.ranges).toEqual([[10, 14]]);
  });

  it("puts an exact title above a title that merely starts the same", () => {
    const exact = matchEntry(prepareEntries([entry("Energy")])[0], ["energy"])!;
    const longer = matchEntry(prepareEntries([entry("Energy Levels")])[0], ["energy"])!;
    expect(exact.score).toBeGreaterThan(longer.score);
  });
});

describe("highlighting", () => {
  it("marks the matched part of the title in its original spelling", () => {
    expect(marked("schrod", "Erwin Schrödinger")).toEqual(["Schröd"]);
    expect(marked("PEND", "The Simple Pendulum")).toEqual(["Pend"]);
  });

  it("covers a combining mark together with its letter", () => {
    expect(marked("cafe", "Café Wall")).toEqual(["Café"]);
  });

  it("marks every word and merges overlaps", () => {
    expect(marked("simple pend", "The Simple Pendulum")).toEqual(["Simple", "Pend"]);
    expect(marked("pen pendulum", "Pendulum")).toEqual(["Pendulum"]);
  });

  it("marks nothing when the match is only in the subtitle", () => {
    const [p] = prepareEntries([entry("Kepler", "Orbital Mechanics")]);
    expect(matchEntry(p, ["orbital"])!.ranges).toEqual([]);
  });

  it("splits text into runs", () => {
    expect(splitHighlight("abcdef", [[1, 3], [5, 6]])).toEqual([
      { text: "a", match: false },
      { text: "bc", match: true },
      { text: "de", match: false },
      { text: "f", match: true },
    ]);
    expect(splitHighlight("abc", [])).toEqual([{ text: "abc", match: false }]);
  });
});

describe("search", () => {
  const INDEX = [
    entry("Interference", "Waves"),
    entry("Microwaves"),
    entry("Standing Waves"),
    entry("Wavelength"),
    entry("Waves", "The branch of ripples", "branch"),
    entry("Thomas Young", "1773–1829 · British", "physicist"),
    entry("Wave Function", "concept", "dictionary"),
  ];

  it("returns nothing for an empty query", () => {
    const res = search(prepareEntries(INDEX), "   ");
    expect(res.groups).toEqual([]);
    expect(res.total).toBe(0);
  });

  it("ranks within a category", () => {
    expect(titles("wave", INDEX.filter((e) => e.category === "topic"))).toEqual([
      "Wavelength",
      "Standing Waves",
      "Microwaves",
      "Interference",
    ]);
  });

  it("breaks ties by shorter title, then index order", () => {
    expect(titles("wa", [entry("Water Waves"), entry("Wake"), entry("Wave")])).toEqual([
      "Wake",
      "Wave",
      "Water Waves",
    ]);
  });

  it("lists entries that cannot be opened after those that can", () => {
    const res = titles("wave", [
      entry("Wave", "", "topic", { href: null }),
      entry("Standing Waves"),
    ]);
    expect(res).toEqual(["Standing Waves", "Wave"]);
  });

  it("counts every category and puts the most relevant group first", () => {
    const res = search(prepareEntries(INDEX), "waves");
    expect(res.counts).toEqual({ topic: 3, branch: 1, module: 0, physicist: 0, dictionary: 0 });
    expect(res.total).toBe(4);
    // The branch is called exactly "Waves".
    expect(res.groups.map((g) => g.category)).toEqual(["branch", "topic"]);
  });

  it("keeps the fixed category order between equally good groups", () => {
    const res = search(
      prepareEntries([entry("Wave", "", "dictionary"), entry("Wave", "", "topic")]),
      "wave",
    );
    expect(res.groups.map((g) => g.category)).toEqual(["topic", "dictionary"]);
  });

  it("caps each group and reports how many matched", () => {
    const many = Array.from({ length: 9 }, (_, i) => entry(`Wave ${i}`));
    const res = search(prepareEntries(many), "wave", { limit: 6 });
    expect(res.groups[0].hits).toHaveLength(6);
    expect(res.groups[0].total).toBe(9);
    expect(res.counts.topic).toBe(9);
    // The default cap is 6 as well.
    expect(search(prepareEntries(many), "wave").groups[0].hits).toHaveLength(6);
  });

  it("filters groups by category without changing the counts", () => {
    const res = search(prepareEntries(INDEX), "wave", { categories: ["dictionary"] });
    expect(res.groups.map((g) => g.category)).toEqual(["dictionary"]);
    expect(res.counts.topic).toBe(4);
    expect(res.total).toBe(6);
  });

  it("finds a physicist by any part of the name, accents or not", () => {
    const people = [
      entry("Erwin Schrödinger", "", "physicist"),
      entry("Thomas Young", "", "physicist"),
    ];
    expect(titles("SCHRODINGER erwin", people)).toEqual(["Erwin Schrödinger"]);
    expect(titles("young british", INDEX)).toEqual(["Thomas Young"]);
  });
});
