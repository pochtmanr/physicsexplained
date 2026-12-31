import { GENERATED_SCENE_META } from "@/lib/ask/scene-meta.generated";

const EMBED_PAGE = /^\/(?:[a-z]{2}\/)?embed\/(figure|play)\/([^/]+)\/?$/;

/**
 * The playgrounds, by slug. A copy of `PLAYGROUND_SLUGS`: the registry itself
 * (app/[locale]/play/_components/playground-meta.ts) imports every playground,
 * which must not end up in the middleware. A test keeps the two the same.
 */
export const EMBED_PLAYGROUND_SLUGS: readonly string[] = [
  "orbital-mechanics",
  "spacecraft",
  "black-hole",
  "quantum-light-lab",
  "matter-wave-lab",
  "motion-lab",
  "electric-field-lab",
  "relativity-lab",
  "gas-lab",
  "phase-lab",
  "wormhole",
];

/**
 * True for an `/embed/figure/<id>` or `/embed/play/<slug>` path that names
 * nothing. The middleware answers these with a plain 404: a page's own
 * `notFound()` runs after the locale layout has begun to stream, so it
 * arrives with status 200.
 * Server only: this pulls in the whole figure list.
 */
export function isUnknownEmbed(pathname: string): boolean {
  const match = EMBED_PAGE.exec(pathname);
  if (!match) return false;
  try {
    const id = decodeURIComponent(match[2]);
    return match[1] === "figure"
      ? !Object.hasOwn(GENERATED_SCENE_META, id)
      : !EMBED_PLAYGROUND_SLUGS.includes(id);
  } catch {
    return true;
  }
}
