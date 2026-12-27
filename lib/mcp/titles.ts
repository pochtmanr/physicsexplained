// What a page is called, in either language. Pure: registries only.

import type { Locale } from "@/i18n/config";
import { titleFromSlug } from "@/lib/search/build-index";
import homeHe from "@/messages/he/home.json";
import { EQUATION_NAMES, HEBREW_TITLES } from "./names.generated";

const HEBREW_TOPICS: Record<string, { title?: string } | undefined> = homeHe.topics.items;

/** The Hebrew name of a page ("quantum/the-bohr-atom", "dictionary/entropy"), where the site has one. */
export function hebrewTitle(path: string): string | undefined {
  const [head, slug] = path.replace(/^\/+/, "").split("/");
  if (head === "equations") return EQUATION_NAMES[slug]?.he;
  return HEBREW_TITLES[`${head}/${slug}`] ?? HEBREW_TOPICS[slug]?.title;
}

export const localTitle = (path: string, english: string, locale: Locale): string =>
  (locale === "he" && hebrewTitle(path)) || english;

/** Names whose apostrophe a slug cannot carry. */
const POSSESSIVE = /^(ohm|ampere|coulomb|newton|kepler|faraday|lenz|hooke|gauss|snell|wien|stoke|fourier|bernoulli|noether|maxwell|einstein|planck|archimede|pascal|poisson|boltzmann|clausiu|carnot|dalton|charle|boyle|brewster|malu|huygen|fermat|curie|kirchhoff|larmor|birkhoff|liouville|nernst|huben|hubble|galileo|torricelli|avogadro|joule|euler|lagrange|hamilton|moseley)s(?=-)/;

/** A dictionary term's name from its slug: "ohms-law-term" reads "Ohm's Law", "ampere-unit" "Ampere". */
export function termName(slug: string): string {
  const words = slug.replace(/-(?:term|unit)$/, "").replace(POSSESSIVE, (_m, name: string) => (/(?:stoke|archimede|clausiu|charle|malu|huygen)$/.test(name) ? `${name}s'` : `${name}'s`));
  return titleFromSlug(words).replace(/(?<=\s)(Of|The|And|In|On|To|For|A|An)(?=\s)/g, (w) => w.toLowerCase());
}
