/** A text in both languages of the site, each written by hand. */
export interface Text {
  en: string;
  he: string;
}

export interface PlaygroundTry {
  id: string;
  title: Text;
  text: Text;
  /**
   * The simulation's state to start from; fields left out take the schema's
   * defaults. Checked against each playground's schema in
   * tests/content/playground-pages.test.ts.
   */
  state: Readonly<Record<string, unknown>>;
}

/**
 * The text of a playground's description page and popup. Plain text: the iOS
 * app shows the English of the same file.
 */
export interface PlaygroundPage {
  /** Search title, at most 60 characters, used as written. */
  seoTitle: Text;
  /** Search description, 120 to 158 characters. */
  seoDescription: Text;
  /** Under the title: what it is, in the words people search for. */
  tagline: Text;
  /** One line for a small card, at most 40 characters in English. */
  line: Text;
  /** Two or three sentences: what you do in it and what you see. */
  summary: Text;
  /** Shown in the iOS app; the website has one launch button instead. */
  tries: readonly PlaygroundTry[];
  /** The physics, in short titled parts. */
  how: readonly { title: Text; text: Text }[];
  controls: readonly Text[];
  faq: readonly { q: Text; a: Text }[];
}
