// Hebrew captions of the figures the connector offers (lib/mcp/figures.ts),
// by scene id. Written by hand. A figure whose article has a Hebrew version
// takes that article's own caption (from-articles.ts); the others are
// translated from the English caption of the article, one file per branch.
// Formulas and units sit in left-to-right isolates (U+2066 … U+2069), as in
// the articles.

import { CLASSICAL_MECHANICS } from "./classical-mechanics";
import { ELECTROMAGNETISM_A_L } from "./electromagnetism-a-l";
import { ELECTROMAGNETISM_M_Z } from "./electromagnetism-m-z";
import { FROM_ARTICLES } from "./from-articles";
import { RELATIVITY_A_G } from "./relativity-a-g";
import { RELATIVITY_H_Z } from "./relativity-h-z";
import { THERMODYNAMICS } from "./thermodynamics";

export const FIGURE_CAPTIONS_HE: Record<string, string> = {
  ...CLASSICAL_MECHANICS,
  ...ELECTROMAGNETISM_A_L,
  ...ELECTROMAGNETISM_M_Z,
  ...RELATIVITY_A_G,
  ...RELATIVITY_H_Z,
  ...THERMODYNAMICS,
  // An article's own caption wins over a translation of the English one.
  ...FROM_ARTICLES,
};
