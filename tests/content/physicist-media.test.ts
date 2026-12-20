import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import katex from "katex";
import { describe, expect, it } from "vitest";
import { getTerm } from "@/lib/content/glossary";
import { getTopic } from "@/lib/content/branches";
import { EXHIBITS } from "@/lib/content/physicist-exhibits.data";
import { FIGURE_ROWS } from "@/lib/content/physicist-figures";
import { physicistMarkdown } from "@/lib/content/physicist-markdown";
import { ORIGINAL_PORTRAITS } from "@/lib/content/physicist-originals";
import { getPortrait, initials, PORTRAIT_SLUGS } from "@/lib/content/physicist-portraits";
import { getPhysicistTerms, getTermImage } from "@/lib/content/physicist-terms";
import { getPhysicist } from "@/lib/content/physicists";

const PUBLIC = path.resolve(__dirname, "../../public");
const LICENSE =
  /^(Public domain|Copyrighted free use|No known copyright restrictions|CC0|CC BY(-SA)? \d\.\d( [a-z]{2})?)$/;

/** Physicists whose page comes only from content_entries, with no row in PHYSICISTS. */
const DATABASE_ONLY = new Set([
  "claude-cohen-tannoudji",
  "lars-onsager",
  "lev-landau",
  "linus-pauling",
  "mario-molina",
  "sherwood-rowland",
  "thomas-midgley",
  "walther-nernst",
  "william-phillips",
]);

/** Width and height from a WebP file's header. */
function webpSize(file: string): { width: number; height: number } {
  const b = readFileSync(file);
  expect(b.toString("latin1", 8, 12)).toBe("WEBP");
  const chunk = b.toString("latin1", 12, 16);
  if (chunk === "VP8X") return { width: b.readUIntLE(24, 3) + 1, height: b.readUIntLE(27, 3) + 1 };
  if (chunk === "VP8L") {
    const bits = b.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
}

/** Width and height from an AVIF file's first `ispe` box. */
function avifSize(file: string): { width: number; height: number } {
  const b = readFileSync(file);
  expect(b.toString("latin1", 4, 8)).toBe("ftyp");
  const at = b.indexOf("ispe", 0, "latin1");
  expect(at, file).toBeGreaterThan(0);
  return { width: b.readUInt32BE(at + 8), height: b.readUInt32BE(at + 12) };
}

function imageSize(file: string): { width: number; height: number } {
  return file.endsWith(".avif") ? avifSize(file) : webpSize(file);
}

function checkImage(image: {
  src: string;
  width: number;
  height: number;
  source: { credit: string; license: string; licenseUrl: string | null; sourceUrl: string };
}) {
  const file = path.join(PUBLIC, image.src);
  expect(existsSync(file), image.src).toBe(true);
  expect(imageSize(file), image.src).toEqual({ width: image.width, height: image.height });
  expect(image.source.credit, image.src).not.toBe("");
  expect(image.source.credit, image.src).not.toMatch(/<|&\w+;/);
  expect(image.source.license, image.src).toMatch(LICENSE);
  expect(image.source.sourceUrl, image.src).toMatch(/^https:\/\//);
  if (image.source.license.startsWith("CC BY")) {
    expect(image.source.licenseUrl, image.src).toMatch(/^https:\/\/creativecommons\.org\//);
  }
}

describe("physicist portraits", () => {
  it("belong to known physicists and match their files", () => {
    for (const slug of PORTRAIT_SLUGS) {
      if (!DATABASE_ONLY.has(slug)) expect(getPhysicist(slug), slug).toBeDefined();
      const portrait = getPortrait(slug)!;
      if (portrait.source) checkImage({ ...portrait, source: portrait.source });
      for (const focus of [portrait.focusX, portrait.focusY]) {
        expect(focus, slug).toBeGreaterThanOrEqual(0);
        expect(focus, slug).toBeLessThanOrEqual(100);
      }
    }
  });

  it("shows every original portrait", () => {
    expect(Object.keys(ORIGINAL_PORTRAITS)).toHaveLength(38);
    for (const slug of Object.keys(ORIGINAL_PORTRAITS)) {
      expect(getPhysicist(slug), slug).toBeDefined();
      expect(getPortrait(slug), slug).not.toBeNull();
    }
    expect(getPortrait("galileo-galilei")!.src).toContain("physicists/galileo-galilei.avif");
  });

  it("falls back to initials", () => {
    expect(getPortrait("nobody")).toBeNull();
    expect(initials("Rolf Landauer")).toBe("RL");
    expect(initials("Archimedes")).toBe("A");
  });
});

describe("physicist exhibits", () => {
  it("have files, words and credits", () => {
    for (const [slug, { figures }] of Object.entries(EXHIBITS)) {
      expect(getPhysicist(slug), slug).toBeDefined();
      for (const figure of figures) {
        checkImage(figure);
        for (const words of [figure.title, figure.caption, figure.alt]) {
          expect(words.en, figure.src).not.toBe("");
          expect(words.he, figure.src).toMatch(/[א-ת]/);
        }
      }
    }
  });

  it("leave no image file or credit unused", () => {
    const used = new Set([
      ...Object.values(EXHIBITS).flatMap((e) => e.figures.map((f) => f.src)),
      ...PORTRAIT_SLUGS.map((slug) => getPortrait(slug)!.src),
    ]);
    const root = path.join(PUBLIC, "images/physicists");
    for (const dir of readdirSync(root, { withFileTypes: true })) {
      if (!dir.isDirectory()) continue;
      for (const file of readdirSync(path.join(root, dir.name))) {
        expect(used).toContain(`/images/physicists/${dir.name}/${file}`);
      }
    }
    for (const key of Object.keys(FIGURE_ROWS)) expect(used).toContain(`/images/physicists/${key}`);
  });

  it("have formulas that render and link to real topics", () => {
    for (const { formulas } of Object.values(EXHIBITS)) {
      for (const { tex, topic } of formulas) {
        expect(() => katex.renderToString(tex, { throwOnError: true })).not.toThrow();
        if (topic) expect(getTopic(topic.branchSlug, topic.topicSlug), topic.topicSlug).toBeDefined();
      }
    }
  });

  it("have tables whose rows match their header", () => {
    for (const [slug, { table }] of Object.entries(EXHIBITS)) {
      for (const row of table?.rows ?? []) expect(row, slug).toHaveLength(table!.header.length);
    }
  });
});

describe("physicist dictionary terms", () => {
  it("exist in the dictionary", () => {
    for (const { terms, figures } of Object.values(EXHIBITS)) {
      const slugs = [...(terms ?? []), ...figures.flatMap((f) => (f.term ? [f.term] : []))];
      for (const slug of slugs) expect(getTerm(slug), slug).toBeDefined();
    }
  });

  it("come from the dictionary's own links when none are chosen", () => {
    expect(getPhysicistTerms("edwin-hubble")).toContain("hubble-constant");
    expect(getPhysicistTerms("nobody")).toEqual([]);
  });

  it("use the picture of the dictionary article", () => {
    expect(getTermImage({ illustration: "/a.svg", images: [{ src: "/b.avif" }] })).toBe("/a.svg");
    expect(getTermImage({ images: [{ src: "/b.avif" }] })).toBe("/b.avif");
    expect(getTermImage({ images: [] })).toBeNull();
    expect(getTermImage({})).toBeNull();
  });
});

describe("physicistMarkdown", () => {
  it("includes works in either shape, formulas and the table", () => {
    const text = physicistMarkdown(
      "galileo-galilei",
      { majorWorks: ["Les Atomes (1913)"], contributions: ["a law"], sameAs: ["https://example.org"] },
      "https://physics.it.com",
    ).join("\n\n");
    expect(text).toContain("- *Les Atomes*, 1913");
    expect(text).toContain("| Io | 1.77 days |");
    expect(text).toContain("s = \\tfrac{1}{2}");
    expect(text).toContain("https://example.org");
  });

  it("is empty for a physicist with nothing else to show", () => {
    expect(physicistMarkdown("nobody", {}, "https://physics.it.com")).toEqual([]);
  });
});
