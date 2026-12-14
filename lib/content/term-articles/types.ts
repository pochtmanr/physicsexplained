import type { ExhibitFormula, ExhibitLink, ExhibitTable, Localized } from "../physicist-exhibits";

/**
 * A full dictionary article. One file per term in this folder, registered in
 * `index.ts`. It takes the place of the text stored for the term; the title
 * and the one-line definition still come from the database.
 *
 * Text is light markup (see `term-markup.ts`):
 *   *emphasis*  **strong**  $\LaTeX$
 *   [[term:slug|words]]  [[person:slug|words]]  [[/path|words]]
 */
export type TermBlock =
  | Localized
  /** A subheading. */
  | { heading: Localized }
  /**
   * An interactive figure, by its name in the simulation registry. The first
   * sentence of the caption is its title (72 characters at most), the rest is
   * shown in full view. Figure numbers are added by the page.
   */
  | { scene: string; caption: Localized }
  /**
   * One of the term's own pictures, counted from 0. The first sentence
   * of the caption is its title; the rest is the description beside it.
   */
  | {
      picture: number;
      caption: Localized;
      /** Width and height of the file in pixels. */
      size: readonly [number, number];
      /** CSS object-position, when the middle is the wrong part to show. */
      focus?: string;
      /** The article's interactive figure that shows this thing at work. */
      works?: string;
    };

export interface TermSection {
  title: Localized;
  blocks: readonly TermBlock[];
}

export interface TermEvent {
  /** A year, a span, or words such as "2nd century". */
  year: string | Localized;
  title: Localized;
  text: Localized;
}

export interface TermQuestion {
  question: Localized;
  answer: Localized;
}

export interface TermArticle {
  seo: {
    /** The whole <title>, 60 characters at most. */
    title: Localized;
    /** The search description, 155 characters at most. */
    description: Localized;
  };
  /** Paragraphs and figures under "Definition". */
  definition: readonly TermBlock[];
  sections: readonly TermSection[];
  formulas: readonly ExhibitFormula[];
  table: ExhibitTable;
  timeline: readonly TermEvent[];
  questions: readonly TermQuestion[];
  /** Slugs of related dictionary terms, closest first. */
  related: readonly string[];
  /** Where the facts come from. */
  links: readonly ExhibitLink[];
}
