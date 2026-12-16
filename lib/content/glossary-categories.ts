import type { GlossaryCategory } from "./types";

/** Dictionary categories in the order the filter chips show them. */
export const GLOSSARY_CATEGORIES: readonly GlossaryCategory[] = [
  "concept",
  "phenomenon",
  "instrument",
  "unit",
];

/**
 * Colour for each category, as a CSS custom property name (defined per theme
 * in `app/globals.css`). The icons are in
 * `components/dictionary/category-icon.tsx`.
 */
export const GLOSSARY_CATEGORY_COLOR: Readonly<Record<GlossaryCategory, string>> = {
  concept: "--term-concept",
  phenomenon: "--term-phenomenon",
  instrument: "--term-instrument",
  unit: "--term-unit",
};

export function isGlossaryCategory(value: unknown): value is GlossaryCategory {
  return (GLOSSARY_CATEGORIES as readonly unknown[]).includes(value);
}
