import data from "./physicist-figures.json";
import type { ExhibitFigure } from "./physicist-exhibits";
import type { ImageCredit } from "./physicist-portraits";

type FigureRow = { width: number; height: number } & ImageCredit;

/** Sizes and credits, by "<slug>/<file>". */
export const FIGURE_ROWS = data as Record<string, FigureRow>;

/** A picture in `public/images/physicists/`, with its words. */
export function figure(
  path: string,
  words: Omit<ExhibitFigure, "src" | "width" | "height" | "source">,
): ExhibitFigure {
  const row = FIGURE_ROWS[path];
  if (!row) throw new Error(`physicist-figures.json has no "${path}"`);
  const { width, height, ...source } = row;
  return { ...words, src: `/images/physicists/${path}`, width, height, source };
}
