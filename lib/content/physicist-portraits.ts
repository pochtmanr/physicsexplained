import { storageUrl } from "../storage-url";
import { ORIGINAL_PORTRAITS } from "./physicist-originals";
import data from "./physicist-portraits.json";

/** Where a picture comes from. Shown beside it, as CC licences require. */
export interface ImageCredit {
  /** "Justus Sustermans, 1636" */
  credit: string;
  /** "Public domain", "CC0", "CC BY-SA 4.0" … */
  license: string;
  /** The licence's text, for Creative Commons pictures. */
  licenseUrl: string | null;
  /** The picture's page at Wikimedia Commons, NASA or the museum. */
  sourceUrl: string;
  /** How the file differs from the source, e.g. "Cropped". */
  modified: string | null;
}

export interface Portrait {
  src: string;
  width: number;
  height: number;
  /** Centre of the face, in percent, kept in view when the frame trims. */
  focusX: number;
  focusY: number;
  /** Null for pictures with no recorded source. */
  source: ImageCredit | null;
  /** A doubt about the likeness, e.g. an imagined portrait. English. */
  note: string | null;
}

/** `credit` is null where the source of an added picture is not known. */
type PortraitRow = Omit<Portrait, "src" | "source"> &
  (ImageCredit | { [K in keyof ImageCredit]: K extends "modified" ? string | null : null });

/**
 * Added portraits live in `public/images/physicists/<slug>/portrait.avif`, with
 * their sizes and credits in physicist-portraits.json.
 */
const ROWS = data as Record<string, PortraitRow>;

/** Physicists with an added portrait. */
export const PORTRAIT_SLUGS: readonly string[] = Object.keys(ROWS);

/**
 * Originals that an added portrait replaces: a different person, or too
 * small to show at this size.
 */
const REPLACED = new Set([
  "adrien-marie-legendre",
  "hipparchus",
  "henry-cavendish",
  "john-wallis",
  "joseph-louis-lagrange",
  "leonhard-euler",
  "rene-descartes",
]);

/** The site's own portrait first, then an added one. */
export function getPortrait(slug: string): Portrait | null {
  const row = ROWS[slug];
  const original = ORIGINAL_PORTRAITS[slug];
  if (original && !(row && REPLACED.has(slug))) {
    const [file, width, height, focusX, focusY] = original;
    const src = storageUrl(`physicists/${file}`);
    return { src, width, height, focusX, focusY, source: null, note: null };
  }
  if (!row) return null;
  const { width, height, focusX, focusY, note, credit, license, licenseUrl, sourceUrl, modified } = row;
  const source =
    credit !== null && license !== null && sourceUrl !== null
      ? { credit, license, licenseUrl, sourceUrl, modified }
      : null;
  return {
    src: `/images/physicists/${slug}/portrait.avif`,
    width,
    height,
    focusX,
    focusY,
    note,
    source,
  };
}

/** Up to two initials, for a physicist without a portrait. */
export function initials(name: string): string {
  const words = name.split(/\s+/).filter(Boolean);
  if (words.length === 0) return "";
  const last = words.length > 1 ? (words[words.length - 1][0] ?? "") : "";
  return ((words[0][0] ?? "") + last).toUpperCase();
}
