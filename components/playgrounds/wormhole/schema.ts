import { z } from "zod";

export const KINDS = ["film", "ellis", "bridge"] as const;
/** Through the traveller's eyes, the drawing of its shape, and light seen from outside. */
export const VIEWS = ["eye", "shape", "outside"] as const;
export type ViewId = (typeof VIEWS)[number];

export const CHAPTER_COUNT = 8;

/** The film's own numbers (arXiv:1502.03809, section V), in throat radii. */
export const FILM_LENGTH = 0.01;
export const FILM_WIDTH = 0.05;

export const LIMITS = {
  length: { min: 0.01, max: 10 },
  width: { min: 0.02, max: 2 },
  /** Metres. */
  throat: { min: 1, max: 1e13 },
  /** Kilometres a second. */
  speed: { min: 0.01, max: 290_000 },
} as const;

export const wormholeSchema = z.object({
  /** The guided story, or every control in the reader's hands. */
  mode: z.enum(["story", "explore"]).default("story"),
  /** Chapter of the story, from 1. */
  chapter: z.number().int().min(1).max(CHAPTER_COUNT).default(1),
  kind: z.enum(KINDS).default("film"),
  /** Place along the line through the throat, in throat radii: 0 is the middle, below 0 the other side. */
  l: z.number().min(-13).max(13).default(6),
  /** Length of the tunnel, 2a. */
  length: z.number().min(LIMITS.length.min).max(LIMITS.length.max).default(FILM_LENGTH),
  /** Lensing width W. */
  width: z.number().min(LIMITS.width.min).max(LIMITS.width.max).default(FILM_WIDTH),
  /** Radius of the throat in metres, for the tides and the matter. The film's is 1 km. */
  throat: z.number().min(LIMITS.throat.min).max(LIMITS.throat.max).default(1000),
  speed: z.number().min(LIMITS.speed.min).max(LIMITS.speed.max).default(1),
  /** Kruskal time of the bridge. */
  time: z.number().min(-0.98).max(1.7).default(0),
  view: z.enum(VIEWS).default("eye"),
  /** The small second picture. */
  inset: z.boolean().default(true),
  grid: z.boolean().default(false),
  rings: z.boolean().default(false),
  markers: z.boolean().default(false),
  rays: z.boolean().default(true),
  /** Glow on the drawing where only exotic matter would do. */
  exotic: z.boolean().default(false),
});

export type WormholeState = z.infer<typeof wormholeSchema>;
