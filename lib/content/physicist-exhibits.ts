import type { Locale } from "@/i18n/config";
import type { ImageCredit } from "./physicist-portraits";
import type { TopicRef } from "./types";
import { EXHIBITS } from "./physicist-exhibits.data";

/** Text in every language of the site. */
export type Localized = Record<Locale, string>;

/** A picture beside the article: an instrument, a manuscript, a diagram. */
export interface ExhibitFigure {
  src: string;
  width: number;
  height: number;
  /** Which part of the article it sits beside. */
  beside: "biography" | "formulas";
  /** The paragraph or formula it belongs to, from 0. */
  at: number;
  title: Localized;
  caption: Localized;
  alt: Localized;
  /** The dictionary article about the thing shown. */
  term?: string;
  source: ImageCredit;
}

export interface ExhibitFormula {
  tex: string;
  text: Localized;
  /** The topic page that derives it. */
  topic?: TopicRef;
}

export interface ExhibitTable {
  title: Localized;
  intro?: Localized;
  header: readonly Localized[];
  /** A plain string is the same in every language (numbers, units). */
  rows: readonly (readonly (string | Localized)[])[];
}

export interface ExhibitLink {
  url: string;
  label: Localized;
  publisher: string;
}

/** What an article shows besides the biography. */
export interface PhysicistExhibits {
  figures: readonly ExhibitFigure[];
  formulas: readonly ExhibitFormula[];
  table?: ExhibitTable;
  links: readonly ExhibitLink[];
  /** Dictionary terms for their discoveries and devices, most telling first. */
  terms?: readonly string[];
}

const NONE: PhysicistExhibits = { figures: [], formulas: [], links: [] };

export function getExhibits(slug: string): PhysicistExhibits {
  return EXHIBITS[slug] ?? NONE;
}

export function cellText(cell: string | Localized, locale: Locale): string {
  return typeof cell === "string" ? cell : cell[locale];
}
