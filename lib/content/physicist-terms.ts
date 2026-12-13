import { GLOSSARY } from "./glossary";
import { getExhibits } from "./physicist-exhibits";
import type { GlossaryTerm } from "./types";

const MAX_TERMS = 9;

/** Instruments first, then terms that name this physicist earliest. */
function rank(term: GlossaryTerm, slug: string): number {
  const position = term.relatedPhysicists?.indexOf(slug) ?? 0;
  return (term.category === "instrument" ? 0 : 100) + position;
}

/**
 * The dictionary terms to show on a physicist's page: the ones chosen for
 * them, or else those whose dictionary entry names them.
 */
export function getPhysicistTerms(slug: string): string[] {
  const chosen = getExhibits(slug).terms;
  if (chosen) return [...chosen];
  return GLOSSARY.filter((term) => term.relatedPhysicists?.includes(slug))
    .sort((a, b) => rank(a, slug) - rank(b, slug))
    .slice(0, MAX_TERMS)
    .map((term) => term.slug);
}

/** The first picture in a dictionary entry, if it has one. */
export function getTermImage(meta: Record<string, unknown>): string | null {
  if (typeof meta.illustration === "string" && meta.illustration) return meta.illustration;
  const first: unknown = Array.isArray(meta.images) ? meta.images[0] : null;
  const src = (first as { src?: unknown } | null)?.src;
  return typeof src === "string" && src ? src : null;
}
