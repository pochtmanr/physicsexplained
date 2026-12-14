import { astrolabe } from "./astrolabe";
import { conservationOfEnergy } from "./conservation-of-energy";
import { elasticCollision } from "./elastic-collision";
import { epicycle } from "./epicycle";
import { isochronism } from "./isochronism";
import { pendulumClock } from "./pendulum-clock";
import { quadrant } from "./quadrant";
import { telescope } from "./telescope";
import type { TermArticle } from "./types";

const ARTICLES: Readonly<Record<string, TermArticle>> = {
  astrolabe,
  "conservation-of-energy": conservationOfEnergy,
  "elastic-collision": elasticCollision,
  epicycle,
  isochronism,
  "pendulum-clock": pendulumClock,
  quadrant,
  telescope,
};

/** The full article about a term; undefined if it has only its stored text. */
export function getTermArticle(slug: string): TermArticle | undefined {
  return Object.hasOwn(ARTICLES, slug) ? ARTICLES[slug] : undefined;
}

export function termArticleSlugs(): string[] {
  return Object.keys(ARTICLES);
}
